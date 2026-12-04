import assert from 'node:assert/strict';

import { test } from 'node:test';

import {
  provideCompletion,
  provideDefinition,
  provideDiagnostics,
  provideHover,
  provideReferences,
  provideSignatureHelp,
} from '../../src/features/index.js';

import { createFeatureHarness } from './helpers.js';

const validChains = [
  'await setCps(100/60/4)',
  'n("<0 -1 1 -2>/2").scale("D1:major").s("gm_lead_8_bass_lead:1").lp(800).clip(.1).attack(.2).release(.12)',
  'rand.range(.7,1).fast(4)',
  'saw.range(.8,1).fast(4)',
  's_polymeter(s("bd"), s("hh"))',
  'osc(10).color("teal").out(o0)._pianoroll()',
].join('\n');

void test('valid chained methods and runtime-injected names are known', () => {
  assert.deepEqual(
    provideDiagnostics(createFeatureHarness(validChains).context).map(
      (diagnostic) => diagnostic.code,
    ),
    [],
  );

  const unknown = createFeatureHarness('unknownFn()\ns("bd").nope()');
  assert.deepEqual(
    provideDiagnostics(unknown.context).map((diagnostic) => diagnostic.code),
    ['unknown-global', 'unknown-pattern-method'],
  );
});

void test('runtime facts appear in completion, hover and signature help', () => {
  const globals = provideCompletion(createFeatureHarness('se').context, 2);
  assert.ok(globals.some((candidate) => candidate.label === 'setCps'));
  const polymorphic = provideCompletion(createFeatureHarness('s_p').context, 3);
  assert.ok(polymorphic.some((candidate) => candidate.label === 's_polymeter'));
  const members = provideCompletion(createFeatureHarness('s("bd")._pie').context, 11);
  assert.ok(members.some((candidate) => candidate.label === '_pianoroll'));

  const setCpsText = 'await setCps(100/60/4)';
  const setCpsOffset = setCpsText.indexOf('setCps');
  const setCpsHover = provideHover(
    createFeatureHarness(setCpsText, setCpsOffset).context,
    setCpsOffset,
  );
  assert.match(setCpsHover?.contents ?? '', /Strudel runtime source: `@strudel\/repl@1\.3\.0/);

  const chainText = 'osc(10).out(o0)._pianoroll()';
  const pianoOffset = chainText.indexOf('_pianoroll');
  const pianoHover = provideHover(
    createFeatureHarness(chainText, pianoOffset).context,
    pianoOffset,
  );
  assert.match(pianoHover?.contents ?? '', /Strudel runtime source: `@strudel\/repl@1\.3\.0/);

  const signatureText = 'setCps(100)';
  const signatureOffset = signatureText.indexOf('100');
  const signature = provideSignatureHelp(
    createFeatureHarness(signatureText, signatureOffset).context,
    signatureOffset,
  );
  assert.equal(signature?.signatures[0]?.label, 'setCps(cps: number | Pattern)');
});

void test('mini-notation string methods and runtime chains keep their types', () => {
  const addText = 'note("<[D@3 A@2 ~ D@2]>".add("12,24"))';
  const addOffset = addText.indexOf('.add') + 1;
  const addHover = provideHover(createFeatureHarness(addText, addOffset).context, addOffset);
  assert.match(addHover?.contents ?? '', /Mini-notation string operation/);

  const scaleText = 'n("0 2 4").scale("C:major").s("piano")';
  const scaleOffset = scaleText.indexOf('.scale') + 1;
  const scaleHover = provideHover(
    createFeatureHarness(scaleText, scaleOffset).context,
    scaleOffset,
  );
  assert.match(scaleHover?.contents ?? '', /1\.3\.0 REPL bundle/);
});

void test('runtime facts add no declarations or navigation', () => {
  const text = 'setCps(60)\ns_polymeter(s("bd"))\nosc(1)._scope()';
  for (const name of ['setCps', 's_polymeter', '_scope']) {
    const offset = text.indexOf(name);
    const harness = createFeatureHarness(text, offset);
    assert.equal(provideDefinition(harness.context, offset), undefined);
    for (const reference of provideReferences(harness.context, offset, true)) {
      assert.ok(reference.range.startOffset >= 0 && reference.range.endOffset <= text.length);
    }
  }
});
