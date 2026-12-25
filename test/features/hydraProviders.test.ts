import assert from 'node:assert/strict';

import { test } from 'node:test';

import { DIAGNOSTIC_CODES } from '../../src/configuration/index.js';
import {
  provideCompletion,
  provideDefinition,
  provideDiagnostics,
  provideHover,
  provideReferences,
  provideSignatureHelp,
} from '../../src/features/index.js';

import { createFeatureHarness } from './helpers.js';

void test('Hydra completion serves bare facts and leaves member collisions with Strudel', () => {
  const bare = provideCompletion(createFeatureHarness('os').context, 2);
  const osc = bare.find((candidate) => candidate.label === 'osc');
  assert.ok(osc !== undefined);
  assert.equal(osc.detail, 'osc(frequency, sync, offset)');
  assert.match(osc.documentation ?? '', /hydra-synth@1\.4\.0/);
  assert.deepEqual([osc.replacementRange.startOffset, osc.replacementRange.endOffset], [0, 2]);

  const shape = provideCompletion(createFeatureHarness('sha').context, 3);
  assert.equal(
    shape.find((candidate) => candidate.label === 'shape')?.detail,
    'shape(sides, radius, smoothing)',
  );

  const initializer = provideCompletion(createFeatureHarness('i').context, 1);
  assert.equal(
    initializer.find((candidate) => candidate.label === 'initHydra')?.detail,
    'initHydra(options)',
  );
  assert.match(
    initializer.find((candidate) => candidate.label === 'initHydra')?.documentation ?? '',
    /@strudel\/hydra@1\.3\.0/,
  );
  const teardown = provideCompletion(createFeatureHarness('c').context, 1);
  assert.equal(
    teardown.find((candidate) => candidate.label === 'clearHydra')?.detail,
    'clearHydra()',
  );

  const outputs = provideCompletion(createFeatureHarness('o').context, 1).filter((candidate) =>
    /^o[0-3]$/.test(candidate.label),
  );
  assert.deepEqual(
    outputs.map((candidate) => candidate.label),
    ['o0', 'o1', 'o2', 'o3'],
  );
  assert.ok(outputs.every((candidate) => candidate.kind === 'value'));

  const memberCollision = provideCompletion(createFeatureHarness('s("bd").os').context, 9);
  const memberOsc = memberCollision.find((candidate) => candidate.label === 'osc');
  assert.equal(memberOsc?.kind, 'method');
  assert.equal(memberOsc?.detail, 'Pattern');
  assert.doesNotMatch(memberOsc?.documentation ?? '', /Hydra/);

  const chains = provideCompletion(createFeatureHarness('osc(1).mod').context, 10);
  assert.deepEqual(
    chains.map((candidate) => candidate.label),
    [
      'mod',
      'mode',
      'modulate',
      'modulateHue',
      'modulateKaleid',
      'modulatePixelate',
      'modulateRepeat',
      'modulateRepeatX',
      'modulateRepeatY',
      'modulateRotate',
      'modulateScale',
      'modulateScrollX',
      'modulateScrollY',
    ],
  );
  assert.ok(chains.every((candidate) => candidate.kind === 'method'));

  const colorama = provideCompletion(createFeatureHarness('osc(1).co').context, 8);
  // `color` is a real Strudel Pattern method, so it keeps its Strudel detail
  // and the Hydra chain fact of the same name does not replace it.
  assert.equal(colorama.find((candidate) => candidate.label === 'color')?.detail, 'Pattern');
  assert.equal(
    colorama.find((candidate) => candidate.label === 'colorama')?.detail,
    'colorama(amount)',
  );

  const out = provideCompletion(createFeatureHarness('osc(1).o').context, 8);
  assert.equal(out.find((candidate) => candidate.label === 'out')?.detail, 'out(output)');
});

