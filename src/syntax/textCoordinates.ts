import type { SyntaxPosition, SyntaxRange } from './types.js';

function clampOffset(offset: number, maximum: number): number {
  return Math.max(0, Math.min(offset, maximum));
}

/** Precomputed newline starts used to convert many offsets in one document. */
export interface TextLineIndex {
  readonly text: string;
  readonly starts: readonly number[];
}

const MAX_CACHED_INDEXES = 8;
const indexCache = new Map<string, TextLineIndex>();

export function createTextLineIndex(text: string): TextLineIndex {
  const cached = indexCache.get(text);
  if (cached !== undefined) {
    // Refresh recency so active documents stay in the bounded cache.
    indexCache.delete(text);
    indexCache.set(text, cached);
    return cached;
  }

  const starts = [0];
  for (let index = 0; index < text.length; index += 1) {
    if (text[index] === '\n') {
      starts.push(index + 1);
    }
  }
  const index: TextLineIndex = { text, starts };
  if (indexCache.size >= MAX_CACHED_INDEXES) {
    const oldest = indexCache.keys().next().value;
    if (oldest !== undefined) {
      indexCache.delete(oldest);
    }
  }
  indexCache.set(text, index);
  return index;
}

function lineAt(index: TextLineIndex, target: number): number {
  let low = 0;
  let high = index.starts.length - 1;
  let line = 0;

  while (low <= high) {
    const middle = (low + high) >> 1;
    if ((index.starts[middle] ?? 0) <= target) {
      line = middle;
      low = middle + 1;
    } else {
      high = middle - 1;
    }
  }

  return line;
}

/**
 * The pinned Node binding reports indices and column offsets in UTF-16 code
 * units, matching LSP character offsets. Source positions are derived directly
 * from the document text instead of parser-specific point values.
 */
export function offsetToPosition(text: string, offset: number): SyntaxPosition {
  return offsetToPositionWithIndex(createTextLineIndex(text), offset);
}

export function offsetToPositionWithIndex(index: TextLineIndex, offset: number): SyntaxPosition {
  const target = clampOffset(offset, index.text.length);
  const line = lineAt(index, target);
  return { line, character: target - (index.starts[line] ?? 0) };
}

export function positionToOffset(text: string, position: SyntaxPosition): number {
  const starts = createTextLineIndex(text).starts;
  const line = Math.max(0, Math.min(position.line, starts.length - 1));
  const lineStart = starts[line] ?? 0;
  const nextStart = starts[line + 1] ?? text.length + 1;
  let lineEnd = nextStart - 1;
  if (lineEnd > lineStart && text[lineEnd - 1] === '\r') {
    lineEnd -= 1;
  }
  return Math.max(lineStart, Math.min(lineStart + position.character, lineEnd));
}

export function offsetsToRange(text: string, startOffset: number, endOffset: number): SyntaxRange {
  const start = clampOffset(startOffset, text.length);
  const end = clampOffset(endOffset, text.length);

  return {
    start: offsetToPosition(text, start),
    end: offsetToPosition(text, end),
    startOffset: start,
    endOffset: end,
  };
}

export function offsetsToRangeWithIndex(
  index: TextLineIndex,
  startOffset: number,
  endOffset: number,
): SyntaxRange {
  const start = clampOffset(startOffset, index.text.length);
  const end = clampOffset(endOffset, index.text.length);

  return {
    start: offsetToPositionWithIndex(index, start),
    end: offsetToPositionWithIndex(index, end),
    startOffset: start,
    endOffset: end,
  };
}
