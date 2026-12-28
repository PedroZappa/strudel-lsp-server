import assert from 'node:assert/strict';

import { test } from 'node:test';

import {
  provideDiagnostics,
  provideHover,
  provideSignatureHelp,
} from '../../src/features/index.js';
import {
  createDefaultLanguageDatabase,
  STRUDEL_KABELSALAT_FACTS,
  STRUDEL_KABELSALAT_PROVENANCE,
} from '../../src/languageDatabase/index.js';
import { createFeatureHarness } from '../features/helpers.js';

void test('Kabelsalat facts carry pinned provenance from the Pattern.K documentation', () => {
  assert.equal(STRUDEL_KABELSALAT_PROVENANCE.pinnedSources.core, '@strudel/core@1.3.0');
  assert.equal(STRUDEL_KABELSALAT_FACTS.length, 1);
  const [fact] = STRUDEL_KABELSALAT_FACTS;
  assert.equal(fact?.name, 'S');
  assert.equal(fact?.kind, 'global');
  assert.match(fact?.description ?? '', /@strudel\/core@1\.3\.0 pattern\.mjs:3788/);
  assert.ok(fact?.signatures?.some((signature) => signature.label.startsWith('S(')));
  assert.ok(createDefaultLanguageDatabase().getGlobalRecord('S') !== undefined);
});

void test('documented Kabelsalat S helper produces no unknown-global and has hover/signature', () => {
  const source = 'note("c4 eb3 g3").K(() => { const f = S("0 1 2"); saw(f).out(); })';
  const diagnostics = provideDiagnostics(createFeatureHarness(source).context);
  assert.deepEqual(
    diagnostics.map((diagnostic) => diagnostic.code),
    [],
  );

  const offset = source.indexOf('S("0 1 2")');
  const hover = provideHover(createFeatureHarness(source, offset).context, offset);
  assert.match(hover?.contents ?? '', /Kabelsalat/);
  assert.match(hover?.contents ?? '', /@strudel\/core@1\.3\.0/);

  const signature = provideSignatureHelp(
    createFeatureHarness(source, offset + 1).context,
    offset + 1,
  );
  assert.ok(signature?.signatures.some((entry) => entry.label.startsWith('S(')));
});

void test('Kabelsalat S does not collide with member .s or suppress genuinely unknown globals', () => {
  const source = 's("bd").gain(0.5)\nUnknownHelper(1)';
  const diagnostics = provideDiagnostics(createFeatureHarness(source).context);
  assert.deepEqual(
    diagnostics.map((diagnostic) => diagnostic.code),
    ['unknown-global'],
  );
});
