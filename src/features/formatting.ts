import { createRequire } from 'node:module';

import type { FormatResult, Formatter, PartialFormatConfig, SourceRange } from 'strudel-formatter';
import type { LspPosition, LspRange, LspTextEdit } from 'strudel-formatter/lsp';

import type { SemanticRange } from '../semantic/index.js';

import type {
  FeatureContext,
  FormattingOptions,
  FormattingResult,
  TextEditResult,
} from './types.js';

interface FormatterCoreModule {
  readonly createFormatter: (options: PartialFormatConfig) => Formatter;
  readonly FormatterConfigError: ErrorConstructor;
  readonly FormatterInternalError: ErrorConstructor;
  readonly FormatterParserError: ErrorConstructor;
}

interface FormatterLspModule {
  readonly offsetToPosition: (source: string, offset: number) => LspPosition;
  readonly positionToOffset: (source: string, position: LspPosition) => number;
  readonly rangeToSourceRange: (source: string, range: LspRange) => SourceRange;
}

interface FormatterRuntime {
  readonly core: FormatterCoreModule;
  readonly lsp: FormatterLspModule;
}

function loadFormatterRuntime(): {
  readonly runtime?: FormatterRuntime;
  readonly error?: string;
} {
  // The formatter publishes CommonJS entry points with a `require` export
  // condition. createRequire keeps the server ESM without duplicating the
  // formatter's API or reaching into its internal paths.
  const requireModule = createRequire(import.meta.url);
  try {
    return {
      runtime: {
        core: requireModule('strudel-formatter') as FormatterCoreModule,
        lsp: requireModule('strudel-formatter/lsp') as FormatterLspModule,
      },
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return { error: `Strudel formatter is unavailable: ${message}` };
  }
}

const loaded = loadFormatterRuntime();
const runtime = loaded.runtime;
let errorLogger: (message: string) => void = () => undefined;

function logFormatterError(message: string): void {
  errorLogger(message);
}

/** Set by the server so formatter failures use the LSP log channel. */
export function setFormatterErrorLogger(logger: (message: string) => void): void {
  errorLogger = logger;
}

/** Formatting capabilities are advertised only when this is true. */
export function isFormatterAvailable(): boolean {
  return runtime !== undefined;
}

/** Startup load failure, if any, for the server to log. */
export function formatterLoadError(): string | undefined {
  return loaded.error;
}

function toFormatterConfig(options: FormattingOptions): PartialFormatConfig {
  const tabWidth =
    Number.isInteger(options.tabSize) && options.tabSize >= 1 && options.tabSize <= 8
      ? options.tabSize
      : 2;
  return { tabWidth, useTabs: options.insertSpaces === false };
}

function toTextEditResult(source: string, edit: LspTextEdit): TextEditResult {
  if (runtime === undefined) {
    throw new Error('Strudel formatter adapter is unavailable');
  }
  return {
    range: {
      start: {
        line: edit.range.start.line,
        character: edit.range.start.character,
      },
      end: {
        line: edit.range.end.line,
        character: edit.range.end.character,
      },
      startOffset: runtime.lsp.positionToOffset(source, edit.range.start),
      endOffset: runtime.lsp.positionToOffset(source, edit.range.end),
    },
    newText: edit.newText,
  };
}

/**
 * Compute the minimal UTF-16 replacement span that turns `source` into
 * `formatted`. Boundaries are adjusted so a surrogate pair is never split.
 */
function minimalDiffSpan(source: string, formatted: string): { start: number; end: number } {
  const maxPrefix = Math.min(source.length, formatted.length);
  let prefix = 0;
  while (prefix < maxPrefix && source.charCodeAt(prefix) === formatted.charCodeAt(prefix)) {
    prefix += 1;
  }

  const maxSuffix = Math.min(source.length - prefix, formatted.length - prefix);
  let suffix = 0;
  while (
    suffix < maxSuffix &&
    source.charCodeAt(source.length - 1 - suffix) ===
      formatted.charCodeAt(formatted.length - 1 - suffix)
  ) {
    suffix += 1;
  }

  if (prefix > 0 && prefix < source.length) {
    const before = source.charCodeAt(prefix - 1);
    const at = source.charCodeAt(prefix);
    if (before >= 0xd800 && before <= 0xdbff && at >= 0xdc00 && at <= 0xdfff) {
      prefix -= 1;
    }
  }

  const end = source.length - suffix;
  if (end < source.length - 1) {
    const at = source.charCodeAt(end);
    const after = source.charCodeAt(end + 1);
    if (at >= 0xd800 && at <= 0xdbff && after >= 0xdc00 && after <= 0xdfff) {
      suffix -= 1;
    }
  }

  return { start: prefix, end: source.length - suffix };
}

/**
 * Narrow a formatter result to the smallest single `TextEdit` that produces
 * it. `formatRange` already restricts changes to a safe region; this avoids
 * rewriting the untouched prefix and suffix of the document, so cursor
 * position and undo granularity are disturbed only where text actually changed.
 */
function narrowEdit(source: string, result: FormatResult): LspTextEdit {
  if (runtime === undefined) {
    throw new Error('Strudel formatter adapter is unavailable');
  }
  const { start, end } = minimalDiffSpan(source, result.formatted);
  const suffix = source.length - end;
  return {
    range: {
      start: runtime.lsp.offsetToPosition(source, start),
      end: runtime.lsp.offsetToPosition(source, end),
    },
    newText: result.formatted.slice(start, result.formatted.length - suffix),
  };
}

function formatWith(
  source: string,
  options: FormattingOptions,
  format: (formatter: Formatter, config: PartialFormatConfig) => FormatResult,
): FormattingResult {
  if (runtime === undefined) {
    return { edits: [] };
  }
  const config = toFormatterConfig(options);
  try {
    // A fresh instance per request keeps concurrent formatting independent.
    const formatter = runtime.core.createFormatter(config);
    const result = format(formatter, config);
    if (!result.changed) {
      return { edits: [] };
    }
    return { edits: [toTextEditResult(source, narrowEdit(source, result))] };
  } catch (error) {
    if (
      error instanceof runtime.core.FormatterConfigError ||
      error instanceof runtime.core.FormatterParserError ||
      error instanceof runtime.core.FormatterInternalError
    ) {
      logFormatterError(`Strudel formatting failed: ${error.message}`);
      return { edits: [] };
    }
    throw error;
  }
}

/**
 * Whole-document formatting delegates entirely to `strudel-formatter`. The
 * server contributes only LSP option mapping and a narrow `TextEdit` adapter;
 * it has no formatting or parser rules of its own.
 */
export function provideFormatting(
  context: FeatureContext,
  options: FormattingOptions,
): FormattingResult {
  return formatWith(context.text, options, (formatter, config) =>
    formatter.format(context.text, config),
  );
}

/**
 * Range formatting converts the LSP range with the formatter's UTF-16 helper
 * and delegates to `formatRange`. The formatter preserves every region outside
 * its safe range, and the returned edit is narrowed to the minimal diff so
 * untouched text is not rewritten.
 */
export function provideRangeFormatting(
  context: FeatureContext,
  options: FormattingOptions,
  range: SemanticRange,
): FormattingResult {
  if (runtime === undefined) {
    return { edits: [] };
  }
  const sourceRange = runtime.lsp.rangeToSourceRange(context.text, {
    start: { line: range.start.line, character: range.start.character },
    end: { line: range.end.line, character: range.end.character },
  });
  return formatWith(context.text, options, (formatter, config) =>
    formatter.formatRange(context.text, sourceRange, config),
  );
}
