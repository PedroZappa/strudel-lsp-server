import type { RuntimeSymbolMetadata } from './types.js';

/**
 * Curated Strudel facts for names that the web REPL exposes but the pinned
 * `@strudel/reference@1.2.2` JSDoc snapshot does not record.
 *
 * Two provenance families are kept together here, always with an explicit
 * source identity in each description:
 * - pinned npm source facts from the exact versions in `package-lock.json`,
 *   which are already available in the published 1.3.0/1.4.0 Strudel family;
 * - four upstream-main-only stepwise methods pinned to commit
 *   `23e2663873b34a554453d562d0e5c685e52e040f`, which the web REPL deploys.
 *
 * These are offline metadata, not a runtime import or a new dependency (ADR-187).
 */

export const STRUDEL_UPSTREAM_PROVENANCE = Object.freeze({
  upstreamCommit: '23e2663873b34a554453d562d0e5c685e52e040f',
  upstreamCommitDate: '2026-12-24T10:53:08+01:00',
  webReplDocsUrl: 'https://strudel.cc/',
  pinnedSources: Object.freeze({
    pattern: '@strudel/pattern@1.3.0',
    core: '@strudel/core@1.3.0',
    edo: '@strudel/edo@0.2.0',
    xen: '@strudel/xen@1.3.0',
    repl: '@strudel/repl@1.4.0',
  }),
});

const PINNED = STRUDEL_UPSTREAM_PROVENANCE.pinnedSources;
const COMMIT = STRUDEL_UPSTREAM_PROVENANCE.upstreamCommit.slice(0, 12);

