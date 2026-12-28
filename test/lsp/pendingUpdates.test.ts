import assert from 'node:assert/strict';

import { test } from 'node:test';
import { CancellationToken } from 'vscode-languageserver/node';

import { PendingDocumentUpdates } from '../../src/lsp/index.js';

const CANCELLED_TOKEN = CancellationToken.Cancelled;

void test('pending document updates are bounded by a global URI quota', async () => {
  const executed: string[] = [];
  const updates = new PendingDocumentUpdates({ maxPending: 2 });
  updates.schedule('file:///p1.strudel', 1, () => executed.push('p1'));
  updates.schedule('file:///p2.strudel', 1, () => executed.push('p2'));
  updates.schedule('file:///p3.strudel', 1, () => executed.push('p3'));

  assert.equal(updates.size, 2);
  assert.equal(updates.versionOf('file:///p1.strudel'), undefined);
  assert.equal(updates.versionOf('file:///p2.strudel'), 1);
  assert.equal(updates.versionOf('file:///p3.strudel'), 1);

  await Promise.all(updates.all());
  assert.deepEqual(executed, ['p2', 'p3']);
  assert.equal(updates.size, 0);
});

void test('pending updates reject an invalid limit, ignore stale versions and handle errors', async () => {
  assert.throws(() => new PendingDocumentUpdates({ maxPending: 0 }), RangeError);
  assert.throws(() => new PendingDocumentUpdates({ maxPending: 1.5 }), RangeError);

  const errors: string[] = [];
  const updates = new PendingDocumentUpdates({ maxPending: 2, onError: (m) => errors.push(m) });
  const executed: string[] = [];
  updates.schedule('file:///a.strudel', 2, () => executed.push('a2'));
  updates.schedule('file:///a.strudel', 1, () => executed.push('a1'));
  updates.schedule('file:///b.strudel', 1, () => {
    throw new Error('boom');
  });

  await updates.awaitStable('file:///a.strudel', CANCELLED_TOKEN);
  await updates.awaitAnalysis('file:///b.strudel');
  assert.deepEqual(executed, ['a2']);
  assert.equal(errors.length, 1);
  assert.match(errors[0] ?? '', /boom/);
});

void test('cancelling a pending update prevents its scheduled analysis', async () => {
  const executed: string[] = [];
  const updates = new PendingDocumentUpdates({ maxPending: 2 });
  updates.schedule('file:///a.strudel', 1, () => executed.push('a'));
  updates.cancel('file:///a.strudel');
  await updates.awaitAnalysis('file:///a.strudel');
  assert.deepEqual(executed, []);
});
