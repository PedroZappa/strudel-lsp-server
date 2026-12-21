/**
 * Offline facts for Strudel names that exist only in runtime bundles.
 *
 * These facts are recorded manually from the pinned sources identified in
 * ADR-161. They are metadata: no Strudel package is imported or executed at
 * runtime, no source is vendored and no declaration or navigation target is
 * created. The generated Strudel snapshot stays pinned to core 1.2.6 and
 * reference 1.2.2; the 1.4.0 bundles are the authority for the names below.
 */

import type { RuntimeSymbolMetadata } from './types.js';

const REPL_SOURCE = '@strudel/repl@1.4.0';
const WEB_SOURCE = '@strudel/web@1.4.0';

export const STRUDEL_RUNTIME_PROVENANCE = Object.freeze({
  repl: Object.freeze({
    packageName: '@strudel/repl',
    version: '1.4.0',
    tarball: 'https://registry.npmjs.org/@strudel/repl/-/repl-1.4.0.tgz',
    integrity:
      'sha512-7JlJHEf9wnFE/fJg10gAlvhsSrMkqaXz349EKx25Nz6Np8LjSBrUlmrj1FWpiFohgZErdQ81YDHRW+wNrHk2Mg==',
    license: 'AGPL-3.0-or-later',
    repository: 'git+https://codeberg.org/uzu/strudel.git',
  }),
  web: Object.freeze({
    packageName: '@strudel/web',
    version: '1.4.0',
    tarball: 'https://registry.npmjs.org/@strudel/web/-/web-1.4.0.tgz',
    integrity:
      'sha512-M4beBfJibOzBs8boXICAJ5JUH91M6GT08tweCRVCi528c48oyYnUVTEBz4f/3wsKnBKaUA30OHBWnk5KXSK/0A==',
    license: 'AGPL-3.0-or-later',
    repository: 'git+https://codeberg.org/uzu/strudel.git',
  }),
});

function note(source: string): string {
  return `_Strudel runtime source: \`${source}\`_`;
}

function signature(
  label: string,
  labels: readonly string[],
  source: string,
): RuntimeSymbolMetadata['signatures'] {
  return [
    {
      label,
      parameters: labels.map((parameter) => ({ label: parameter })),
      source: 'catalog',
      provenance: [source],
    },
  ];
}

