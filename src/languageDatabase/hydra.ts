/**
 * Provenance-tagged Hydra facts for `.strudel` buffers.
 *
 * These facts are recorded manually from the pinned sources identified in
 * ADR-156 and ADR-159. They are deliberately separate from the generated
 * Strudel snapshot: no Hydra package is imported at runtime, no Hydra source
 * is vendored, and no fact is indexed as a Pattern method.
 */

export type HydraFactForm =
  'initializer' | 'teardown' | 'bridge' | 'global-generator' | 'output-source' | 'chain-method';

export interface HydraParameter {
  readonly name: string;
  /** Authoritative default from the pinned source, when one exists. */
  readonly default?: string;
}

export interface HydraFact {
  readonly name: string;
  readonly form: HydraFactForm;
  readonly parameters: readonly HydraParameter[];
  readonly description: string;
  /** Short, stable source identity shown in completion and hover. */
  readonly source: string;
}

export interface HydraPackageProvenance {
  readonly packageName: string;
  readonly version: string;
  readonly tarball: string;
  readonly integrity: string;
  readonly license: string;
  readonly repository: string;
  readonly bundledLicense?: string;
  readonly licenseDiscrepancy?: string;
}

const HYDRA_SYNTH_SOURCE = 'hydra-synth@1.4.0';
const STRUDEL_HYDRA_SOURCE = '@strudel/hydra@1.2.6';

export const HYDRA_PROVENANCE = Object.freeze({
  strudelHydra: Object.freeze({
    packageName: '@strudel/hydra',
    version: '1.2.6',
    tarball: 'https://registry.npmjs.org/@strudel/hydra/-/hydra-1.2.6.tgz',
    integrity:
      'sha512-8eBNHLffyj7G5b5L5bXP9ZjUzYll+SdRVZleIauOt5OOD4/0ezzqiEnqt4jQG/qlbQw9Jcwvzqvm0JWMEGVSuQ==',
    license: 'AGPL-3.0-or-later',
    repository: 'git+https://codeberg.org/uzu/strudel.git',
  }),
  hydraSynth: Object.freeze({
    packageName: 'hydra-synth',
    version: '1.4.0',
    tarball: 'https://registry.npmjs.org/hydra-synth/-/hydra-synth-1.4.0.tgz',
    integrity:
      'sha512-suKn8wjx5Kqvj5Ev0aTByNzpT+7PTX2Qu83h9mIp7CArFn14VVNxlm6hBS0T/O4GG2E9P9SHvhyN2Ue0f1jH5A==',
    license: 'AGPL',
    bundledLicense: 'AGPL-3.0',
    licenseDiscrepancy:
      'The package manifest declares the generic value "AGPL"; the bundled LICENSE file is the full GNU Affero General Public License version 3 text. Both values are recorded without normalisation.',
    repository: 'git+https://github.com/ojack/hydra-synth.git',
  }),
});

function glslSource(line: number): string {
  return `${HYDRA_SYNTH_SOURCE} src/glsl/glsl-functions.js:${line}`;
}

