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
  STRUDEL_RUNTIME_FACTS,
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

void test('Hydra facts never enter the Strudel snapshot or Pattern-method index', () => {
  const database = createDefaultLanguageDatabase();
  const standalone = createLanguageDatabase({
    versions: [
      {
        generated: generatedMetadata,
        manual: manualSemanticSnapshot,
        runtime: STRUDEL_RUNTIME_FACTS,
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
