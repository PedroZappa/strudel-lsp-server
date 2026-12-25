import assert from 'node:assert/strict';

import { test } from 'node:test';

import { DIAGNOSTIC_CODES } from '../../src/configuration/diagnostics.js';
import {
  createDefaultLanguageDatabase,
  createLanguageDatabase,
  type GeneratedMetadataSnapshot,
} from '../../src/languageDatabase/index.js';
import { manualSemanticSnapshot } from '../../src/languageDatabase/manual.js';
import { generatedMetadata } from '../../src/languageDatabase/generated.js';

import { provideCompletion, provideDiagnostics, provideHover } from '../../src/features/index.js';

import { createFeatureHarness, isMiniNotationSoundCandidate } from './helpers.js';

function documentedExampleDatabase(): ReturnType<typeof createLanguageDatabase> {
  const generated: GeneratedMetadataSnapshot = {
    ...generatedMetadata,
    symbols: generatedMetadata.symbols.map((symbol) =>
      symbol.name === 's'
        ? {
            ...symbol,
            sourceFile: 'docs.mjs',
            sourceLine: 42,
            examples: [
              's("alpha amber")',
              'sound("amber aqua")',
              's("arg")',
              's("alpha")',
              'n("c3")',
            ],
          }
        : { ...symbol, examples: [] },
    ),
  };
  return createLanguageDatabase({
    versions: [
      {
        generated,
        manual: manualSemanticSnapshot,
        runtime: [
          {
            name: 'amber',
            kind: 'sample',
            returnType: 'SampleName',
            description: 'Pinned catalog amber.',
          },
        ],
      },
    ],
  });
}

void test('step completion and hover use literal samples keys before catalog samples', () => {
  const text = 'const bank = samples({ bd: "bd.wav", hh: "hh.wav", alt: "alt.wav" })\ns("b")';
  const offset = text.lastIndexOf('b') + 1;
  const harness = createFeatureHarness(text, offset);
  const candidates = provideCompletion(harness.context, offset);

  assert.equal(candidates[0]?.label, 'bd');
  assert.equal(candidates[0]?.detail, 'sample key');
  assert.equal(candidates.filter((candidate) => candidate.label === 'bd').length, 1);
  assert.ok(
    candidates.some((candidate) => candidate.detail === 'documented sound example'),
    'documented sound examples must remain in completion',
  );
  assert.ok(
    candidates
      .slice(1)
      .every((candidate) => isMiniNotationSoundCandidate(candidate, { allowSampleKeys: true })),
  );
  assert.match(candidates[0]?.documentation ?? '', /literal .*samples\(\{\.\.\.\}\)/);
  assert.deepEqual(
    [candidates[0]?.replacementRange.startOffset, candidates[0]?.replacementRange.endOffset],
    [offset - 1, offset],
  );

  const hoverText = 'samples({ bd: "bd.wav" })\ns("bd")';
  const hoverOffset = hoverText.lastIndexOf('bd');
  const hoverHarness = createFeatureHarness(hoverText, hoverOffset);
  const hover = provideHover(hoverHarness.context, hoverOffset);
  assert.ok(hover !== undefined);
  assert.match(hover.contents, /sample key/);
  assert.match(hover.contents, /literal .*samples\(\{\.\.\.\}\)/);
  assert.deepEqual(
    [hover.range.startOffset, hover.range.endOffset],
    [hoverOffset, hoverOffset + 2],
  );
});

void test('catalog samples are appended with pinned provenance and local keys win', () => {
  const database = createDefaultLanguageDatabase({
    runtime: [
      {
        name: 'bd',
        kind: 'sample',
        returnType: 'SampleName',
        description: 'Pinned catalog kick sample.',
      },
      {
        name: 'hh',
        kind: 'sample',
        returnType: 'SampleName',
        description: 'Pinned catalog hat sample.',
      },
    ],
  });
  const text = 's("b")';
  const offset = text.length - 2;
  const harness = createFeatureHarness(text, offset, { database });
  const candidates = provideCompletion(harness.context, offset);

  const pinnedSample = candidates.find((candidate) => candidate.label === 'bd');
  assert.ok(pinnedSample !== undefined, 'pinned catalog bd sample is missing');
  assert.match(pinnedSample.detail ?? '', /^catalog sample · strudel-1\.3\.0:/);
  assert.match(pinnedSample.documentation ?? '', /Pinned catalog kick sample\./);
  assert.ok(candidates.every((candidate) => isMiniNotationSoundCandidate(candidate)));

  const localText = 'samples({ bd: "local.wav" })\ns("b")';
  const localOffset = localText.length - 2;
  const local = createFeatureHarness(localText, localOffset, { database });
  const localCandidates = provideCompletion(local.context, localOffset);
  assert.equal(localCandidates[0]?.label, 'bd');
  assert.equal(localCandidates[0]?.detail, 'sample key');
  assert.ok(
    localCandidates
      .slice(1)
      .every((candidate) => isMiniNotationSoundCandidate(candidate, { allowSampleKeys: true })),
  );
});

