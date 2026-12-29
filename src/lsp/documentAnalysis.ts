import { performance } from 'node:perf_hooks';

import type {
  DidChangeTextDocumentParams,
  DidCloseTextDocumentParams,
  DidOpenTextDocumentParams,
  TextDocumentContentChangeEvent,
} from 'vscode-languageserver/node';
import { TextDocument } from 'vscode-languageserver-textdocument';

import { recordDuration, type LocalTimingRecorder } from '../performance/index.js';
import type { SemanticDocument, SemanticEngine } from '../semantic/index.js';
import type {
  SyntaxAdapter,
  SyntaxDocument,
  SyntaxEdit,
  TextDocumentSnapshot,
} from '../syntax/index.js';

export interface AnalyzedDocument {
  readonly document: TextDocument;
  readonly syntax: SyntaxDocument;
  readonly semantic: SemanticDocument;
}

/** Upper bound on retained analyzed documents under hostile or long-lived clients. */
export const MAX_OPEN_DOCUMENTS = 256;
export const MAX_TOTAL_DOCUMENT_BYTES = 32 * 1024 * 1024;

export interface DocumentAnalysisOptions {
  readonly maxDocuments?: number;
  readonly maxTotalDocumentBytes?: number;
}

function snapshotOf(document: TextDocument): TextDocumentSnapshot {
  return {
    uri: document.uri,
    version: document.version,
    text: document.getText(),
  };
}

function editsFor(
  document: TextDocument,
  changes: readonly TextDocumentContentChangeEvent[],
): readonly SyntaxEdit[] {
  if (changes.length !== 1) {
    return [];
  }

  const change = changes[0];
  if (change === undefined || !('range' in change) || change.range === undefined) {
    return [];
  }

  const startOffset = document.offsetAt(change.range.start);
  const oldEndOffset = document.offsetAt(change.range.end);
  return [
    {
      startOffset,
      oldEndOffset,
      newEndOffset: startOffset + change.text.length,
    },
  ];
}

export class DocumentAnalysisService {
  private readonly entries = new Map<string, AnalyzedDocument>();

  private readonly maxDocuments: number;
  private readonly maxTotalDocumentBytes: number;

  constructor(
    private readonly adapter: SyntaxAdapter,
    private readonly engine: SemanticEngine,
    private readonly timing?: LocalTimingRecorder,
    options: DocumentAnalysisOptions = {},
  ) {
    const maxDocuments = options.maxDocuments ?? MAX_OPEN_DOCUMENTS;
    if (!Number.isInteger(maxDocuments) || maxDocuments < 1) {
      throw new RangeError('maxDocuments must be a positive integer');
    }
    this.maxDocuments = maxDocuments;
    const maxTotalDocumentBytes = options.maxTotalDocumentBytes ?? MAX_TOTAL_DOCUMENT_BYTES;
    if (!Number.isInteger(maxTotalDocumentBytes) || maxTotalDocumentBytes < 1) {
      throw new RangeError('maxTotalDocumentBytes must be a positive integer');
    }
    this.maxTotalDocumentBytes = maxTotalDocumentBytes;
  }

  get size(): number {
    return this.entries.size;
  }

  open(params: DidOpenTextDocumentParams): AnalyzedDocument {
    const { uri, languageId, version, text } = params.textDocument;
    const existing = this.entries.get(uri);
    if (existing !== undefined && version < existing.document.version) {
      return existing;
    }

    const document = TextDocument.create(uri, languageId, version, text);
    return this.analyze(document);
  }

  change(params: DidChangeTextDocumentParams): AnalyzedDocument {
    const { uri, version } = params.textDocument;
    const previous = this.entries.get(uri);
    if (previous !== undefined && version <= previous.document.version) {
      return previous;
    }

    let document = previous?.document;
    document ??= TextDocument.create(uri, 'strudel', version, '');

    const edits = editsFor(document, params.contentChanges);
    TextDocument.update(document, [...params.contentChanges], version);

    return this.analyze(document, previous, edits);
  }

  close(params: DidCloseTextDocumentParams): void {
    this.entries.delete(params.textDocument.uri);
  }

  get(uri: string): AnalyzedDocument | undefined {
    const entry = this.entries.get(uri);
    if (entry !== undefined) {
      this.entries.delete(uri);
      this.entries.set(uri, entry);
    }
    return entry;
  }

  all(): readonly AnalyzedDocument[] {
    return [...this.entries.values()];
  }

  private analyze(
    document: TextDocument,
    previous?: AnalyzedDocument,
    edits: readonly SyntaxEdit[] = [],
  ): AnalyzedDocument {
    const snapshot = snapshotOf(document);
    let otherBytes = 0;
    for (const [entryUri, entry] of this.entries) {
      if (entryUri !== document.uri) {
        otherBytes += Buffer.byteLength(entry.document.getText(), 'utf8');
      }
    }
    if (otherBytes + Buffer.byteLength(snapshot.text, 'utf8') > this.maxTotalDocumentBytes) {
      throw new Error('total open-document byte budget exceeded');
    }
    const startedAt = this.timing === undefined ? undefined : performance.now();
    const incremental = previous !== undefined && edits.length > 0;
    const syntaxStartedAt = this.timing === undefined ? undefined : performance.now();
    const syntax =
      incremental && previous !== undefined
        ? this.adapter.update(previous.syntax, snapshot, edits)
        : this.adapter.parse(snapshot);
    if (syntaxStartedAt !== undefined) {
      recordDuration(this.timing, 'document.syntax', syntaxStartedAt, {
        incremental,
        version: document.version,
      });
    }
    const semantic = this.engine.analyze(syntax, {
      previous: previous?.semantic,
      timing: this.timing,
    });
    if (startedAt !== undefined) {
      recordDuration(this.timing, 'document.analyze', startedAt, {
        incremental,
        version: document.version,
      });
    }
    const analyzed: AnalyzedDocument = { document, syntax, semantic };
    // Refresh recency on every analysis so eviction targets the least recently
    // used document while keeping the retained set bounded.
    this.entries.delete(document.uri);
    this.entries.set(document.uri, analyzed);
    while (this.entries.size > this.maxDocuments) {
      const oldest = this.entries.keys().next().value;
      if (oldest === undefined) {
        break;
      }
      this.entries.delete(oldest);
    }
    return analyzed;
  }
}
