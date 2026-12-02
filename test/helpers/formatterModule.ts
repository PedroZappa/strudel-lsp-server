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
