import { createRequire } from 'node:module';

import { normalizeKind, OMITTED_PARSER_TYPES } from './kinds.js';
import {
  createTextLineIndex,
  offsetToPositionWithIndex,
  offsetsToRangeWithIndex,
  type TextLineIndex,
} from './textCoordinates.js';
import type {
  SyntaxAdapter,
  SyntaxDocument,
  SyntaxEdit,
  SyntaxNode,
  TextDocumentSnapshot,
} from './types.js';

interface NativePoint {
  row: number;
  column: number;
}

interface NativeNode {
  id: number;
  type: string;
  isNamed: boolean;
  isError: boolean;
  isMissing: boolean;
  hasError: boolean;
  text: string;
  startIndex: number;
  endIndex: number;
  children: NativeNode[];
}

interface NativeEdit {
  startIndex: number;
  oldEndIndex: number;
  newEndIndex: number;
  startPosition: NativePoint;
  oldEndPosition: NativePoint;
  newEndPosition: NativePoint;
}

interface LiteralSpan {
  readonly start: number;
  readonly end: number;
  readonly quote: '"' | "'";
}

/** Finds opaque single- or double-quoted literal spans, including unfinished input. */
function findLiteralSpans(text: string, baseOffset: number): LiteralSpan[] {
  const spans: LiteralSpan[] = [];
  for (let index = 0; index < text.length; index += 1) {
    const quote = text[index];
    if (quote !== '"' && quote !== "'") {
      continue;
    }
    let cursor = index + 1;
    let escaped = false;
    while (cursor < text.length) {
      const character = text[cursor];
      if (escaped) {
        escaped = false;
      } else if (character === '\\') {
        escaped = true;
      } else if (character === quote) {
        cursor += 1;
        break;
      }
      cursor += 1;
    }
    spans.push({ start: baseOffset + index, end: baseOffset + cursor, quote });
    index = cursor - 1;
  }
  return spans;
}

interface NativeTree {
  rootNode: NativeNode;
  edit(edit: NativeEdit): void;
}

interface NativeParser {
  reset(): void;
  setLanguage(language: unknown): void;
  parse(text: string, previousTree?: NativeTree | null): NativeTree;
}

type NativeParserConstructor = new () => NativeParser;

function toNativePoint(position: { line: number; character: number }): NativePoint {
  return { row: position.line, column: position.character };
}

const runtimeRequire = createRequire(import.meta.url);
const Parser = runtimeRequire('tree-sitter') as NativeParserConstructor;
const strudelLanguage: unknown = runtimeRequire('tree-sitter-strudel');

class TreeSitterSyntaxAdapter implements SyntaxAdapter {
  private readonly parser: NativeParser;
  private readonly trees = new WeakMap<SyntaxDocument, NativeTree>();
  private readonly lineIndexes = new WeakMap<SyntaxDocument, TextLineIndex>();

  constructor() {
    this.parser = new Parser();
    this.parser.setLanguage(strudelLanguage);
  }

  parse(snapshot: TextDocumentSnapshot): SyntaxDocument {
    this.parser.reset();
    return this.createDocument(snapshot, this.parser.parse(snapshot.text));
  }

  update(
    previous: SyntaxDocument,
    snapshot: TextDocumentSnapshot,
    edits: readonly SyntaxEdit[],
  ): SyntaxDocument {
    const previousTree = this.trees.get(previous);
    if (previousTree === undefined) {
      return this.parse(snapshot);
    }

    if (edits.length === 0 && previous.text !== snapshot.text) {
      return this.parse(snapshot);
    }

    const previousLineIndex = this.lineIndexes.get(previous) ?? createTextLineIndex(previous.text);
    const nextLineIndex = createTextLineIndex(snapshot.text);
    for (const edit of edits) {
      previousTree.edit(this.toNativeEdit(edit, previousLineIndex, nextLineIndex));
    }

    return this.createDocument(
      snapshot,
      this.parser.parse(snapshot.text, previousTree),
      nextLineIndex,
    );
  }

  nodeAt(document: SyntaxDocument, offset: number): SyntaxNode | undefined {
    const target = Math.max(0, Math.min(offset, document.root.range.endOffset));
    return this.findDeepest(document.root, target);
  }

