export interface SemanticTokenEdit {
  readonly start: number;
  readonly deleteCount: number;
  readonly data?: readonly number[];
}

export interface SemanticTokenSnapshot {
  readonly uri: string;
  readonly version: number;
  readonly data: readonly number[];
}

/**
 * Computes the smallest single edit that transforms one encoded semantic-token
 * array into another. Edits are based on the previous array, as required by
 * `textDocument/semanticTokens/full/delta`.
 */
export function computeSemanticTokenEdits(
  previous: readonly number[],
  current: readonly number[],
): SemanticTokenEdit[] {
  const previousLength = previous.length;
  const currentLength = current.length;

  let start = 0;
  while (start < currentLength && start < previousLength && previous[start] === current[start]) {
    start += 1;
  }

  if (start < currentLength && start < previousLength) {
    let previousEnd = previousLength - 1;
    let currentEnd = currentLength - 1;
    while (
      previousEnd >= start &&
      currentEnd >= start &&
      previous[previousEnd] === current[currentEnd]
    ) {
      previousEnd -= 1;
      currentEnd -= 1;
    }
    if (previousEnd < start || currentEnd < start) {
      previousEnd += 1;
      currentEnd += 1;
    }

    const deleteCount = previousEnd - start + 1;
    const data = current.slice(start, currentEnd + 1);
    if (data.length === 1 && data[0] === previous[previousEnd]) {
      return [{ start, deleteCount: deleteCount - 1 }];
    }
    return [{ start, deleteCount, data }];
  }

  if (start < currentLength) {
    return [{ start, deleteCount: 0, data: current.slice(start) }];
  }
  if (start < previousLength) {
    return [{ start, deleteCount: previousLength - start }];
  }
  return [];
}

/** Upper bound on documents retained in the semantic-token result-id cache. */
export const MAX_SEMANTIC_TOKEN_DOCUMENTS = 128;

/** Bounded result-id store for semantic-token full and delta responses. */
export class SemanticTokenResultCache {
  private readonly byId = new Map<string, SemanticTokenSnapshot>();
  private readonly idsByUri = new Map<string, string[]>();
  private nextResultId = 1;

  constructor(
    private readonly maxResultsPerDocument = 16,
    private readonly maxDocuments = MAX_SEMANTIC_TOKEN_DOCUMENTS,
  ) {
    if (!Number.isInteger(maxResultsPerDocument) || maxResultsPerDocument < 1) {
      throw new RangeError('maxResultsPerDocument must be a positive integer');
    }
    if (!Number.isInteger(maxDocuments) || maxDocuments < 1) {
      throw new RangeError('maxDocuments must be a positive integer');
    }
  }

  get documentCount(): number {
    return this.idsByUri.size;
  }

  store(uri: string, version: number, data: readonly number[]): string {
    const resultId = String(this.nextResultId);
    this.nextResultId += 1;
    this.byId.set(resultId, { uri, version, data: [...data] });

    const ids = this.idsByUri.get(uri) ?? [];
    ids.push(resultId);
    while (ids.length > this.maxResultsPerDocument) {
      const removed = ids.shift();
      if (removed !== undefined) {
        this.byId.delete(removed);
      }
    }
    this.idsByUri.delete(uri);
    this.idsByUri.set(uri, ids);
    while (this.idsByUri.size > this.maxDocuments) {
      const oldest = this.idsByUri.keys().next().value;
      if (oldest === undefined) {
        break;
      }
      this.clear(oldest);
    }
    return resultId;
  }

  get(resultId: string): SemanticTokenSnapshot | undefined {
    return this.byId.get(resultId);
  }

  clear(uri: string): void {
    const ids = this.idsByUri.get(uri);
    if (ids === undefined) {
      return;
    }
    for (const resultId of ids) {
      this.byId.delete(resultId);
    }
    this.idsByUri.delete(uri);
  }
}