void test('note-name completion and hover are gated on pinned note metadata', () => {
  const text = 'note("c")';
  const offset = text.indexOf('c');
  const candidates = provideCompletion(createFeatureHarness(text, offset).context, offset);
  const labels = candidates.map((candidate) => candidate.label);

  assert.ok(labels.includes('c'));
  assert.ok(labels.includes('c4'));
  assert.ok(labels.includes('A4'));
  assert.ok(labels.includes('c#5'));
  assert.ok(candidates.every((candidate) => candidate.detail === 'note name'));

  const hoverText = 'note("c4")';
  const hoverOffset = hoverText.indexOf('c4');
  const hover = provideHover(createFeatureHarness(hoverText, hoverOffset).context, hoverOffset);
  assert.ok(hover !== undefined);
  assert.match(hover.contents, /note name/);
  assert.match(hover.contents, /midi number/i);
  assert.deepEqual(
    [hover.range.startOffset, hover.range.endOffset],
    [hoverOffset, hoverOffset + 2],
  );

  const otherOwner = 'n("c")';
  const otherOffset = otherOwner.length - 2;
  assert.deepEqual(
    provideCompletion(createFeatureHarness(otherOwner, otherOffset).context, otherOffset),
    [],
  );

  const strippedGenerated: GeneratedMetadataSnapshot = {
    ...generatedMetadata,
    symbols: generatedMetadata.symbols.map((symbol) =>
      symbol.longName === 'note' ? { ...symbol, description: undefined, examples: [] } : symbol,
    ),
  };
  const strippedDatabase = createLanguageDatabase({
    versions: [{ generated: strippedGenerated, manual: manualSemanticSnapshot }],
  });
  assert.deepEqual(
    provideCompletion(
      createFeatureHarness(text, offset, { database: strippedDatabase }).context,
      offset,
    ),
    [],
  );
});

void test('scale-type completion and hover use pinned scale metadata without filtering note tokens', () => {
  const text = 'n("0 2").scale("C:maj")\nnote("c")';
  const offset = text.indexOf('maj') + 3;
  const candidates = provideCompletion(createFeatureHarness(text, offset).context, offset);
  const labels = candidates.map((candidate) => candidate.label);

  assert.deepEqual(labels, ['major']);
  assert.equal(candidates[0]?.detail, 'scale type');
  assert.match(candidates[0]?.documentation ?? '', /Turns numbers into notes/);
  assert.deepEqual(
    [candidates[0]?.replacementRange.startOffset, candidates[0]?.replacementRange.endOffset],
    [offset - 3, offset],
  );

  for (const [prefix, expected] of [
    ['min', 'minor'],
    ['blu', 'blues'],
  ] as const) {
    const prefixedText = `n("0 2").scale("C:${prefix}")`;
    const prefixedOffset = prefixedText.indexOf(prefix) + prefix.length;
    assert.deepEqual(
      provideCompletion(
        createFeatureHarness(prefixedText, prefixedOffset).context,
        prefixedOffset,
      ).map((candidate) => candidate.label),
      [expected],
    );
  }

  const noteText = 'n("0 2").scale("C:minor")\nnote("c")';
  const noteOffset = noteText.lastIndexOf('c');
  const noteLabels = provideCompletion(
    createFeatureHarness(noteText, noteOffset).context,
    noteOffset,
  ).map((candidate) => candidate.label);
  assert.ok(noteLabels.includes('c'));

  const hoverText = 'n("0 2").scale("C:major")';
  const hoverOffset = hoverText.indexOf('major') + 1;
  const hover = provideHover(createFeatureHarness(hoverText, hoverOffset).context, hoverOffset);
  assert.ok(hover !== undefined);
  assert.match(hover.contents, /scale type/);
  assert.match(hover.contents, /quantizes notes to a scale/);
  assert.deepEqual(
    [hover.range.startOffset, hover.range.endOffset],
    [hoverText.indexOf('major'), hoverText.indexOf('major') + 5],
  );

  const strippedGenerated: GeneratedMetadataSnapshot = {
    ...generatedMetadata,
    symbols: generatedMetadata.symbols.map((symbol) =>
      symbol.longName === 'scale' ? { ...symbol, examples: [] } : symbol,
    ),
  };
  const strippedDatabase = createLanguageDatabase({
    versions: [{ generated: strippedGenerated, manual: manualSemanticSnapshot }],
  });
  assert.deepEqual(
    provideCompletion(
      createFeatureHarness(text, offset, { database: strippedDatabase }).context,
      offset,
    ),
    [],
  );
});

void test('scale-type completion stays safe during an incomplete live-coding chain', () => {
  const text = 'n("0 2").scale("C:maj").fa';
  const offset = text.indexOf('maj') + 3;
  const harness = createFeatureHarness(text, offset);

  assert.deepEqual(
    provideCompletion(harness.context, offset).map((candidate) => candidate.label),
    ['major'],
  );
  assert.equal(
    provideDiagnostics(harness.context).some((diagnostic) => diagnostic.severity === 'error'),
    false,
  );
});