void test('Hydra hover resolves by call form and never reuses Strudel Pattern docs', () => {
  const bareText = 'osc(10, 0.9, 300)';
  const bareOffset = bareText.indexOf('osc');
  const bare = provideHover(createFeatureHarness(bareText, bareOffset).context, bareOffset);
  assert.ok(bare !== undefined);
  assert.match(bare.contents, /\*\*osc\*\* — Hydra global generator/);
  assert.match(bare.contents, /Signature: `osc\(frequency, sync, offset\)`/);
  assert.match(bare.contents, /`frequency` — default `60`/);
  assert.match(bare.contents, /hydra-synth@1\.4\.0/);
  assert.doesNotMatch(bare.contents, /Pattern method/);
  assert.doesNotMatch(bare.contents, /OSC output/);

  const memberText = 's("bd").osc(2)';
  const memberOffset = memberText.indexOf('.osc') + 1;
  const member = provideHover(createFeatureHarness(memberText, memberOffset).context, memberOffset);
  assert.ok(member !== undefined);
  assert.match(member.contents, /\*\*osc\*\* — Pattern method/);
  assert.doesNotMatch(member.contents, /Hydra/);

  const colorText = 'osc(10).color(1, 1, 1, 1)';
  const colorOffset = colorText.indexOf('.color') + 1;
  const hydraColor = provideHover(
    createFeatureHarness(colorText, colorOffset).context,
    colorOffset,
  );
  assert.match(hydraColor?.contents ?? '', /\*\*color\*\* — Hydra chain method/);
  assert.match(hydraColor?.contents ?? '', /hydra-synth@1\.4\.0/);
  assert.doesNotMatch(hydraColor?.contents ?? '', /Hexadecimal or CSS color name/);

  const patternColorText = 's("bd").color("red")';
  const patternColorOffset = patternColorText.indexOf('.color') + 1;
  const patternColor = provideHover(
    createFeatureHarness(patternColorText, patternColorOffset).context,
    patternColorOffset,
  );
  assert.match(patternColor?.contents ?? '', /Pattern method/);
  assert.doesNotMatch(patternColor?.contents ?? '', /Hydra chain method/);

  const chainText = 'osc(10).diff(osc(2)).modulateScale(osc(3)).out(o0)';
  for (const [name, expected] of [
    ['diff', /\*\*diff\*\* — Hydra chain method/],
    ['modulateScale', /\*\*modulateScale\*\* — Hydra chain method/],
    ['out', /\*\*out\*\* — Hydra chain method/],
  ] as const) {
    const offset = chainText.indexOf(`.${name}`) + 1;
    const hover = provideHover(createFeatureHarness(chainText, offset).context, offset);
    assert.ok(hover !== undefined, `${name} has no hover`);
    assert.match(hover.contents, expected);
    assert.match(hover.contents, /hydra-synth@1\.4\.0/);
    assert.doesNotMatch(hover.contents, /Pattern method/);
    assert.doesNotMatch(hover.contents, /Hexadecimal or CSS color name/);
  }

  const sample = 'shape(H("3 4 5 [6 7]*2")).out(o0)';
  for (const [name, expected] of [
    ['shape', /Hydra global generator/],
    ['H', /Hydra bridge/],
    ['o0', /Hydra output source/],
  ] as const) {
    const offset = sample.indexOf(name);
    const hover = provideHover(createFeatureHarness(sample, offset).context, offset);
    assert.ok(hover !== undefined, `${name} has no hover`);
    assert.match(hover.contents, expected);
  }

  for (const [name, expected] of [
    ['initHydra', /Hydra initializer/],
    ['clearHydra', /Hydra teardown helper/],
  ] as const) {
    const text = `await ${name}()`;
    const offset = text.indexOf(name);
    const hover = provideHover(createFeatureHarness(text, offset).context, offset);
    assert.ok(hover !== undefined);
    assert.match(hover.contents, expected);
    assert.match(hover.contents, /@strudel\/hydra@1\.3\.0/);
  }

  const shadowed = 'const osc = 5\nosc(1)';
  const shadowOffset = shadowed.lastIndexOf('osc');
  const shadowHover = provideHover(
    createFeatureHarness(shadowed, shadowOffset).context,
    shadowOffset,
  );
  assert.match(shadowHover?.contents ?? '', /Variable/);
  assert.doesNotMatch(shadowHover?.contents ?? '', /Hydra/);
});

void test('gradient() and .thresh() resolve across completion, hover, signature help and diagnostics', () => {
  const gradientText = 'gradient(0.5)';
  const gradientOffset = gradientText.indexOf('gradient');
  const gradientCompletion = provideCompletion(createFeatureHarness('grad').context, 4).find(
    (candidate) => candidate.label === 'gradient',
  );
  assert.equal(gradientCompletion?.detail, 'gradient(speed)');
  assert.match(gradientCompletion?.documentation ?? '', /hydra-synth@1\.4\.0/);
  const gradientHover = provideHover(
    createFeatureHarness(gradientText, gradientOffset).context,
    gradientOffset,
  );
  assert.match(gradientHover?.contents ?? '', /\*\*gradient\*\* — Hydra global generator/);
  assert.match(gradientHover?.contents ?? '', /glsl-functions\.js:200/);

  const threshText = 'osc(10).thresh(0.5, 0.04)';
  const threshOffset = threshText.indexOf('.thresh') + 1;
  const threshCompletion = provideCompletion(createFeatureHarness('osc(1).thr').context, 10).find(
    (candidate) => candidate.label === 'thresh',
  );
  assert.equal(threshCompletion?.detail, 'thresh(threshold, tolerance)');
  const threshHover = provideHover(
    createFeatureHarness(threshText, threshOffset).context,
    threshOffset,
  );
  assert.match(threshHover?.contents ?? '', /\*\*thresh\*\* — Hydra chain method/);
  assert.match(threshHover?.contents ?? '', /glsl-functions\.js:910/);

  const threshSignature = provideSignatureHelp(
    createFeatureHarness(threshText, threshText.lastIndexOf('0.04')).context,
    threshText.lastIndexOf('0.04'),
  );
  assert.equal(threshSignature?.signatures[0]?.label, 'thresh(threshold, tolerance)');
  assert.equal(threshSignature?.signatures[0]?.parameters[0]?.documentation, 'Default: `0.5`');
  assert.equal(threshSignature?.signatures[0]?.parameters[1]?.documentation, 'Default: `0.04`');

  const source = 'await initHydra()\ngradient(0.5).thresh(0.5, 0.04).out(o0)\nsrc(s0)';
  assert.deepEqual(
    provideDiagnostics(createFeatureHarness(source).context).map((diagnostic) => diagnostic.code),
    [],
  );
});

