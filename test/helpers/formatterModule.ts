import { createRequire } from 'node:module';

import type { FormatResult, Formatter, PartialFormatConfig, SourceRange } from 'strudel-formatter';
import type { LspPosition, LspRange, LspTextEdit } from 'strudel-formatter/lsp';

// strudel-formatter publishes CommonJS entry points with a `require` export
// condition. Tests exercise the same package boundary the server consumes.
const requireModule = createRequire(import.meta.url);

const core = requireModule('strudel-formatter') as {
  readonly createFormatter: (options?: PartialFormatConfig) => Formatter;
};
const lsp = requireModule('strudel-formatter/lsp') as {
  readonly fullDocumentEdit: (source: string, result: FormatResult) => LspTextEdit;
  readonly offsetToPosition: (source: string, offset: number) => LspPosition;
  readonly positionToOffset: (source: string, position: LspPosition) => number;
  readonly rangeToSourceRange: (source: string, range: LspRange) => SourceRange;
};

export const createFormatter = core.createFormatter;
export const fullDocumentEdit = lsp.fullDocumentEdit;
export const offsetToPosition = lsp.offsetToPosition;
export const positionToOffset = lsp.positionToOffset;
export const rangeToSourceRange = lsp.rangeToSourceRange;

/**
 * Independent reference for the server's narrow formatting edit. Computes the
 * minimal changed span on Unicode code-point boundaries so surrogate pairs are
 * never split, then projects UTF-16 offsets through the formatter adapter.
 */
export function expectedNarrowEdit(source: string, result: FormatResult): LspTextEdit {
  const before = Array.from(source);
  const after = Array.from(result.formatted);
  let prefixPoints = 0;
  while (
    prefixPoints < before.length &&
    prefixPoints < after.length &&
    before[prefixPoints] === after[prefixPoints]
  ) {
    prefixPoints += 1;
  }
  let suffixPoints = 0;
  while (
    suffixPoints < before.length - prefixPoints &&
    suffixPoints < after.length - prefixPoints &&
    before[before.length - 1 - suffixPoints] === after[after.length - 1 - suffixPoints]
  ) {
    suffixPoints += 1;
  }
  const prefixLength = before.slice(0, prefixPoints).join('').length;
  const suffixLength =
    suffixPoints === 0 ? 0 : before.slice(before.length - suffixPoints).join('').length;
  const start = prefixLength;
  const end = source.length - suffixLength;
  return {
    range: {
      start: offsetToPosition(source, start),
      end: offsetToPosition(source, end),
    },
    newText: result.formatted.slice(start, result.formatted.length - suffixLength),
  };
}