const FACTS: readonly RuntimeSymbolMetadata[] = [
  // Generators and signals exported from @strudel/pattern@1.3.0.
  {
    name: 'signal',
    kind: 'global',
    returnType: 'Pattern',
    description:
      'Creates a continuous signal, an unstructured pattern of a single value changing over time. ' +
      `_Source: \`${PINNED.pattern} signal.mjs:45\``,
    signatures: [
      {
        label: 'signal(func: Function)',
        parameters: [{ label: 'func: Function' }],
        source: 'catalog',
        provenance: [`${PINNED.pattern} signal.mjs:45`],
      },
    ],
  },
  {
    name: 'steady',
    kind: 'global',
    returnType: 'Pattern',
    description:
      'A signal consisting of a constant value, without discrete cycle structure. ' +
      `_Source: \`${PINNED.pattern} signal.mjs:23\``,
    signatures: [
      {
        label: 'steady(value: any)',
        parameters: [{ label: 'value: any' }],
        source: 'catalog',
        provenance: [`${PINNED.pattern} signal.mjs:23`],
      },
    ],
  },
  {
    name: 'base',
    kind: 'global',
    returnType: 'Pattern',
    description:
      'Creates a pattern of numbers in base b from a number or pattern of numbers, limited to d digits from the right. ' +
      `_Source: \`${PINNED.pattern} pattern.mjs:4210\``,
    signatures: [
      {
        label: 'base(n: number | Pattern, b?: number | Pattern, d?: number | Pattern)',
        parameters: [
          { label: 'n: number | Pattern' },
          { label: 'b?: number | Pattern', optional: true },
          { label: 'd?: number | Pattern', optional: true },
        ],
        source: 'catalog',
        provenance: [`${PINNED.pattern} pattern.mjs:4210`],
      },
    ],
  },
  {
    name: 'chooseIn',
    kind: 'global',
    returnType: 'Pattern',
    description:
      'Like choose, but the structure comes from the chosen values rather than the pattern used to choose with. ' +
      `_Source: \`${PINNED.pattern} signal.mjs:645\``,
    signatures: [
      {
        label: 'chooseIn(...xs: any[])',
        parameters: [{ label: '...xs: any[]', rest: true }],
        source: 'catalog',
        provenance: [`${PINNED.pattern} signal.mjs:645`],
      },
    ],
  },
  {
    name: 'setDefaultJoin',
    kind: 'global',
    returnType: 'Unknown',
    description:
      "Sets the default alignment used when joining patterns (for example 'mix', 'in', 'out' or 'squeeze'). " +
      `_Source: \`${PINNED.pattern} pattern.mjs:1553\``,
    signatures: [
      {
        label: 'setDefaultJoin(alignment: string)',
        parameters: [{ label: 'alignment: string' }],
        source: 'catalog',
        provenance: [`${PINNED.pattern} pattern.mjs:1553`],
      },
    ],
  },
  {
    name: 'isquare',
    kind: 'constant',
    returnType: 'Pattern',
    description: `A square signal between 1 and 0 (like square, but flipped). _Source: \`${PINNED.pattern} signal.mjs:159\``,
  },
  {
    name: 'isquare2',
    kind: 'constant',
    returnType: 'Pattern',
    description: `A square signal between 1 and -1 (like isquare, but bipolar). _Source: \`${PINNED.pattern} signal.mjs:167\``,
  },
  {
    name: 'nothing',
    kind: 'constant',
    returnType: 'Pattern',
    description: `Like silence, but with a steps (relative duration) of 0. _Source: \`${PINNED.pattern} pattern.mjs:1608\``,
  },
  {
    name: 'secondsPer',
    kind: 'constant',
    returnType: 'Pattern',
    description: `A signal giving the number of seconds per cycle. _Source: \`${PINNED.pattern} signal.mjs:1160\``,
  },
  {
    name: 'sper',
    kind: 'constant',
    returnType: 'Pattern',
    description: `Alias of \`secondsPer\`, a signal giving the number of seconds per cycle. _Source: \`${PINNED.pattern} signal.mjs:1164\``,
  },
  {
    name: 'open',
    kind: 'constant',
    returnType: 'Pattern',
    description: `A ramp signal rising from 0 to 1 over each cycle. _Source: \`${PINNED.pattern} signal.mjs:1211\``,
  },
  {
    name: 'close',
    kind: 'constant',
    returnType: 'Pattern',
    description: `A ramp signal falling from 1 to 0 over each cycle. _Source: \`${PINNED.pattern} signal.mjs:1223\``,
  },
  // Scale helpers from @strudel/xen@1.3.0 and @strudel/edo@0.2.0, both loaded by prebake.
  {
    name: 'edo',
    kind: 'global',
    returnType: 'Array',
    description:
      "Returns a list of frequency ratios for the given EDO scale name (for example '31edo'). " +
      `_Source: \`${PINNED.xen} xen.mjs:16\``,
    signatures: [
      {
        label: 'edo(name: string)',
        parameters: [{ label: 'name: string' }],
        source: 'catalog',
        provenance: [`${PINNED.xen} xen.mjs:16`],
      },
    ],
  },
  {
    name: 'edoScale',
    kind: 'global',
    returnType: 'Pattern',
    description:
      'Turns numbers into notes in the given EDO scale (zero indexed), for example "C:LLsLLLs:2:1". ' +
      `_Source: \`${PINNED.edo} edo.mjs:53\``,
    signatures: [
      {
        label: 'edoScale(scaleDefinition: string)',
        parameters: [{ label: 'scaleDefinition: string' }],
        source: 'catalog',
        provenance: [`${PINNED.edo} edo.mjs:53`],
      },
    ],
  },
  {
    name: 'edoScale',
    kind: 'method',
    returnType: 'Pattern',
    description:
      'Pattern method form of edoScale, turning numbers into notes in the given EDO scale. ' +
      `_Source: \`${PINNED.edo} edo.mjs:53\``,
    signatures: [
      {
        label: 'edoScale(scaleDefinition: string)',
        parameters: [{ label: 'scaleDefinition: string' }],
        source: 'catalog',
        provenance: [`${PINNED.edo} edo.mjs:53`],
      },
    ],
  },
  // REPL-injected globals from @strudel/core@1.3.0 and the piano method from prebake.
  {
    name: 'all',
    kind: 'global',
    returnType: 'Pattern',
    description:
      'Applies a function to all running patterns grouped together into a single stack. ' +
      `_Source: \`${PINNED.core} repl.mjs:185\``,
    signatures: [
      {
        label: 'all(transform: Function)',
        parameters: [{ label: 'transform: Function' }],
        source: 'catalog',
        provenance: [`${PINNED.core} repl.mjs:185`],
      },
    ],
  },
  {
    name: 'setCpm',
    kind: 'global',
    returnType: 'Unknown',
    description: `Sets the tempo in cycles per minute. Alias: \`setcpm\`. _Source: \`${PINNED.core} repl.mjs:156\``,
    signatures: [
      {
        label: 'setCpm(cpm: number | Pattern)',
        parameters: [{ label: 'cpm: number | Pattern' }],
        source: 'catalog',
        provenance: [`${PINNED.core} repl.mjs:156`],
      },
    ],
  },
  {
    name: 'setcpm',
    kind: 'global',
    returnType: 'Unknown',
    description: `Alias of \`setCpm\`, setting the tempo in cycles per minute. _Source: \`${PINNED.core} repl.mjs:256\``,
    signatures: [
      {
        label: 'setcpm(cpm: number | Pattern)',
        parameters: [{ label: 'cpm: number | Pattern' }],
        source: 'catalog',
        provenance: [`${PINNED.core} repl.mjs:256`],
      },
    ],
  },
  {
    name: 'setcps',
    kind: 'global',
    returnType: 'Unknown',
    description: `Alias of \`setCps\`, setting the tempo in cycles per second. _Source: \`${PINNED.core} repl.mjs:254\``,
    signatures: [
      {
        label: 'setcps(cps: number | Pattern)',
        parameters: [{ label: 'cps: number | Pattern' }],
        source: 'catalog',
        provenance: [`${PINNED.core} repl.mjs:254`],
      },
    ],
  },
  {
    name: 'backgroundImage',
    kind: 'global',
    returnType: 'Unknown',
    description:
      'Sets a background image in the code editor; can be removed with `cleanupUi`. ' +
      `_Source: \`${PINNED.core} ui.mjs:7\``,
    signatures: [
      {
        label: 'backgroundImage(src: string, animateOptions?: object)',
        parameters: [
          { label: 'src: string' },
          { label: 'animateOptions?: object', optional: true },
        ],
        source: 'catalog',
        provenance: [`${PINNED.core} ui.mjs:7`],
      },
    ],
  },
  {
    name: 'cleanupUi',
    kind: 'global',
    returnType: 'Unknown',
    description: `Clears UI customisations such as a background image. _Source: \`${PINNED.core} ui.mjs:27\``,
    signatures: [
      {
        label: 'cleanupUi()',
        parameters: [],
        source: 'catalog',
        provenance: [`${PINNED.core} ui.mjs:27`],
      },
    ],
  },
  {
    name: 'piano',
    kind: 'method',
    returnType: 'Pattern',
    description:
      'A reconfigured piano sound registered by the REPL prebake. ' +
      `_Source: \`${PINNED.repl} prebake.mjs:55\``,
    signatures: [
      {
        label: 'piano()',
        parameters: [],
        source: 'catalog',
        provenance: [`${PINNED.repl} prebake.mjs:55`],
      },
    ],
  },
  // REPL shortcut pattern methods from @strudel/core@1.3.0.
  {
    name: 'p',
    kind: 'method',
    returnType: 'Pattern',
    description:
      'Registers the receiving pattern under an id for replay; ids ending in _ or starting with _ mute it. ' +
      `_Source: \`${PINNED.core} repl.mjs:210\``,
    signatures: [
      {
        label: 'p(id: string | number)',
        parameters: [{ label: 'id: string | number' }],
        source: 'catalog',
        provenance: [`${PINNED.core} repl.mjs:210`],
      },
    ],
  },
  {
    name: 'q',
    kind: 'method',
    returnType: 'Pattern',
    description: `Quietly registers the receiving pattern as a muted alias. _Source: \`${PINNED.core} repl.mjs:223\``,
    signatures: [
      {
        label: 'q(id: string | number)',
        parameters: [{ label: 'id: string | number' }],
        source: 'catalog',
        provenance: [`${PINNED.core} repl.mjs:223`],
      },
    ],
  },
  // Upstream-main stepwise methods, pinned to the web REPL commit (ADR-187).
  {
    name: 'fairShare',
    kind: 'method',
    returnType: 'Pattern',
    description:
      'Returns a non-repeating pattern based on the steps of the original, using the Prouhet-Thue-Morse sequence. ' +
      `_Web REPL source: \`${COMMIT} packages/pattern/stepwise.mjs:568\``,
    signatures: [
      {
        label: 'fairShare()',
        parameters: [],
        source: 'catalog',
        provenance: [`${COMMIT} packages/pattern/stepwise.mjs:568`],
      },
    ],
  },
  {
    name: 'fairShare',
    kind: 'global',
    returnType: 'Pattern',
    description:
      'Global form of the `fairShare` stepwise Pattern method. ' +
      `_Web REPL source: \`${COMMIT} packages/pattern/stepwise.mjs:568\``,
    signatures: [
      {
        label: 'fairShare(pat: Pattern)',
        parameters: [{ label: 'pat: Pattern' }],
        source: 'catalog',
        provenance: [`${COMMIT} packages/pattern/stepwise.mjs:568`],
      },
    ],
  },
  {
    name: 'stepearly',
    kind: 'method',
    returnType: 'Pattern',
    description:
      'Experimental: like early, but nudges a pattern earlier by a given number of steps rather than cycles. ' +
      `_Web REPL source: \`${COMMIT} packages/pattern/stepwise.mjs:449\``,
    signatures: [
      {
        label: 'stepearly(steps: number | Pattern)',
        parameters: [{ label: 'steps: number | Pattern' }],
        source: 'catalog',
        provenance: [`${COMMIT} packages/pattern/stepwise.mjs:449`],
      },
    ],
  },
  {
    name: 'stepearly',
    kind: 'global',
    returnType: 'Pattern',
    description:
      'Global form of the `stepearly` stepwise Pattern method. ' +
      `_Web REPL source: \`${COMMIT} packages/pattern/stepwise.mjs:449\``,
    signatures: [
      {
        label: 'stepearly(steps: number | Pattern, pat: Pattern)',
        parameters: [{ label: 'steps: number | Pattern' }, { label: 'pat: Pattern' }],
        source: 'catalog',
        provenance: [`${COMMIT} packages/pattern/stepwise.mjs:449`],
      },
    ],
  },
  {
    name: 'steplate',
    kind: 'method',
    returnType: 'Pattern',
    description:
      'Experimental: like late, but nudges a pattern later by a given number of steps rather than cycles. ' +
      `_Web REPL source: \`${COMMIT} packages/pattern/stepwise.mjs:467\``,
    signatures: [
      {
        label: 'steplate(steps: number | Pattern)',
        parameters: [{ label: 'steps: number | Pattern' }],
        source: 'catalog',
        provenance: [`${COMMIT} packages/pattern/stepwise.mjs:467`],
      },
    ],
  },
  {
    name: 'steplate',
    kind: 'global',
    returnType: 'Pattern',
    description:
      'Global form of the `steplate` stepwise Pattern method. ' +
      `_Web REPL source: \`${COMMIT} packages/pattern/stepwise.mjs:467\``,
    signatures: [
      {
        label: 'steplate(steps: number | Pattern, pat: Pattern)',
        parameters: [{ label: 'steps: number | Pattern' }, { label: 'pat: Pattern' }],
        source: 'catalog',
        provenance: [`${COMMIT} packages/pattern/stepwise.mjs:467`],
      },
    ],
  },
  {
    name: 'withStep',
    kind: 'method',
    returnType: 'Pattern',
    description:
      'Experimental: rearranges the steps of a pattern according to a callback taking a target step number and optional step count. ' +
      `_Web REPL source: \`${COMMIT} packages/pattern/stepwise.mjs:134\``,
    signatures: [
      {
        label: 'withStep(f: Function)',
        parameters: [{ label: 'f: Function' }],
        source: 'catalog',
        provenance: [`${COMMIT} packages/pattern/stepwise.mjs:134`],
      },
    ],
  },
  {
    name: 'withStep',
    kind: 'global',
    returnType: 'Pattern',
    description:
      'Global form of the `withStep` stepwise Pattern method. ' +
      `_Web REPL source: \`${COMMIT} packages/pattern/stepwise.mjs:134\``,
    signatures: [
      {
        label: 'withStep(f: Function, pat: Pattern)',
        parameters: [{ label: 'f: Function' }, { label: 'pat: Pattern' }],
        source: 'catalog',
        provenance: [`${COMMIT} packages/pattern/stepwise.mjs:134`],
      },
    ],
  },
  // Web REPL dynamically loads @strudel/dough (website/src/repl/util.mjs:102).
  {
    name: 'dough',
    kind: 'global',
    returnType: 'Pattern',
    description:
      'Uses dough as the audio engine. ' +
      `_Web REPL source: \`${COMMIT} packages/dough/dough.mjs:66\``,
    signatures: [
      {
        label: 'dough(pat: Pattern)',
        parameters: [{ label: 'pat: Pattern' }],
        source: 'catalog',
        provenance: [`${COMMIT} packages/dough/dough.mjs:66`],
      },
    ],
  },
  {
    name: 'dough',
    kind: 'method',
    returnType: 'Pattern',
    description:
      'Pattern method switching the audio engine to dough. ' +
      `_Web REPL source: \`${COMMIT} packages/dough/dough.mjs:66\``,
    signatures: [
      {
        label: 'dough()',
        parameters: [],
        source: 'catalog',
        provenance: [`${COMMIT} packages/dough/dough.mjs:66`],
      },
    ],
  },
  {
    name: 'initDough',
    kind: 'global',
    returnType: 'Unknown',
    description:
      'Initialises dough ahead of time and returns a promise that resolves when it is ready. ' +
      `_Web REPL source: \`${COMMIT} packages/dough/dough.mjs:32\``,
    signatures: [
      {
        label: 'initDough()',
        parameters: [],
        source: 'catalog',
        provenance: [`${COMMIT} packages/dough/dough.mjs:32`],
      },
    ],
  },
  // Dough control methods from the same web REPL package (packages/dough/lib.mjs).
  ...(['group', 'voices', 'glide'] as const).map((name): RuntimeSymbolMetadata => ({
    name,
    kind: 'method',
    returnType: 'Pattern',
    description:
      'Dough audio-engine control registered by @strudel/dough. ' +
      `_Web REPL source: \`${COMMIT} packages/dough/lib.mjs:${name === 'group' ? 3 : name === 'voices' ? 4 : 5}\``,
  })),
  ...(['groupmod', 'gmod'] as const).flatMap((name): readonly RuntimeSymbolMetadata[] => [
    {
      name,
      kind: 'method',
      returnType: 'Pattern',
      description:
        'Dough control modulation method registered by @strudel/dough. ' +
        `_Web REPL source: \`${COMMIT} packages/dough/lib.mjs:${name === 'groupmod' ? 7 : 14}\``,
    },
    {
      name,
      kind: 'global',
      returnType: 'Pattern',
      description:
        `Global form of the \`${name}\` dough control method. ` +
        `_Web REPL source: \`${COMMIT} packages/dough/lib.mjs:${name === 'groupmod' ? 7 : 14}\``,
    },
  ]),
];

const REPL_SHORTCUT_FACTS: readonly RuntimeSymbolMetadata[] = [1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap(
  (index) =>
    [
      {
        name: `p${index}`,
        kind: 'method',
        returnType: 'Pattern',
        description:
          `Registers or replays the pattern assigned to slot ${index}. ` +
          `_Source: \`${PINNED.core} repl.mjs:234\``,
      },
      {
        name: `d${index}`,
        kind: 'method',
        returnType: 'Pattern',
        description: `Getter shortcut for \`p${index}\`. _Source: \`${PINNED.core} repl.mjs:228\``,
      },
      {
        name: `q${index}`,
        kind: 'method',
        returnType: 'Pattern',
        description: `Muted shortcut for pattern slot ${index}. _Source: \`${PINNED.core} repl.mjs:240\``,
      },
    ] satisfies readonly RuntimeSymbolMetadata[],
);

export const STRUDEL_UPSTREAM_FACTS: readonly RuntimeSymbolMetadata[] = [
  ...FACTS,
  ...REPL_SHORTCUT_FACTS,
].map((fact) => Object.freeze(fact));