  private createDocument(
    snapshot: TextDocumentSnapshot,
    tree: NativeTree,
    lineIndex = createTextLineIndex(snapshot.text),
  ): SyntaxDocument {
    const root = this.toSyntaxNode(tree.rootNode, lineIndex);
    const document: SyntaxDocument = {
      uri: snapshot.uri,
      version: snapshot.version,
      hasErrors: root.hasError,
      root,
      text: snapshot.text,
    };
    this.trees.set(document, tree);
    this.lineIndexes.set(document, lineIndex);
    return document;
  }

  private projectChildren(node: NativeNode, lineIndex: TextLineIndex): SyntaxNode[] {
    const miniContentHost = node.type === 'string' || node.type === 'template_string';

    const children = node.children;
    const hasErrorChild = children.some((child) => child.isError);

    // 2.1.0 can split an opaque string literal into host-operator and ERROR
    // children. Restore one opaque string node wherever a fragmented literal
    // overlaps direct error children, preserving the v1 syntax contract.
    const fragments = hasErrorChild
      ? findLiteralSpans(node.text, node.startIndex).filter((span) =>
          children.some(
            (child) => child.isError && child.startIndex < span.end && child.endIndex > span.start,
          ),
        )
      : [];

    const projected = children
      .filter(
        (child) =>
          !fragments.some((span) => child.startIndex < span.end && child.endIndex > span.start) &&
          !OMITTED_PARSER_TYPES.has(child.type) &&
          !(miniContentHost && (child.isError || child.isMissing)),
      )
      .map((child) => this.toSyntaxNode(child, lineIndex));

    const restored = fragments.map((span, index): SyntaxNode => {
      const start = span.start - node.startIndex;
      const end = span.end - node.startIndex;
      return {
        id: -(node.id * 100 + index + 1),
        kind: 'string',
        named: true,
        hasError: false,
        isError: false,
        isMissing: false,
        text: node.text.slice(start, end),
        range: offsetsToRangeWithIndex(lineIndex, span.start, span.end),
        children: [],
      };
    });

    if (restored.length === 0) {
      return projected;
    }
    return [...projected, ...restored].sort(
      (left, right) =>
        left.range.startOffset - right.range.startOffset ||
        left.range.endOffset - right.range.endOffset,
    );
  }

  private toSyntaxNode(node: NativeNode, lineIndex: TextLineIndex): SyntaxNode {
    const children = this.projectChildren(node, lineIndex);

    return {
      id: node.id,
      kind: normalizeKind(node.type, node.isNamed, node.isError),
      named: node.isNamed,
      // Recomputed from the projected tree: errors confined to omitted mini
      // nodes or restored string literals must not become v1 syntax errors.
      hasError: node.isError || node.isMissing || children.some((child) => child.hasError),
      isError: node.isError,
      isMissing: node.isMissing,
      text: node.text,
      range: offsetsToRangeWithIndex(lineIndex, node.startIndex, node.endIndex),
      children,
    };
  }

  private toNativeEdit(
    edit: SyntaxEdit,
    previousLineIndex: TextLineIndex,
    nextLineIndex: TextLineIndex,
  ): NativeEdit {
    return {
      startIndex: edit.startOffset,
      oldEndIndex: edit.oldEndOffset,
      newEndIndex: edit.newEndOffset,
      startPosition: toNativePoint(offsetToPositionWithIndex(previousLineIndex, edit.startOffset)),
      oldEndPosition: toNativePoint(
        offsetToPositionWithIndex(previousLineIndex, edit.oldEndOffset),
      ),
      newEndPosition: toNativePoint(offsetToPositionWithIndex(nextLineIndex, edit.newEndOffset)),
    };
  }

  private findDeepest(node: SyntaxNode, offset: number): SyntaxNode | undefined {
    if (offset < node.range.startOffset || offset > node.range.endOffset) {
      return undefined;
    }

    for (const child of node.children) {
      const found = this.findDeepest(child, offset);
      if (found !== undefined) {
        return found;
      }
    }

    return node;
  }
}

export function createSyntaxAdapter(): SyntaxAdapter {
  return new TreeSitterSyntaxAdapter();
}
