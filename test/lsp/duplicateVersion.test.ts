import assert from 'node:assert/strict';

import { test } from 'node:test';

import {
  createCatalogFromLanguageDatabase,
  createDefaultLanguageDatabase,
} from '../../src/languageDatabase/index.js';
import { DocumentAnalysisService } from '../../src/lsp/documentAnalysis.js';
import { createSemanticEngine } from '../../src/semantic/index.js';
import { createSyntaxAdapter } from '../../src/syntax/index.js';

void test('duplicate and stale didChange versions do not apply edits twice', () => {
  const service = new DocumentAnalysisService(
    createSyntaxAdapter(),
    createSemanticEngine(createCatalogFromLanguageDatabase(createDefaultLanguageDatabase())),
  );
  const uri = 'file:///duplicate-version.strudel';
  const opened = service.open({
    textDocument: { uri, languageId: 'strudel', version: 1, text: 'const a = 1;\n' },
  });
  assert.equal(opened.document.getText(), 'const a = 1;\n');

  const duplicated = service.change({
    textDocument: { uri, version: 1 },
    contentChanges: [{ text: 'const a = 2;\n' }],
  });
  assert.equal(duplicated.document.getText(), 'const a = 1;\n');

  const stale = service.change({
    textDocument: { uri, version: 0 },
    contentChanges: [{ text: 'const a = 3;\n' }],
  });
  assert.equal(stale.document.getText(), 'const a = 1;\n');

  const next = service.change({
    textDocument: { uri, version: 2 },
    contentChanges: [{ text: 'const a = 4;\n' }],
  });
  assert.equal(next.document.getText(), 'const a = 4;\n');
});
