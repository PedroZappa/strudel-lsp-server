import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { test } from 'node:test';

import {
  createDefaultLanguageDatabase,
  createLanguageDatabase,
  findHydraChainFact,
  findHydraGlobalFact,
  hydraSignatureLabel,
  HYDRA_CHAIN_FACTS,
  HYDRA_GLOBAL_FACTS,
  HYDRA_PROVENANCE,
  STRUDEL_KABELSALAT_FACTS,
  STRUDEL_RUNTIME_FACTS,
  STRUDEL_SAMPLE_FACTS,
  STRUDEL_UPSTREAM_FACTS,
} from '../../src/languageDatabase/index.js';
import { generatedMetadata } from '../../src/languageDatabase/generated.js';
import { manualSemanticSnapshot } from '../../src/languageDatabase/manual.js';

const repositoryRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');

void test('Hydra facts carry pinned provenance with the licence discrepancy preserved', () => {
  assert.deepEqual(HYDRA_PROVENANCE.strudelHydra, {
    packageName: '@strudel/hydra',
    version: '1.3.0',
    tarball: 'https://registry.npmjs.org/@strudel/hydra/-/hydra-1.3.0.tgz',
    integrity:
      'sha512-STKU05mvAppH+esVHCSrPp7/AMD4cdvrPNbccV98ROb8nziNAkGeoG2PUjok7zCGdH7sYIcTfOyxTK9S1Q2kbA==',
    license: 'AGPL-3.0-or-later',
    repository: 'git+https://codeberg.org/uzu/strudel.git',
  });
  assert.equal(HYDRA_PROVENANCE.hydraSynth.packageName, 'hydra-synth');
  assert.equal(HYDRA_PROVENANCE.hydraSynth.version, '1.4.0');
  assert.equal(
    HYDRA_PROVENANCE.hydraSynth.tarball,
    'https://registry.npmjs.org/hydra-synth/-/hydra-synth-1.4.0.tgz',
  );
  assert.equal(
    HYDRA_PROVENANCE.hydraSynth.integrity,
    'sha512-suKn8wjx5Kqvj5Ev0aTByNzpT+7PTX2Qu83h9mIp7CArFn14VVNxlm6hBS0T/O4GG2E9P9SHvhyN2Ue0f1jH5A==',
  );
  assert.equal(HYDRA_PROVENANCE.hydraSynth.license, 'AGPL');
  assert.equal(HYDRA_PROVENANCE.hydraSynth.bundledLicense, 'AGPL-3.0');
  assert.match(HYDRA_PROVENANCE.hydraSynth.licenseDiscrepancy ?? '', /manifest/);
  assert.match(HYDRA_PROVENANCE.hydraSynth.licenseDiscrepancy ?? '', /version 3/);

  for (const fact of [...HYDRA_GLOBAL_FACTS, ...HYDRA_CHAIN_FACTS]) {
    assert.match(fact.source, /@strudel\/hydra@1\.3\.0|hydra-synth@1\.4\.0/);
  }
});

void test('Hydra facts record the pinned surface and authoritative parameters', () => {
  for (const name of [
    'initHydra',
    'clearHydra',
    'H',
    'osc',
    'shape',
    'src',
    'solid',
    'noise',
    'voronoi',
    'o0',
    'o1',
    'o2',
    'o3',
  ]) {
    assert.ok(findHydraGlobalFact(name) !== undefined, `${name} is missing`);
    assert.equal(findHydraChainFact(name), undefined, `${name} must not be a chain fact`);
  }
  for (const name of [
    'color',
    'modulate',
    'modulateScale',
    'diff',
    'out',
    'rotate',
    'pixelate',
    'kaleid',
    'scrollX',
    'scrollY',
    'luma',
    'repeatX',
    'repeatY',
    'scale',
    'colorama',
  ]) {
    assert.ok(findHydraChainFact(name) !== undefined, `${name} is missing`);
    assert.equal(findHydraGlobalFact(name), undefined, `${name} must not be a global fact`);
  }

  assert.deepEqual(findHydraGlobalFact('osc')?.parameters, [
    { name: 'frequency', default: '60' },
    { name: 'sync', default: '0.1' },
    { name: 'offset', default: '0' },
  ]);
  assert.deepEqual(findHydraGlobalFact('H')?.parameters, [{ name: 'pattern' }]);
  assert.deepEqual(findHydraGlobalFact('src')?.parameters, [{ name: 'tex' }]);
  assert.deepEqual(findHydraChainFact('out')?.parameters, [{ name: 'output', default: 'o0' }]);
  assert.deepEqual(findHydraChainFact('diff')?.parameters, []);
  assert.equal(hydraSignatureLabel(findHydraGlobalFact('H')!), 'H(pattern)');
  assert.equal(hydraSignatureLabel(findHydraGlobalFact('o0')!), 'o0');
  assert.equal(hydraSignatureLabel(findHydraGlobalFact('osc')!), 'osc(frequency, sync, offset)');
});

