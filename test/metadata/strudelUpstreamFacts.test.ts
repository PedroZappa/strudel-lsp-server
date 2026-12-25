import assert from 'node:assert/strict';

import { test } from 'node:test';

import { provideDiagnostics, provideHover } from '../../src/features/index.js';
import { createFeatureHarness } from '../features/helpers.js';
import {
  createDefaultLanguageDatabase,
  STRUDEL_UPSTREAM_FACTS,
  STRUDEL_UPSTREAM_PROVENANCE,
} from '../../src/languageDatabase/index.js';

void test('curated upstream facts carry pinned provenance and no new dependency', () => {
  assert.equal(
    STRUDEL_UPSTREAM_PROVENANCE.upstreamCommit,
    '23e2663873b34a554453d562d0e5c685e52e040f',
  );
  assert.equal(STRUDEL_UPSTREAM_PROVENANCE.webReplDocsUrl, 'https://strudel.cc/');
  assert.equal(STRUDEL_UPSTREAM_FACTS.length, 69);
  const commitBacked = new Set([
    'fairShare',
    'stepearly',
    'steplate',
    'withStep',
    'dough',
    'initDough',
    'group',
    'voices',
    'glide',
    'groupmod',
    'gmod',
  ]);
  for (const fact of STRUDEL_UPSTREAM_FACTS) {
    const description = fact.description ?? '';
    if (commitBacked.has(fact.name)) {
      assert.match(
        description,
        /23e2663873b3 packages\/(pattern\/stepwise|dough\/(dough|lib))\.mjs/,
        `${fact.name} (${fact.kind}) must cite the upstream commit`,
      );
    } else {
      assert.match(description, /@strudel\/(pattern|core|edo|xen|repl)@\d+\./);
    }
  }
});

void test('missing web-REPL names resolve as globals or Pattern methods', () => {
  const database = createDefaultLanguageDatabase();

  for (const name of [
    'signal',
    'steady',
    'base',
    'chooseIn',
    'setDefaultJoin',
    'isquare',
    'isquare2',
    'nothing',
    'secondsPer',
    'sper',
    'open',
    'close',
    'edo',
    'edoScale',
    'all',
    'setCpm',
    'setcpm',
    'setcps',
    'backgroundImage',
    'cleanupUi',
    'fairShare',
    'stepearly',
    'steplate',
    'withStep',
    'dough',
    'initDough',
    'groupmod',
    'gmod',
  ]) {
    assert.ok(database.getGlobalRecord(name) !== undefined, `${name} is missing as a global`);
  }

  for (const name of [
    'piano',
    'p',
    'q',
    'p1',
    'd1',
    'q9',
    'fairShare',
    'stepearly',
    'steplate',
    'withStep',
    'dough',
    'group',
    'voices',
    'glide',
    'groupmod',
    'gmod',
  ]) {
    assert.ok(database.getMethodRecord(name) !== undefined, `${name} is missing as a method`);
  }
});

void test('upstream facts suppress unknown-name diagnostics and provide hover', () => {
  const source = [
    'base("7175 543", 10, 3)',
    'n("0 2 4").edoScale("C:LLsLLLs:2:1")',
    'all(x => x.pianoroll())',
    's("bd").stack(s("hh")).stepearly(1).steplate(1).fairShare().withStep(s => s)',
    '$: s("bd").p1',
    's("bd").piano()',
  ].join('\n');
  assert.deepEqual(
    provideDiagnostics(createFeatureHarness(source).context).map((diagnostic) => diagnostic.code),
    [],
  );

  const text = 'n("0 2 4").edoScale("C:LLsLLLs:2:1")';
  const offset = text.indexOf('.edoScale') + 1;
  const hover = provideHover(createFeatureHarness(text, offset).context, offset);
  assert.match(hover?.contents ?? '', /edoScale/);
  assert.match(hover?.contents ?? '', /@strudel\/edo@0\.2\.0/);
});
