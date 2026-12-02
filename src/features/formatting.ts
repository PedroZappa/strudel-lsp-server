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
  readonly fullDocumentEdit: (source: string, result: FormatResult) => LspTextEdit;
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
    return { edits: [toTextEditResult(source, runtime.lsp.fullDocumentEdit(source, result))] };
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
 * server contributes only LSP option mapping and the full-document edit
 * adapter; it has no formatting or parser rules of its own.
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
 * and delegates to `formatRange`. The returned whole-document edit is safe
 * because the formatter preserves every region outside its safe range; it can
 * be narrowed later only with a verified diff.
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