void test('Hydra signature help uses pinned parameter names and defaults only', () => {
  const oscText = 'osc(10, 0.9, 300)';
  const oscOffset = oscText.indexOf('0.9');
  const oscResult = provideSignatureHelp(
    createFeatureHarness(oscText, oscOffset).context,
    oscOffset,
  );
  assert.ok(oscResult !== undefined);
  assert.equal(oscResult.signatures[0]?.label, 'osc(frequency, sync, offset)');
  assert.equal(oscResult.activeParameter, 1);
  assert.equal(oscResult.signatures[0]?.parameters[0]?.documentation, 'Default: `60`');
  assert.equal(oscResult.signatures[0]?.parameters[2]?.documentation, 'Default: `0`');
  assert.match(oscResult.signatures[0]?.documentation ?? '', /hydra-synth@1\.4\.0/);

  const bridgeText = 'H("3 4 5 [6 7]*2")';
  const bridgeOffset = bridgeText.indexOf('3 4 5');
  assert.equal(
    provideSignatureHelp(createFeatureHarness(bridgeText, bridgeOffset).context, bridgeOffset)
      ?.signatures[0]?.label,
    'H(pattern)',
  );

  const chainText = 'osc(2).modulateScale(osc(3), 2)';
  const chainOffset = chainText.lastIndexOf('2');
  const chainResult = provideSignatureHelp(
    createFeatureHarness(chainText, chainOffset).context,
    chainOffset,
  );
  assert.ok(chainResult !== undefined);
  assert.equal(chainResult.signatures[0]?.label, 'modulateScale(multiple, offset)');
  assert.equal(chainResult.activeParameter, 1);
  assert.equal(chainResult.signatures[0]?.parameters[1]?.documentation, 'Default: `1`');

  const outputText = 'osc(2).out(o0)';
  const outputOffset = outputText.indexOf('o0');
  const outputResult = provideSignatureHelp(
    createFeatureHarness(outputText, outputOffset).context,
    outputOffset,
  );
  assert.equal(outputResult?.signatures[0]?.label, 'out(output)');
  assert.equal(outputResult?.activeParameter, 0);

  const hydraColorText = 'osc(2).color(1, 1, 1, 1)';
  const hydraColorOffset = hydraColorText.lastIndexOf('1');
  const hydraColorResult = provideSignatureHelp(
    createFeatureHarness(hydraColorText, hydraColorOffset).context,
    hydraColorOffset,
  );
  assert.equal(hydraColorResult?.signatures[0]?.label, 'color(r, g, b, a)');
  assert.match(hydraColorResult?.signatures[0]?.documentation ?? '', /hydra-synth@1\.4\.0/);

  const patternColorText = 's("bd").color("red")';
  const patternColorOffset = patternColorText.indexOf('red');
  const patternColorResult = provideSignatureHelp(
    createFeatureHarness(patternColorText, patternColorOffset).context,
    patternColorOffset,
  );
  assert.equal(patternColorResult?.signatures[0]?.label, 'color(color: string)');
  assert.doesNotMatch(
    patternColorResult?.signatures[0]?.documentation ?? '',
    /hydra-synth@1\.4\.0/,
  );

  const initText = 'initHydra()';
  const initResult = provideSignatureHelp(
    createFeatureHarness(initText, initText.length - 1).context,
    initText.length - 1,
  );
  assert.equal(initResult?.signatures[0]?.label, 'initHydra(options)');
});

void test('recognised Hydra facts are known names without a new diagnostic code', () => {
  const sample =
    'await initHydra()\n' +
    'osc(10, 0.9, 300).color(1).diff(osc(2)).modulateScale(osc(3)).out()\n' +
    'shape(H("3 4 5 [6 7]*2")).out(o0)\n' +
    'clearHydra()';
  const diagnostics = provideDiagnostics(createFeatureHarness(sample).context);
  assert.deepEqual(
    diagnostics.map((diagnostic) => diagnostic.code),
    [],
  );

  const unknown = createFeatureHarness('unknownFn()\ns("bd").nope()');
  assert.deepEqual(
    provideDiagnostics(unknown.context).map((diagnostic) => diagnostic.code),
    ['unknown-global', 'unknown-pattern-method'],
  );

  assert.deepEqual(
    [...DIAGNOSTIC_CODES].filter((code) => code.startsWith('hydra')),
    [],
  );
});

void test('Hydra facts add no declarations and no navigation into vendored bundles', () => {
  const text = 'osc(10).out(o0)\ninitHydra()';
  for (const name of ['osc', 'o0', 'initHydra']) {
    const offset = text.indexOf(name);
    const harness = createFeatureHarness(text, offset);
    assert.equal(provideDefinition(harness.context, offset), undefined);
    assert.deepEqual(provideReferences(harness.context, offset, true), []);
  }
});