const RAW_FACTS: readonly HydraFact[] = [
  {
    name: 'initHydra',
    form: 'initializer',
    parameters: [{ name: 'options', default: '{}' }],
    description:
      'Initialises Hydra inside a Strudel buffer. Pinned option keys include detectAudio, feedStrudel, src, contextType, pixelRatio and pixelated. This fact does not claim that Hydra is running.',
    source: `${STRUDEL_HYDRA_SOURCE} hydra.mjs:7`,
  },
  {
    name: 'clearHydra',
    form: 'teardown',
    parameters: [],
    description:
      'Tears down the current Hydra instance and restores Strudel globals such as `shape`.',
    source: `${STRUDEL_HYDRA_SOURCE} hydra.mjs:38`,
  },
  {
    name: 'H',
    form: 'bridge',
    parameters: [{ name: 'pattern' }],
    description:
      'Bridge from a Strudel pattern into Hydra. `H(pattern)` accepts a Strudel-pattern argument; the language server does not evaluate it.',
    source: `${STRUDEL_HYDRA_SOURCE} hydra.mjs:49`,
  },
  {
    name: 'osc',
    form: 'global-generator',
    parameters: [
      { name: 'frequency', default: '60' },
      { name: 'sync', default: '0.1' },
      { name: 'offset', default: '0' },
    ],
    description: 'Hydra source generator producing oscillating colour bands.',
    source: glslSource(145),
  },
  {
    name: 'shape',
    form: 'global-generator',
    parameters: [
      { name: 'sides', default: '3' },
      { name: 'radius', default: '0.3' },
      { name: 'smoothing', default: '0.01' },
    ],
    description: 'Hydra source generator producing a regular polygon.',
    source: glslSource(172),
  },
  {
    name: 'src',
    form: 'global-generator',
    parameters: [{ name: 'tex' }],
    description: 'Hydra source generator sampling a texture or output source.',
    source: glslSource(213),
  },
  {
    name: 'solid',
    form: 'global-generator',
    parameters: [
      { name: 'r', default: '0' },
      { name: 'g', default: '0' },
      { name: 'b', default: '0' },
      { name: 'a', default: '1' },
    ],
    description: 'Hydra source generator producing a solid colour.',
    source: glslSource(227),
  },
  {
    name: 'noise',
    form: 'global-generator',
    parameters: [
      { name: 'scale', default: '10' },
      { name: 'offset', default: '0.1' },
    ],
    description: 'Hydra source generator producing noise.',
    source: glslSource(79),
  },
  {
    name: 'voronoi',
    form: 'global-generator',
    parameters: [
      { name: 'scale', default: '5' },
      { name: 'speed', default: '0.3' },
      { name: 'blending', default: '0.3' },
    ],
    description: 'Hydra source generator producing a Voronoi pattern.',
    source: glslSource(97),
  },
  {
    name: 'o0',
    form: 'output-source',
    parameters: [],
    description: 'Hydra output source. `o0` is the default target of `.out()`.',
    source: `${HYDRA_SYNTH_SOURCE} src/hydra-synth.js:360; src/eval-sandbox.js:16`,
  },
  {
    name: 'o1',
    form: 'output-source',
    parameters: [],
    description: 'Hydra output source.',
    source: `${HYDRA_SYNTH_SOURCE} src/hydra-synth.js:360; src/eval-sandbox.js:16`,
  },
  {
    name: 'o2',
    form: 'output-source',
    parameters: [],
    description: 'Hydra output source.',
    source: `${HYDRA_SYNTH_SOURCE} src/hydra-synth.js:360; src/eval-sandbox.js:16`,
  },
  {
    name: 'o3',
    form: 'output-source',
    parameters: [],
    description: 'Hydra output source.',
    source: `${HYDRA_SYNTH_SOURCE} src/hydra-synth.js:360; src/eval-sandbox.js:16`,
  },
  {
    name: 'color',
    form: 'chain-method',
    parameters: [
      { name: 'r', default: '1' },
      { name: 'g', default: '1' },
      { name: 'b', default: '1' },
      { name: 'a', default: '1' },
    ],
    description: 'Hydra chain method setting the RGBA colour of the source.',
    source: glslSource(928),
  },
  {
    name: 'modulate',
    form: 'chain-method',
    parameters: [{ name: 'amount', default: '0.1' }],
    description: 'Hydra chain method modulating the source with another source.',
    source: glslSource(751),
  },
  {
    name: 'modulateScale',
    form: 'chain-method',
    parameters: [
      { name: 'multiple', default: '1' },
      { name: 'offset', default: '1' },
    ],
    description: 'Hydra chain method scaling the modulation of the source.',
    source: glslSource(765),
  },
  {
    name: 'diff',
    form: 'chain-method',
    parameters: [],
    description: 'Hydra chain method computing the absolute difference against another source.',
    source: glslSource(742),
  },
  {
    name: 'out',
    form: 'chain-method',
    parameters: [{ name: 'output', default: 'o0' }],
    description: 'Hydra chain method rendering the source to an output (`o0` by default).',
    source: `${HYDRA_SYNTH_SOURCE} src/glsl-source.js:21`,
  },
  {
    name: 'rotate',
    form: 'chain-method',
    parameters: [
      { name: 'angle', default: '10' },
      { name: 'speed', default: '0' },
    ],
    description: 'Hydra chain method rotating the source coordinates.',
    source: glslSource(255),
  },
  {
    name: 'pixelate',
    form: 'chain-method',
    parameters: [
      { name: 'pixelX', default: '20' },
      { name: 'pixelY', default: '20' },
    ],
    description: 'Hydra chain method pixelating the source.',
    source: glslSource(314),
  },
  {
    name: 'kaleid',
    form: 'chain-method',
    parameters: [{ name: 'nSides', default: '4' }],
    description: 'Hydra chain method applying a kaleidoscope transform to the source.',
    source: glslSource(535),
  },
  {
    name: 'scrollX',
    form: 'chain-method',
    parameters: [
      { name: 'scrollX', default: '0.5' },
      { name: 'speed', default: '0' },
    ],
    description: 'Hydra chain method scrolling the source horizontally.',
    source: glslSource(605),
  },
  {
    name: 'scrollY',
    form: 'chain-method',
    parameters: [
      { name: 'scrollY', default: '0.5' },
      { name: 'speed', default: '0' },
    ],
    description: 'Hydra chain method scrolling the source vertically.',
    source: glslSource(643),
  },
  {
    name: 'luma',
    form: 'chain-method',
    parameters: [
      { name: 'threshold', default: '0.5' },
      { name: 'tolerance', default: '0.1' },
    ],
    description: 'Hydra chain method applying a luminance threshold to the source.',
    source: glslSource(891),
  },
  {
    name: 'repeatX',
    form: 'chain-method',
    parameters: [
      { name: 'reps', default: '3' },
      { name: 'offset', default: '0' },
    ],
    description: 'Hydra chain method repeating the source horizontally.',
    source: glslSource(451),
  },
  {
    name: 'repeatY',
    form: 'chain-method',
    parameters: [
      { name: 'reps', default: '3' },
      { name: 'offset', default: '0' },
    ],
    description: 'Hydra chain method repeating the source vertically.',
    source: glslSource(493),
  },
  {
    name: 'scale',
    form: 'chain-method',
    parameters: [
      { name: 'amount', default: '1.5' },
      { name: 'xMult', default: '1' },
      { name: 'yMult', default: '1' },
      { name: 'offsetX', default: '0.5' },
      { name: 'offsetY', default: '0.5' },
    ],
    description: 'Hydra chain method scaling the source coordinates.',
    source: glslSource(277),
  },
  {
    name: 'colorama',
    form: 'chain-method',
    parameters: [{ name: 'amount', default: '0.005' }],
    description: 'Hydra chain method applying the colorama colour transform.',
    source: glslSource(991),
  },
];

