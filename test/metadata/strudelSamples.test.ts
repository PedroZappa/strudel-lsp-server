import assert from 'node:assert/strict';

import { test } from 'node:test';

import { provideCompletion, provideHover } from '../../src/features/index.js';
import { createFeatureHarness } from '../features/helpers.js';
import {
  createDefaultLanguageDatabase,
  STRUDEL_SAMPLE_FACTS,
  STRUDEL_SAMPLE_PROVENANCE,
} from '../../src/languageDatabase/index.js';
import { generatedSampleNames } from '../../src/languageDatabase/sampleNames.js';

void test('sample-name snapshot carries exact pinned commits, digests and unique sorted names', () => {
  assert.equal(generatedSampleNames.schemaVersion, 1);
  assert.equal(generatedSampleNames.id, 'strudel-samples-2026-12-25');
  assert.equal(STRUDEL_SAMPLE_PROVENANCE.packages.length, 2);
  assert.equal(STRUDEL_SAMPLE_PROVENANCE.sources.length, 7);

  const expectedDigests: Readonly<Record<string, string>> = {
    'dough-tidal-drum-machines':
      'sha256-0651f9335be81b75347ef4392ad3e20520c9935681d91092927f41669f240c94',
    'dough-piano': 'sha256-635d7ca83500996eaf971db5e599008b730ea91f43bdeb040986806c3c04b824',
    'dough-dirt-samples': 'sha256-045f20aa452d51b59abe3361ff75e74d6784de51e8eee9375374c1c2221bc51d',
    'dough-vcsl': 'sha256-e4b96ea8e57a94c9797a8251f166482ffa78b9ff9702e2716a97679069ab6e78',
    'dough-mridangam': 'sha256-f38a162b76b01924c38982e58961c4c0ef006b54441a25d057936e927d290d5b',
    'uzu-drumkit': 'sha256-b2188ca483d3201a56ffa226bbd94a595853335db06dbf08c3284074f034402b',
    'todepond-bank-aliases':
      'sha256-a4067ce3c76c491ea92f0c1382361b1590bda046d9c8713ad5d1e7b82eb20c33',
  };
  const expectedCounts: Readonly<Record<string, number>> = {
    'dough-tidal-drum-machines': 683,
    'dough-piano': 1,
    'dough-dirt-samples': 9,
    'dough-vcsl': 128,
    'dough-mridangam': 13,
    'uzu-drumkit': 16,
    'todepond-bank-aliases': 67,
  };
  for (const source of STRUDEL_SAMPLE_PROVENANCE.sources) {
    assert.match(source.commit, /^[0-9a-f]{40}$/);
    assert.equal(source.digest, expectedDigests[source.id], `${source.id} digest drift`);
    assert.equal(source.count, expectedCounts[source.id], `${source.id} count drift`);
    assert.ok(source.url.startsWith('https://raw.githubusercontent.com/'));
    assert.ok(source.url.includes(source.commit));
    assert.ok(source.licenseNote.length > 0);
  }

  assert.equal(generatedSampleNames.names.length, 1059);
  assert.equal(STRUDEL_SAMPLE_FACTS.length, 1059);
  const names = generatedSampleNames.names.map((entry) => entry.name);
  assert.equal(new Set(names).size, names.length, 'sample names must be unique');
  assert.deepEqual(
    names,
    [...names].sort((left, right) => (left < right ? -1 : left > right ? 1 : 0)),
    'sample names must be deterministically sorted',
  );
  const sourcesById = new Map(
    STRUDEL_SAMPLE_PROVENANCE.sources.map((source) => [source.id, source]),
  );
  for (const entry of generatedSampleNames.names) {
    assert.match(entry.name, /^[A-Za-z0-9_]{1,64}$/);
    const matchingSource = [...sourcesById.values()].find((source) =>
      entry.source.includes(`${source.repo}@${source.commit.slice(0, 12)}`),
    );
    if (matchingSource !== undefined) {
      assert.ok(matchingSource.count > 0);
    }
  }
  for (const fact of STRUDEL_SAMPLE_FACTS) {
    assert.equal(fact.kind, 'sample');
    assert.match(fact.description ?? '', /Name-only offline snapshot/);
    assert.match(fact.description ?? '', /_Source: `/);
  }
});

void test('sample facts cover pinned code-defined sounds and web REPL sample maps', () => {
  const database = createDefaultLanguageDatabase();
  for (const name of [
    'sine',
    'triangle',
    'white',
    'zzfx',
    'gm_piano',
    'bd',
    'casio',
    'AJKPercusyn_bd',
    'AJKPercusyn',
    'piano',
  ]) {
    assert.equal(database.getSampleRecord(name)?.name, name, `${name} is missing`);
  }
});

void test('mini-notation completion and hover resolve curated sample names', () => {
  const completionText = 's("AJK")';
  const completionOffset = completionText.length - 2;
  const completion = provideCompletion(
    createFeatureHarness(completionText, completionOffset).context,
    completionOffset,
  );
  assert.ok(
    completion.some((candidate) => candidate.label === 'AJKPercusyn'),
    'expected AJKPercusyn bank alias in sample completion',
  );

  const hoverText = 's("bd")';
  const offset = hoverText.indexOf('bd') + 1;
  const hover = provideHover(createFeatureHarness(hoverText, offset).context, offset);
  assert.match(hover?.contents ?? '', /\*\*bd\*\* — catalog sample/);
  assert.match(hover?.contents ?? '', /tidalcycles\/uzu-drumkit@2f3e05c70ab4/);
  assert.match(hover?.contents ?? '', /Name-only offline snapshot/);
});