export const STRUDEL_RUNTIME_FACTS: readonly RuntimeSymbolMetadata[] = Object.freeze([
  {
    name: 'setCps',
    kind: 'global',
    returnType: 'Unknown',
    description: [
      'Sets the global tempo of a Strudel REPL session. Injected into the evaluation scope at runtime; this fact does not claim that the REPL is running.',
      note(`${REPL_SOURCE} dist/index.js evalScope`),
    ].join('\n\n'),
    signatures: signature(
      'setCps(cps: number | Pattern)',
      ['cps: number | Pattern'],
      `${REPL_SOURCE} dist/index.js evalScope`,
    ),
  },
  {
    name: 'rand',
    kind: 'constant',
    returnType: 'Pattern',
    description: [
      'Continuous random signal pattern. Official Strudel examples chain it as `rand.range(.7,1)`. Its reference record has no return annotation, so this fact supplies the Pattern signal type.',
      note('@strudel/reference@1.2.2 examples: rand.range(.7,1).fast(4)'),
    ].join('\n\n'),
  },
  {
    name: 's_polymeter',
    kind: 'global',
    returnType: 'Pattern',
    description: [
      'Polyrhythmic layering helper exported by the Strudel REPL bundle. The bundle aliases the `polymeter` Pattern method to this name.',
      note(`${WEB_SOURCE} dist/index.mjs:2826`),
    ].join('\n\n'),
    signatures: signature(
      's_polymeter(...patterns: Pattern[])',
      ['...patterns: Pattern[]'],
      `${WEB_SOURCE} dist/index.mjs:2826`,
    ),
  },
  {
    name: 's_polymeter',
    kind: 'method',
    returnType: 'Pattern',
    description: [
      'Pattern-method alias of `polymeter` installed by the Strudel REPL bundle.',
      note(`${WEB_SOURCE} dist/index.mjs:2826`),
    ].join('\n\n'),
    signatures: signature(
      's_polymeter(...patterns: Pattern[])',
      ['...patterns: Pattern[]'],
      `${WEB_SOURCE} dist/index.mjs:2826`,
    ),
  },
  {
    name: 'scale',
    kind: 'method',
    returnType: 'Pattern',
    description: [
      'Scales pattern values using a scale name. The 1.4.0 REPL bundle registers this global as a Pattern method; the generated core metadata does not.',
      note(`${REPL_SOURCE} dist/index.js register("scale")`),
    ].join('\n\n'),
    signatures: signature(
      'scale(scale: string)',
      ['scale: string'],
      `@strudel/reference@1.2.2 tonal.mjs JSDoc; ${REPL_SOURCE} dist/index.js register("scale")`,
    ),
  },
  {
    name: 'add',
    kind: 'method',
    returnType: 'Pattern',
    receiverKinds: ['String'],
    description: [
      'Mini-notation string operation that transposes the parsed pattern. Official examples use it directly on a mini-notation string, for example `n("0 2 4".add("<0 3 4 0>"))`. It is not a JavaScript String method.',
      note('@strudel/reference@1.2.2 pattern.mjs JSDoc examples'),
    ].join('\n\n'),
    signatures: signature(
      'add(value: number | Pattern)',
      ['value: number | Pattern'],
      '@strudel/reference@1.2.2 pattern.mjs JSDoc example n("0 2 4".add("<0 3 4 0>"))',
    ),
  },
  {
    name: '_pianoroll',
    kind: 'method',
    returnType: 'Pattern',
    receiverKinds: ['Pattern', 'Unknown'],
    description: [
      'Registers the pattern as a piano-roll visualization widget in the Strudel REPL.',
      note(`${REPL_SOURCE} dist/index.js registerWidget`),
    ].join('\n\n'),
    signatures: signature(
      '_pianoroll(id?, options?)',
      ['id?', 'options?'],
      `${REPL_SOURCE} dist/index.js registerWidget`,
    ),
  },
  {
    name: '_punchcard',
    kind: 'method',
    returnType: 'Pattern',
    receiverKinds: ['Pattern', 'Unknown'],
    description: [
      'Registers the pattern as a punchcard visualization widget in the Strudel REPL.',
      note(`${REPL_SOURCE} dist/index.js registerWidget`),
    ].join('\n\n'),
    signatures: signature(
      '_punchcard(id?, options?)',
      ['id?', 'options?'],
      `${REPL_SOURCE} dist/index.js registerWidget`,
    ),
  },
  {
    name: '_scope',
    kind: 'method',
    returnType: 'Pattern',
    receiverKinds: ['Pattern', 'Unknown'],
    description: [
      'Registers the pattern as an oscilloscope visualization widget in the Strudel REPL.',
      note(`${REPL_SOURCE} dist/index.js registerWidget`),
    ].join('\n\n'),
    signatures: signature(
      '_scope(id?, options?)',
      ['id?', 'options?'],
      `${REPL_SOURCE} dist/index.js registerWidget`,
    ),
  },
  {
    name: '_pitchwheel',
    kind: 'method',
    returnType: 'Pattern',
    receiverKinds: ['Pattern', 'Unknown'],
    description: [
      'Registers the pattern as a pitch-wheel visualization widget in the Strudel REPL.',
      note(`${REPL_SOURCE} dist/index.js registerWidget`),
    ].join('\n\n'),
    signatures: signature(
      '_pitchwheel(options?)',
      ['options?'],
      `${REPL_SOURCE} dist/index.js registerWidget`,
    ),
  },
  {
    name: '_print',
    kind: 'method',
    returnType: 'Pattern',
    receiverKinds: ['Pattern', 'Unknown'],
    description: [
      'Registers the pattern as an inline print widget in the Strudel REPL. This name is new in the pinned 1.4.0 REPL bundle.',
      note(`${REPL_SOURCE} dist/index.js registerWidget`),
    ].join('\n\n'),
    signatures: signature(
      '_print(id?, options?)',
      ['id?', 'options?'],
      `${REPL_SOURCE} dist/index.js registerWidget`,
    ),
  },
]);