const FACTS: readonly HydraFact[] = RAW_FACTS.map((fact) => Object.freeze(fact));

/** All Hydra facts; bare-form facts are served for bare identifiers. */
export const HYDRA_GLOBAL_FACTS: readonly HydraFact[] = Object.freeze(
  FACTS.filter((fact) => fact.form !== 'chain-method'),
);
/** Chain methods are served only for member references with no Strudel method. */
export const HYDRA_CHAIN_FACTS: readonly HydraFact[] = Object.freeze(
  FACTS.filter((fact) => fact.form === 'chain-method'),
);

const globalFacts = new Map(HYDRA_GLOBAL_FACTS.map((fact) => [fact.name, fact]));
const chainFacts = new Map(HYDRA_CHAIN_FACTS.map((fact) => [fact.name, fact]));

export function findHydraGlobalFact(name: string): HydraFact | undefined {
  return globalFacts.get(name);
}

export function findHydraChainFact(name: string): HydraFact | undefined {
  return chainFacts.get(name);
}

export function hydraSignatureLabel(fact: HydraFact): string {
  if (fact.form === 'output-source') {
    return fact.name;
  }
  return `${fact.name}(${fact.parameters.map((parameter) => parameter.name).join(', ')})`;
}

export function hydraProvenanceNote(fact: HydraFact): string {
  return `_Hydra source: \`${fact.source}\`_`;
}

export function hydraFormLabel(form: HydraFactForm): string {
  switch (form) {
    case 'initializer':
      return 'Hydra initializer';
    case 'teardown':
      return 'Hydra teardown helper';
    case 'bridge':
      return 'Hydra bridge';
    case 'global-generator':
      return 'Hydra global generator';
    case 'output-source':
      return 'Hydra output source';
    case 'chain-method':
      return 'Hydra chain method';
  }
}
