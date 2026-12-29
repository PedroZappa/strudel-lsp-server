import assert from 'node:assert/strict';

import { test } from 'node:test';

import {
  createCatalogFromLanguageDatabase,
  createDefaultLanguageDatabase,
} from '../../src/languageDatabase/index.js';
import { DocumentAnalysisService } from '../../src/lsp/documentAnalysis.js';
import { createSemanticEngine } from '../../src/semantic/index.js';
import { createSyntaxAdapter } from '../../src/syntax/index.js';

function createService(maxDocuments?: number): DocumentAnalysisService {
  const engine = createSemanticEngine(
    createCatalogFromLanguageDatabase(createDefaultLanguageDatabase()),
  );
  return maxDocuments === undefined
    ? new DocumentAnalysisService(createSyntaxAdapter(), engine)
    : new DocumentAnalysisService(createSyntaxAdapter(), engine, undefined, { maxDocuments });
}

void test('open-document analysis cache is bounded by a least-recently-used quota', () => {
  const service = createService(2);
  const first = 'file:///quota-a.strudel';
  const second = 'file:///quota-b.strudel';
  const third = 'file:///quota-c.strudel';

  service.open({
    textDocument: { uri: first, languageId: 'strudel', version: 1, text: 'const a = 1;\n' },
  });
  service.open({
    textDocument: { uri: second, languageId: 'strudel', version: 1, text: 'const b = 2;\n' },
  });
  service.get(first); // Touch the oldest entry so `second` becomes least recent.
  service.open({
    textDocument: { uri: third, languageId: 'strudel', version: 1, text: 'const c = 3;\n' },
  });

  assert.equal(service.size, 2);
  assert.notEqual(service.get(first), undefined);
  assert.equal(service.get(second), undefined);
  assert.notEqual(service.get(third), undefined);
});

void test('document-update quota rejects an invalid limit and keeps didChange bounded', () => {
  assert.throws(() => createService(0), RangeError);
  assert.throws(() => createService(1.5), RangeError);

  const service = createService(2);
  for (const uri of ['file:///u1.strudel', 'file:///u2.strudel', 'file:///u3.strudel']) {
    service.change({
      textDocument: { uri, version: 1 },
      contentChanges: [{ text: 'const x = 1;\n' }],
    });
  }
  assert.equal(service.size, 2);
});

void test('total open-document bytes are bounded across documents', () => {
  const engine = createSemanticEngine(
    createCatalogFromLanguageDatabase(createDefaultLanguageDatabase()),
  );
  const service = new DocumentAnalysisService(createSyntaxAdapter(), engine, undefined, {
    maxTotalDocumentBytes: 64,
  });
  service.open({
    textDocument: {
      uri: 'file:///bytes-a.strudel',
      languageId: 'strudel',
      version: 1,
      text: 'a'.repeat(40),
    },
  });
  assert.throws(
    () =>
      service.open({
        textDocument: {
          uri: 'file:///bytes-b.strudel',
          languageId: 'strudel',
          version: 1,
          text: 'b'.repeat(40),
        },
      }),
    /total open-document byte budget exceeded/,
  );
  assert.equal(service.size, 1);
  service.close({ textDocument: { uri: 'file:///bytes-a.strudel' } });
  service.open({
    textDocument: {
      uri: 'file:///bytes-b.strudel',
      languageId: 'strudel',
      version: 1,
      text: 'b'.repeat(40),
    },
  });
  assert.equal(service.size, 1);
});