void test('Hydra facts cover the full pinned hydra-synth@1.4.0 surface including gradient and thresh', () => {
  const globals = new Map(HYDRA_GLOBAL_FACTS.map((fact) => [fact.name, fact]));
  const chains = new Map(HYDRA_CHAIN_FACTS.map((fact) => [fact.name, fact]));
  assert.equal(HYDRA_GLOBAL_FACTS.length, 19);
  assert.equal(HYDRA_CHAIN_FACTS.length, 45);

  assert.deepEqual(findHydraGlobalFact('gradient'), {
    name: 'gradient',
    form: 'global-generator',
    parameters: [{ name: 'speed', default: '0' }],
    description: 'Hydra source generator drawing a gradient from uv coordinates.',
    source: 'hydra-synth@1.4.0 src/glsl/glsl-functions.js:200',
  });
  assert.deepEqual(findHydraChainFact('thresh')?.parameters, [
    { name: 'threshold', default: '0.5' },
    { name: 'tolerance', default: '0.04' },
  ]);
  assert.equal(
    findHydraChainFact('thresh')?.source,
    'hydra-synth@1.4.0 src/glsl/glsl-functions.js:910',
  );
  for (const name of ['s0', 's1', 's2', 's3']) {
    assert.equal(globals.get(name)?.form, 'input-source', `${name} is missing`);
  }

  // Compare with the authoritative pinned source so future surface drift is caught.
  const sourcePath = join(
    repositoryRoot,
    'node_modules',
    'hydra-synth',
    'src',
    'glsl',
    'glsl-functions.js',
  );
  const sourceLines = readFileSync(sourcePath, 'utf8').split('\n');
  const start = sourceLines.findIndex((line) => line.startsWith('export default () => ['));
  assert.ok(start >= 0, 'pinned glsl-functions.js export missing');
  const definitionStarts: number[] = [];
  for (let index = start + 1; index < sourceLines.length; index += 1) {
    if (/^ {2}name: '([A-Za-z_$][\w$]*)',$/.test(sourceLines[index] ?? '')) {
      definitionStarts.push(index);
    }
  }
  assert.equal(definitionStarts.length, 52);
  for (const lineIndex of definitionStarts) {
    const name = /^ {2}name: '([A-Za-z_$][\w$]*)',$/.exec(sourceLines[lineIndex] ?? '')?.[1];
    assert.ok(name !== undefined);
    const end = definitionStarts.find((candidate) => candidate > lineIndex) ?? sourceLines.length;
    const block = sourceLines.slice(lineIndex, end).join('\n');
    const type = /^ {2}type: '([a-zA-Z]+)',$/m.exec(block)?.[1];
    const fact = type === 'src' ? globals.get(name) : chains.get(name);
    assert.ok(fact !== undefined, `${name} is missing from the Hydra fact layer`);
    assert.match(fact.source, new RegExp(`glsl-functions\\.js:${lineIndex + 1}$`));
    const expected = [
      ...block.matchAll(/^ {6}name: '([A-Za-z_$][\w$]*)',\n {6}default: ([^\n,]+),?$/gm),
    ].map((match) => ({
      name: match[1],
      ...(match[2] === 'NaN' ? {} : { default: match[2] }),
    }));
    assert.deepEqual(fact.parameters, expected, `${name} parameters drifted`);
  }
});

void test('Hydra facts never enter the Strudel snapshot or Pattern-method index', () => {
  const database = createDefaultLanguageDatabase();
  const standalone = createLanguageDatabase({
    versions: [
      {
        generated: generatedMetadata,
        manual: manualSemanticSnapshot,
        runtime: [
          ...STRUDEL_RUNTIME_FACTS,
          ...STRUDEL_UPSTREAM_FACTS,
          ...STRUDEL_KABELSALAT_FACTS,
          ...STRUDEL_SAMPLE_FACTS,
        ],
      },
    ],
  });
  assert.equal(database.getSnapshot().catalogVersion, standalone.getSnapshot().catalogVersion);
  assert.equal(database.getSnapshot().version, generatedMetadata.id);

  assert.equal(database.getGlobalRecord('H'), undefined);
  assert.equal(database.getGlobalRecord('osc'), undefined);
  assert.equal(database.getGlobalRecord('initHydra'), undefined);
  assert.equal(database.getMethodRecord('modulateScale'), undefined);
  assert.equal(database.getMethodRecord('diff'), undefined);
  assert.equal(database.getMethodRecord('osc')?.longName, 'Pattern.osc');
});

void test('no Hydra package or Hydra source is vendored into the repository or package', () => {
  const manifest = JSON.parse(readFileSync(join(repositoryRoot, 'package.json'), 'utf8')) as {
    readonly dependencies: Record<string, string>;
    readonly devDependencies: Record<string, string>;
    readonly files: readonly string[];
  };
  // @strudel/hydra is a pinned build-time metadata input; no Hydra package is
  // a runtime dependency or is imported by the published server.
  assert.deepEqual(
    Object.keys(manifest.dependencies).filter((name) => name.includes('hydra')),
    [],
  );
  assert.equal(manifest.devDependencies['@strudel/hydra'], '1.3.0');
  assert.deepEqual([...manifest.files], ['dist/src', 'LICENSE']);

  const vendored = globSync('{src,dist}/**/{glsl-functions.js,hydra.mjs,hydra-synth.js}', {
    cwd: repositoryRoot,
  });
  assert.deepEqual(vendored, []);
});
