/**
 * Provenance-tagged Hydra facts for `.strudel` buffers.
 *
 * These facts are recorded manually from the pinned sources identified in
 * ADR-156, ADR-159 and ADR-187. They are deliberately separate from the generated
 * Strudel snapshot: no Hydra package is imported at runtime, no Hydra source
 * is vendored, and no fact is indexed as a Pattern method.
 */

export type HydraFactForm =
  | 'initializer'
  | 'teardown'
  | 'bridge'
  | 'global-generator'
  | 'output-source'
  | 'input-source'
  | 'chain-method';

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
const STRUDEL_HYDRA_SOURCE = '@strudel/hydra@1.3.0';

export const HYDRA_PROVENANCE = Object.freeze({
  strudelHydra: Object.freeze({
    packageName: '@strudel/hydra',
    version: '1.3.0',
    tarball: 'https://registry.npmjs.org/@strudel/hydra/-/hydra-1.3.0.tgz',
    integrity:
      'sha512-STKU05mvAppH+esVHCSrPp7/AMD4cdvrPNbccV98ROb8nziNAkGeoG2PUjok7zCGdH7sYIcTfOyxTK9S1Q2kbA==',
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

const HYDRA_SOURCE_SCOPE = `${HYDRA_SYNTH_SOURCE} src/hydra-synth.js:360; src/eval-sandbox.js:16`;

function outputSource(name: string): HydraFact {
  return {
    name,
    form: 'output-source',
    parameters: [],
    description: `Hydra output source. \`${name}\` is a target of \`.out()\`.`,
    source: HYDRA_SOURCE_SCOPE,
  };
}

function inputSource(name: string): HydraFact {
  return {
    name,
    form: 'input-source',
    parameters: [],
    description: `Hydra input source feeding external textures or streams into \`src(${name})\`.`,
    source: HYDRA_SOURCE_SCOPE,
  };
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
  // Global source generators: every `type: 'src'` entry in glsl-functions.js
  // is published as a bare global by GeneratorFactory._addMethod.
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
    name: 'gradient',
    form: 'global-generator',
    parameters: [{ name: 'speed', default: '0' }],
    description: 'Hydra source generator drawing a gradient from uv coordinates.',
    source: glslSource(200),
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
    name: 'prev',
    form: 'global-generator',
    parameters: [],
    description: 'Hydra source generator sampling the previous frame.',
    source: glslSource(1008),
  },
  outputSource('o0'),
  outputSource('o1'),
  outputSource('o2'),
  outputSource('o3'),
  inputSource('s0'),
  inputSource('s1'),
  inputSource('s2'),
  inputSource('s3'),
  // Chain methods: every non-`src` entry in glsl-functions.js, plus `out`.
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
    name: 'posterize',
    form: 'chain-method',
    parameters: [
      { name: 'bins', default: '3' },
      { name: 'gamma', default: '0.6' },
    ],
    description: 'Hydra chain method posterizing the source colours.',
    source: glslSource(333),
  },
  {
    name: 'shift',
    form: 'chain-method',
    parameters: [
      { name: 'r', default: '0.5' },
      { name: 'g', default: '0' },
      { name: 'b', default: '0' },
      { name: 'a', default: '0' },
    ],
    description: 'Hydra chain method shifting the RGBA channels of the source.',
    source: glslSource(356),
  },
  {
    name: 'repeat',
    form: 'chain-method',
    parameters: [
      { name: 'repeatX', default: '3' },
      { name: 'repeatY', default: '3' },
      { name: 'offsetX', default: '0' },
      { name: 'offsetY', default: '0' },
    ],
    description: 'Hydra chain method tiling the source repeatedly.',
    source: glslSource(389),
  },
  {
    name: 'modulateRepeat',
    form: 'chain-method',
    parameters: [
      { name: 'repeatX', default: '3' },
      { name: 'repeatY', default: '3' },
      { name: 'offsetX', default: '0.5' },
      { name: 'offsetY', default: '0.5' },
    ],
    description: 'Hydra chain method repeating the source modulated by another source.',
    source: glslSource(420),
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
    name: 'modulateRepeatX',
    form: 'chain-method',
    parameters: [
      { name: 'reps', default: '3' },
      { name: 'offset', default: '0.5' },
    ],
    description:
      'Hydra chain method repeating the source horizontally modulated by another source.',
    source: glslSource(472),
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
    name: 'modulateRepeatY',
    form: 'chain-method',
    parameters: [
      { name: 'reps', default: '3' },
      { name: 'offset', default: '0.5' },
    ],
    description: 'Hydra chain method repeating the source vertically modulated by another source.',
    source: glslSource(514),
  },
  {
    name: 'kaleid',
    form: 'chain-method',
    parameters: [{ name: 'nSides', default: '4' }],
    description: 'Hydra chain method applying a kaleidoscope transform to the source.',
    source: glslSource(535),
  },
  {
    name: 'modulateKaleid',
    form: 'chain-method',
    parameters: [{ name: 'nSides', default: '4' }],
    description: 'Hydra chain method applying a modulated kaleidoscope transform.',
    source: glslSource(555),
  },
  {
    name: 'scroll',
    form: 'chain-method',
    parameters: [
      { name: 'scrollX', default: '0.5' },
      { name: 'scrollY', default: '0.5' },
      { name: 'speedX', default: '0' },
      { name: 'speedY', default: '0' },
    ],
    description: 'Hydra chain method scrolling the source coordinates.',
    source: glslSource(574),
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
    name: 'modulateScrollX',
    form: 'chain-method',
    parameters: [
      { name: 'scrollX', default: '0.5' },
      { name: 'speed', default: '0' },
    ],
    description:
      'Hydra chain method scrolling the source horizontally modulated by another source.',
    source: glslSource(624),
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
    name: 'modulateScrollY',
    form: 'chain-method',
    parameters: [
      { name: 'scrollY', default: '0.5' },
      { name: 'speed', default: '0' },
    ],
    description: 'Hydra chain method scrolling the source vertically modulated by another source.',
    source: glslSource(662),
  },
  {
    name: 'add',
    form: 'chain-method',
    parameters: [{ name: 'amount', default: '1' }],
    description: 'Hydra chain method adding another source to the source.',
    source: glslSource(681),
  },
  {
    name: 'sub',
    form: 'chain-method',
    parameters: [{ name: 'amount', default: '1' }],
    description: 'Hydra chain method subtracting another source from the source.',
    source: glslSource(694),
  },
  {
    name: 'layer',
    form: 'chain-method',
    parameters: [],
    description: 'Hydra chain method layering another source with the source.',
    source: glslSource(707),
  },
  {
    name: 'blend',
    form: 'chain-method',
    parameters: [{ name: 'amount', default: '0.5' }],
    description: 'Hydra chain method blending another source with the source.',
    source: glslSource(716),
  },
  {
    name: 'mult',
    form: 'chain-method',
    parameters: [{ name: 'amount', default: '1' }],
    description: 'Hydra chain method multiplying the source by another source.',
    source: glslSource(729),
  },
  {
    name: 'diff',
    form: 'chain-method',
    parameters: [],
    description: 'Hydra chain method computing the absolute difference against another source.',
    source: glslSource(742),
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
    name: 'modulatePixelate',
    form: 'chain-method',
    parameters: [
      { name: 'multiple', default: '10' },
      { name: 'offset', default: '3' },
    ],
    description: 'Hydra chain method pixelating the source modulated by another source.',
    source: glslSource(786),
  },
  {
    name: 'modulateRotate',
    form: 'chain-method',
    parameters: [
      { name: 'multiple', default: '1' },
      { name: 'offset', default: '0' },
    ],
    description: 'Hydra chain method rotating the source modulated by another source.',
    source: glslSource(805),
  },
  {
    name: 'modulateHue',
    form: 'chain-method',
    parameters: [{ name: 'amount', default: '1' }],
    description: 'Hydra chain method shifting the source hue modulated by another source.',
    source: glslSource(827),
  },
  {
    name: 'invert',
    form: 'chain-method',
    parameters: [{ name: 'amount', default: '1' }],
    description: 'Hydra chain method inverting the source colours.',
    source: glslSource(840),
  },
  {
    name: 'contrast',
    form: 'chain-method',
    parameters: [{ name: 'amount', default: '1.6' }],
    description: 'Hydra chain method adjusting the contrast of the source.',
    source: glslSource(853),
  },
  {
    name: 'brightness',
    form: 'chain-method',
    parameters: [{ name: 'amount', default: '0.4' }],
    description: 'Hydra chain method adjusting the brightness of the source.',
    source: glslSource(867),
  },
  {
    name: 'mask',
    form: 'chain-method',
    parameters: [],
    description: 'Hydra chain method masking the source with another source.',
    source: glslSource(880),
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
    name: 'thresh',
    form: 'chain-method',
    parameters: [
      { name: 'threshold', default: '0.5' },
      { name: 'tolerance', default: '0.04' },
    ],
    description:
      'Hydra chain method applying a hard luminance threshold to the source, returning black or white.',
    source: glslSource(910),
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
    name: 'saturate',
    form: 'chain-method',
    parameters: [{ name: 'amount', default: '2' }],
    description: 'Hydra chain method adjusting the colour saturation of the source.',
    source: glslSource(960),
  },
  {
    name: 'hue',
    form: 'chain-method',
    parameters: [{ name: 'hue', default: '0.4' }],
    description: 'Hydra chain method shifting the hue of the source.',
    source: glslSource(975),
  },
  {
    name: 'colorama',
    form: 'chain-method',
    parameters: [{ name: 'amount', default: '0.005' }],
    description: 'Hydra chain method applying the colorama colour transform.',
    source: glslSource(991),
  },
  {
    name: 'sum',
    form: 'chain-method',
    parameters: [{ name: 'scale', default: '1' }],
    description: 'Hydra chain method summing the source with a scaled copy of itself.',
    source: glslSource(1017),
  },
  {
    name: 'r',
    form: 'chain-method',
    parameters: [
      { name: 'scale', default: '1' },
      { name: 'offset', default: '0' },
    ],
    description: 'Hydra chain method extracting or scaling the red channel of the source.',
    source: glslSource(1035),
  },
  {
    name: 'g',
    form: 'chain-method',
    parameters: [
      { name: 'scale', default: '1' },
      { name: 'offset', default: '0' },
    ],
    description: 'Hydra chain method extracting or scaling the green channel of the source.',
    source: glslSource(1053),
  },
  {
    name: 'b',
    form: 'chain-method',
    parameters: [
      { name: 'scale', default: '1' },
      { name: 'offset', default: '0' },
    ],
    description: 'Hydra chain method extracting or scaling the blue channel of the source.',
    source: glslSource(1071),
  },
  {
    name: 'a',
    form: 'chain-method',
    parameters: [
      { name: 'scale', default: '1' },
      { name: 'offset', default: '0' },
    ],
    description: 'Hydra chain method extracting or scaling the alpha channel of the source.',
    source: glslSource(1089),
  },
  {
    name: 'out',
    form: 'chain-method',
    parameters: [{ name: 'output', default: 'o0' }],
    description: 'Hydra chain method rendering the source to an output (`o0` by default).',
    source: `${HYDRA_SYNTH_SOURCE} src/glsl-source.js:21`,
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
  if (fact.form === 'output-source' || fact.form === 'input-source') {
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
    case 'input-source':
      return 'Hydra input source';
    case 'chain-method':
      return 'Hydra chain method';
  }
}