void test('ADR-093 leaves the scale fallback limited to double-quoted literals', () => {
  const templateText = 'n("0 2").scale(`C:maj`)';
  const templateOffset = templateText.indexOf('maj') + 3;
  const template = createFeatureHarness(templateText, templateOffset);
  assert.deepEqual(provideCompletion(template.context, templateOffset), []);

  const stringText = 'n("0 2").scale("C:maj")';
  const stringOffset = stringText.indexOf('maj') + 3;
  const stringLiteral = createFeatureHarness(stringText, stringOffset);
  assert.deepEqual(
    provideCompletion(stringLiteral.context, stringOffset).map((candidate) => candidate.label),
    ['major'],
  );
});

void test('literal sample completion stays safe during an incomplete live-coding chain', () => {
  const text = 'samples({ bd: "bd.wav" })\ns("b").fa';
  const offset = text.indexOf('b', text.lastIndexOf('s("')) + 1;
  const harness = createFeatureHarness(text, offset);
  const candidates = provideCompletion(harness.context, offset);

  assert.equal(candidates[0]?.label, 'bd');
  assert.equal(candidates[0]?.detail, 'sample key');
  assert.ok(
    candidates
      .slice(1)
      .every((candidate) => isMiniNotationSoundCandidate(candidate, { allowSampleKeys: true })),
  );
  assert.equal(
    provideDiagnostics(harness.context).some((diagnostic) => diagnostic.severity === 'error'),
    false,
  );
});

void test('dynamic sample keys produce no candidates or unknown-sample diagnostics', () => {
  const text = 'const key = "bd"\nsamples({ [key]: "bd.wav", ...more })\ns("b")';
  const stepOffset = text.lastIndexOf('b');
  const database = createLanguageDatabase({
    versions: [{ generated: generatedMetadata, manual: manualSemanticSnapshot }],
  });
  const harness = createFeatureHarness(text, stepOffset + 1, { database });

  const candidates = provideCompletion(harness.context, stepOffset + 1);
  assert.equal(
    candidates.some((candidate) => candidate.detail === 'sample key'),
    false,
  );
  assert.ok(candidates.every((candidate) => isMiniNotationSoundCandidate(candidate)));
  const diagnostics = provideDiagnostics(harness.context);
  assert.equal(
    diagnostics.some(
      (diagnostic) => !(DIAGNOSTIC_CODES as readonly string[]).includes(diagnostic.code ?? ''),
    ),
    false,
  );
  assert.equal(
    diagnostics.some(
      (diagnostic) =>
        diagnostic.range.startOffset <= stepOffset && stepOffset < diagnostic.range.endOffset,
    ),
    false,
  );
});

void test('documented sound examples follow local keys and catalog samples with provenance', () => {
  const database = documentedExampleDatabase();
  const text = 'samples({ alpha: "alpha.wav" })\ns("a")';
  const offset = text.lastIndexOf('a') + 1;
  const candidates = provideCompletion(
    createFeatureHarness(text, offset, { database }).context,
    offset,
  );

  assert.deepEqual(
    candidates.map((candidate) => candidate.label),
    ['alpha', 'amber', 'aqua', 'arg'],
  );
  assert.equal(candidates[0]?.detail, 'sample key');
  assert.match(candidates[1]?.detail ?? '', /strudel-1\.3\.0:/);
  assert.ok(candidates.slice(2).every((candidate) => isMiniNotationSoundCandidate(candidate)));

  const documented = candidates[2];
  assert.ok(documented !== undefined);
  assert.match(documented.documentation ?? '', /pinned official example for `s`/);
  assert.match(documented.documentation ?? '', /docs\.mjs:42/);
  assert.match(documented.documentation ?? '', /Catalog version: `strudel-1\.3\.0:/);
  assert.match(documented.documentation ?? '', /not a complete catalog/);
});

void test('documented sound hover stays completion-only and scoped to sound owners', () => {
  const database = documentedExampleDatabase();
  const text = 's("aqua")\nnote("aqu")';
  const soundOffset = text.indexOf('aqua');
  const soundHarness = createFeatureHarness(text, soundOffset, { database });
  const hover = provideHover(soundHarness.context, soundOffset);

  assert.ok(hover !== undefined);
  assert.match(hover.contents, /\*\*aqua\*\* — documented sound example/);
  assert.match(hover.contents, /pinned official example for `s`/);
  assert.match(hover.contents, /docs\.mjs:42/);
  assert.match(hover.contents, /_Owner: s_/);
  assert.match(hover.contents, /not a complete catalog/);

  const noteOffset = text.lastIndexOf('aqu') + 3;
  const noteHarness = createFeatureHarness(text, noteOffset, { database });
  assert.deepEqual(provideCompletion(noteHarness.context, noteOffset), []);
  assert.equal(provideHover(noteHarness.context, noteOffset), undefined);

  const diagnostics = provideDiagnostics(soundHarness.context);
  assert.equal(
    diagnostics.some((diagnostic) => diagnostic.severity === 'error'),
    false,
  );
  assert.equal(
    diagnostics.some(
      (diagnostic) => !(DIAGNOSTIC_CODES as readonly string[]).includes(diagnostic.code ?? ''),
    ),
    false,
  );
});
