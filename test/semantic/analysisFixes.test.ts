import assert from 'node:assert/strict';

import { test } from 'node:test';

import { provideCompletion } from '../../src/features/index.js';
import { createFeatureHarness } from '../features/helpers.js';

void test('bare arrow parameters declare a symbol and analyze the body', () => {
  for (const text of [
    's("hh*8").sometimes(x=>x.speed("0.5"))',
    's("hh*8").sometimes((x)=>x.speed("0.5"))',
  ]) {
    const semantic = createFeatureHarness(text).context.semantic;
    const names = [...semantic.symbols.values()].map((symbol) => symbol.name);
    assert.ok(names.includes('x'), `${text}: missing parameter symbol x`);
    assert.ok(
      semantic.references.some(
        (reference) => reference.name === 'speed' && reference.kind === 'method',
      ),
      `${text}: arrow body was not analyzed`,
    );
    assert.equal(
      semantic.references.filter(
        (reference) => reference.name === 'x' && reference.resolvedSymbolId === undefined,
      ).length,
      0,
      `${text}: spurious unresolved parameter reference`,
    );
    assert.equal(semantic.miniNotationArguments.length >= 2, true);
  }

  const incomplete = createFeatureHarness('const f=x=>').context.semantic;
  assert.equal(
    incomplete.references.filter((reference) => reference.name === 'x').length,
    0,
    'incomplete arrow body must not create a body reference',
  );
});

void test('identifier initializers create references and propagate types', () => {
  const semantic = createFeatureHarness('const pat = s;\npat("bd*4")').context.semantic;
  assert.ok(
    semantic.references.some(
      (reference) =>
        reference.name === 's' &&
        reference.kind === 'value' &&
        reference.resolvedSymbolId === 'builtin:builtin:s',
    ),
    'identifier initializer must produce a resolved reference',
  );
  const alias = [...semantic.symbols.values()].find((symbol) => symbol.name === 'pat');
  assert.equal(alias?.type.kind, 'Function');
  assert.equal(alias?.type.returnType?.kind, 'Pattern');
});

void test('ternary conditions, subscripts, constructors and computed keys are inferred', () => {
  const cases: readonly [string, string][] = [
    ['flag ? s("bd") : s("sd")', 'flag'],
    ['arr[idx]', 'idx'],
    ['new Pattern(fn)', 'Pattern'],
    ['({[key]: s("bd")})', 'key'],
  ];
  for (const [text, expected] of cases) {
    const references = createFeatureHarness(text).context.semantic.references;
    assert.ok(
      references.some((reference) => reference.name === expected),
      `${text}: missing reference to ${expected}`,
    );
  }
});

void test('nested assignments do not create global declarations and scope IDs stay unique', () => {
  const semantic = createFeatureHarness('s("bd").gain(x = 1)\nfunction outer() { return s("sd"); }')
    .context.semantic;
  assert.equal(
    [...semantic.symbols.values()].some((symbol) => symbol.name === 'x'),
    false,
    'nested assignment must not declare a global symbol',
  );
  const globalScope = [...semantic.scopes.values()].find((scope) => scope.parentId === '');
  if (globalScope !== undefined) {
    assert.equal(globalScope.childIds.length, new Set(globalScope.childIds).size);
  }
});

void test('completion replaces the entire identifier when invoked mid-word', () => {
  const text = 's("bd").fast(2)';
  const offset = text.indexOf('fast') + 3;
  const candidate = provideCompletion(createFeatureHarness(text, offset).context, offset).find(
    (item) => item.label === 'fast',
  );
  assert.ok(candidate !== undefined);
  assert.deepEqual(
    [candidate.replacementRange.startOffset, candidate.replacementRange.endOffset],
    [text.indexOf('fast'), text.indexOf('fast') + 4],
  );
});
