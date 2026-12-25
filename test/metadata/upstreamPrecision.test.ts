import assert from 'node:assert/strict';

import { test } from 'node:test';

import { createDefaultLanguageDatabase } from '../../src/languageDatabase/index.js';
import { generatedMetadata } from '../../src/languageDatabase/generated.js';
import { manualSemanticSnapshot } from '../../src/languageDatabase/manual.js';
import { TOKEN_DESCRIPTIONS } from '../../src/miniNotation/index.js';
import { provideSignatureHelp } from '../../src/features/index.js';
import { createFeatureHarness } from '../features/helpers.js';

void test('curated deprecation overrides match the web REPL without changing pinned deprecations', () => {
  const database = createDefaultLanguageDatabase();
  for (const longName of ['Pattern.loopAtCps', 'midi2note', 'Pattern.tune']) {
    const record = [...generatedMetadata.symbols].find((symbol) => symbol.longName === longName);
    assert.ok(record !== undefined, `${longName} is missing from the generated snapshot`);
    assert.equal(
      record.deprecated,
      undefined,
      `${longName} must not be deprecated in pinned JSDoc`,
    );
  }
  assert.equal(
    [...generatedMetadata.symbols].find((symbol) => symbol.name === 'cpm')?.deprecated,
    true,
  );
  assert.equal(database.getMethodRecord('loopAtCps')?.deprecated, true);
  assert.equal(database.getGlobalRecord('midi2note')?.deprecated, true);
  assert.equal(database.getMethodRecord('tune')?.deprecated, true);
  assert.equal(database.getGlobalRecord('cpm')?.deprecated, true);
});

void test('curated signatures refine arity and options objects with pinned provenance', () => {
  const database = createDefaultLanguageDatabase();
  const expected: Readonly<Record<string, string>> = {
    queryArc: 'queryArc(begin: Fraction | number, end: Fraction | number, controls?: object)',
    aliasBank: 'aliasBank(...args: string | object)',
    register:
      'register(name: string | string[], func: Function, config?: object, ...configArgs: any[])',
    Pattern: 'Pattern(query: Function, steps?: Fraction | number)',
    lfo: 'lfo(config: Object)',
    env: 'env(config: Object)',
    bmod: 'bmod(config: Object)',
    pianoroll: 'pianoroll(options?: object)',
    pitchwheel: 'pitchwheel(options: object)',
    spiral: 'spiral(options: object)',
    fscope: 'fscope(config: object)',
    midi: 'midi(midiport: string | number, options?: object)',
    slowcatPrime: 'slowcatPrime(...pats: Pattern)',
    drawLine: 'drawLine(pat: Pattern, chars?: number)',
    partials: 'partials(list: Array<number> | Pattern)',
    phases: 'phases(list: Array<number> | Pattern)',
    appWhole: 'appWhole(whole_func: Function, pat_val: Pattern)',
    useRNG: 'useRNG(mode: string)',
    brandBy: 'brandBy(pPat: number | Pattern)',
    irand: 'irand(ipat: number | Pattern)',
    setMaxPolyphony: 'setMaxPolyphony(polyphony: number)',
    setGainCurve: 'setGainCurve(newGainCurveFunc: Function)',
  };
  for (const [name, label] of Object.entries(expected)) {
    const record =
      database.getGlobalRecord(name) ??
      database.getMethodRecord(name) ??
      database.getSampleRecord(name);
    assert.equal(record?.signatures?.[0]?.label, label, `${name} signature drifted`);
  }
  for (const longName of [
    ...Object.keys(expected).map((name) => {
      const record =
        database.getGlobalRecord(name) ??
        database.getMethodRecord(name) ??
        database.getSampleRecord(name);
      return record?.longName ?? name;
    }),
    'Pattern.loopAtCps',
    'midi2note',
    'Pattern.tune',
  ]) {
    const entry = manualSemanticSnapshot.entries.find((item) => item.longName === longName);
    assert.ok(entry !== undefined, `${longName} is missing from curated metadata`);
    const evidence =
      entry.signatures === undefined
        ? entry.evidence
        : entry.signatures.flatMap((signature) => signature.provenance ?? []);
    assert.ok(
      evidence.some((record) => record.startsWith('23e2663873b3 ')),
      `${longName} has no upstream-commit evidence in its provenance`,
    );
  }
  assert.equal(generatedMetadata.sources.length, 17);
  assert.equal(generatedMetadata.symbols.length, 1301);
});

void test('precision overrides reach signature help and mini-notation documentation', () => {
  const text = 's("bd").queryArc(0, 1, {})';
  const offset = text.lastIndexOf('{}') + 1;
  const help = provideSignatureHelp(createFeatureHarness(text, offset).context, offset);
  assert.equal(
    help?.signatures[0]?.label,
    'queryArc(begin: Fraction | number, end: Fraction | number, controls?: object)',
  );
  assert.equal(help?.activeParameter, 2);
  assert.match(TOKEN_DESCRIPTIONS.euclid, /a\(3\)/);
});
