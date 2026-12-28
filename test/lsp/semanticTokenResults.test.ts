import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  computeSemanticTokenEdits,
  SemanticTokenResultCache,
  type SemanticTokenEdit,
} from '../../src/lsp/index.js';

function applyEdits(previous: readonly number[], edits: readonly SemanticTokenEdit[]): number[] {
  const result = [...previous];
  for (const edit of [...edits].sort((left, right) => right.start - left.start)) {
    result.splice(edit.start, edit.deleteCount, ...(edit.data ?? []));
  }
  return result;
}

void test('semantic-token edits reproduce append, replacement, deletion and no-op changes', () => {
  const cases: readonly {
    readonly name: string;
    readonly previous: readonly number[];
    readonly current: readonly number[];
  }[] = [
    { name: 'identical', previous: [1, 2, 3, 4, 5], current: [1, 2, 3, 4, 5] },
    { name: 'append', previous: [1, 2, 3, 4, 5], current: [1, 2, 3, 4, 5, 6, 7] },
    { name: 'replace', previous: [1, 2, 3, 4, 5], current: [1, 9, 8, 4, 5] },
    { name: 'replace whole tail', previous: [1, 2, 3, 4, 5], current: [1, 9, 8, 7, 6] },
    { name: 'delete', previous: [1, 2, 3, 4, 5], current: [1, 5] },
    { name: 'no-op replacement', previous: [1, 2, 3, 4, 5], current: [1, 2, 3, 4] },
    { name: 'empty result', previous: [1, 2, 3], current: [] },
  ];

  for (const entry of cases) {
    const edits = computeSemanticTokenEdits(entry.previous, entry.current);
    assert.deepEqual(
      applyEdits(entry.previous, edits),
      entry.current,
      `${entry.name} edits did not reproduce the current token array`,
    );
  }
  assert.deepEqual(computeSemanticTokenEdits([1, 2, 3], [1, 2, 3]), []);
  assert.deepEqual(computeSemanticTokenEdits([1, 2, 3], [1, 2, 3, 4]), [
    { start: 3, deleteCount: 0, data: [4] },
  ]);
});

void test('semantic-token result cache is bounded, versioned and document-scoped', () => {
  const cache = new SemanticTokenResultCache(2);
  const first = cache.store('file:///a.strudel', 1, [1, 2, 3]);
  const second = cache.store('file:///a.strudel', 2, [1, 4, 3]);
  const third = cache.store('file:///a.strudel', 3, [1, 5, 3]);
  const other = cache.store('file:///b.strudel', 1, [9]);

  assert.notEqual(first, second);
  assert.deepEqual(cache.get(second), {
    uri: 'file:///a.strudel',
    version: 2,
    data: [1, 4, 3],
  });
  assert.equal(cache.get(first), undefined);
  assert.equal(cache.get('unknown'), undefined);
  assert.equal(cache.get(other)?.uri, 'file:///b.strudel');

  cache.clear('file:///a.strudel');
  assert.equal(cache.get(second), undefined);
  assert.equal(cache.get(third), undefined);
  assert.equal(cache.get(other)?.uri, 'file:///b.strudel');
});

void test('semantic-token result cache rejects an invalid bound', () => {
  assert.throws(() => new SemanticTokenResultCache(0), RangeError);
  assert.throws(() => new SemanticTokenResultCache(1.5), RangeError);
  assert.throws(() => new SemanticTokenResultCache(2, 0), RangeError);
  assert.throws(() => new SemanticTokenResultCache(2, 1.5), RangeError);
});

void test('semantic-token result cache bounds the number of cached documents', () => {
  const cache = new SemanticTokenResultCache(2, 2);
  const first = cache.store('file:///a.strudel', 1, [1]);
  const second = cache.store('file:///b.strudel', 1, [2]);
  const refreshed = cache.store('file:///a.strudel', 2, [3]);
  const third = cache.store('file:///c.strudel', 1, [4]);

  assert.equal(cache.documentCount, 2);
  // `a` was refreshed before `c` arrived, so `b` is evicted first.
  assert.equal(cache.get(second), undefined);
  assert.notEqual(cache.get(first), undefined);
  assert.notEqual(cache.get(refreshed), undefined);
  assert.notEqual(cache.get(third), undefined);

  cache.store('file:///d.strudel', 1, [5]);
  assert.equal(cache.documentCount, 2);
  assert.equal(cache.get(first), undefined);
  assert.equal(cache.get(refreshed), undefined);
  assert.notEqual(cache.get(third), undefined);
});
