import type { ManualSemanticSnapshot } from './types.js';

/**
 * Curated semantics that cannot be derived reliably from @strudel/reference JSDoc alone.
 * `evidence` records mini-notation examples and manual semantic rationales. Each curated
 * signature additionally carries `provenance` naming the pinned source or documented example
 * that authorises its label and user-facing arity.
 */
export const manualSemanticSnapshot = {
  schemaVersion: 1,
  entries: [
    {
      longName: 's',
      returnType: 'Pattern',
      miniNotationArguments: [0],
      signatures: [
        {
          label: 's(sound: string | Pattern)',
          parameters: [{ label: 'sound: string | Pattern' }],
          source: 'catalog',
          provenance: [
            '@strudel/core@1.2.6 controls.mjs:98-110 JSDoc @param sound; n/gain are control names, not positional arguments',
            's("bd hh")',
          ],
        },
      ],
      evidence: [
        's("bd hh")',
        's("bd:0 bd:1 bd:0:0.3 bd:1:1.4")',
        '@strudel/core@1.2.6 controls.mjs:98-110 JSDoc @param sound; n/gain are control names, not positional arguments',
      ],
    },
    {
      longName: 'note',
      returnType: 'Pattern',
      miniNotationArguments: [0],
      evidence: ['note("c a f e")', 'note("c4 a4 f4 e4")'],
    },
    {
      longName: 'n',
      returnType: 'Pattern',
      miniNotationArguments: [0],
      evidence: ['s("bd sd [~ bd] sd,hh*6").n("<0 1>")'],
    },
    {
      longName: 'chord',
      returnType: 'Pattern',
      miniNotationArguments: [0],
      evidence: ['chord("<Am C D F Am E Am E>").voicing()'],
    },
    {
      longName: 'arp',
      returnType: 'Pattern',
      miniNotationArguments: [0],
      evidence: ['note("<[c,eb,g]!2 [c,f,ab] [d,f,ab]>").arp("0 [0,2] 1 [0,2]")'],
    },
    {
      longName: 'scale',
      returnType: 'Pattern',
      // Scale names are handled by the dedicated double-quoted literal path in
      // miniNotationCandidates.ts (ADR-093); marking this as a generic mini
      // notation argument would also capture template literals.
      signatures: [
        {
          label: 'scale(scale: string)',
          parameters: [{ label: 'scale: string', documentation: 'Name of scale' }],
          source: 'catalog',
          provenance: [
            '@strudel/reference@1.2.2 tonal.mjs:231 JSDoc @param scale; recorded source file and line in the pinned doclet',
            'n("0 2 4 6 4 2").scale("C:major")',
          ],
        },
      ],
      evidence: ['n("0 2 4 6 4 2").scale("C:major")', '.scale("C:<major minor>/2")'],
    },
    {
      longName: 'speed',
      returnType: 'Pattern',
      miniNotationArguments: [0],
      signatures: [
        {
          label: 'speed(speed: number | Pattern)',
          parameters: [
            {
              label: 'speed: number | Pattern',
              documentation: '-inf to inf, negative numbers play the sample backwards',
            },
          ],
          source: 'catalog',
          provenance: [
            '@strudel/core@1.2.6 controls.mjs:2374-2385 JSDoc @param speed; registerControl supplies the Pattern result',
            's("bd*6").speed("1 2 4 1 -2 -4")',
          ],
        },
      ],
      evidence: ['s("bd*6").speed("1 2 4 1 -2 -4")', 'speed("1 1.5*2 [2 1.1]").s("piano").clip(1)'],
    },
    {
      longName: 'gain',
      returnType: 'Pattern',
      miniNotationArguments: [0],
      signatures: [
        {
          label: 'gain(amount: number | Pattern)',
          parameters: [{ label: 'amount: number | Pattern', documentation: 'gain' }],
          source: 'catalog',
          provenance: [
            '@strudel/core@1.2.6 controls.mjs:412-421 JSDoc @param amount; registerControl supplies the Pattern result',
            's("hh*8").gain(".4!2 1 .4!2 1 .4 1").fast(2)',
          ],
        },
      ],
      evidence: ['s("hh*8").gain(".4!2 1 .4!2 1 .4 1").fast(2)'],
    },
    {
      longName: 'lpf',
      returnType: 'Pattern',
      miniNotationArguments: [0],
      signatures: [
        {
          label: 'lpf(frequency: number | Pattern)',
          parameters: [
            {
              label: 'frequency: number | Pattern',
              documentation: 'audible between 0 and 20000',
            },
          ],
          source: 'catalog',
          provenance: [
            '@strudel/core@1.2.6 controls.mjs:1190-1204 JSDoc @param frequency; lpq is a mini-notation control, not a positional argument',
            's("bd sd [~ bd] sd,hh*6").lpf("<4000 2000 1000 500 200 100>")',
          ],
        },
      ],
      evidence: ['s("bd sd [~ bd] sd,hh*6").lpf("<4000 2000 1000 500 200 100>")'],
    },
    {
      longName: 'hpf',
      returnType: 'Pattern',
      miniNotationArguments: [0],
      signatures: [
        {
          label: 'hpf(frequency: number | Pattern)',
          parameters: [
            {
              label: 'frequency: number | Pattern',
              documentation: 'audible between 0 and 20000',
            },
          ],
          source: 'catalog',
          provenance: [
            '@strudel/core@1.2.6 controls.mjs:1436-1449 JSDoc @param frequency; hpq is a mini-notation control, not a positional argument',
            's("bd sd [~ bd] sd,hh*8").hpf("<4000 2000 1000 500 200 100>")',
          ],
        },
      ],
      evidence: ['s("bd sd [~ bd] sd,hh*8").hpf("<4000 2000 1000 500 200 100>")'],
    },
    {
      longName: 'bpf',
      returnType: 'Pattern',
      miniNotationArguments: [0],
      signatures: [
        {
          label: 'bpf(frequency: number | Pattern)',
          parameters: [{ label: 'frequency: number | Pattern', documentation: 'center frequency' }],
          source: 'catalog',
          provenance: [
            '@strudel/core@1.2.6 controls.mjs:761-772 JSDoc @param frequency; bpq is a mini-notation control, not a positional argument',
            's("bd sd [~ bd] sd,hh*6").bpf("<1000 2000 4000 8000>")',
          ],
        },
      ],
      evidence: ['s("bd sd [~ bd] sd,hh*6").bpf("<1000 2000 4000 8000>")'],
    },
    {
      longName: 'pan',
      returnType: 'Pattern',
      miniNotationArguments: [0],
      signatures: [
        {
          label: 'pan(pan: number | Pattern)',
          parameters: [
            {
              label: 'pan: number | Pattern',
              documentation:
                'between 0 and 1, from left to right (assuming stereo), once round a circle (assuming multichannel)',
            },
          ],
          source: 'catalog',
          provenance: [
            '@strudel/core@1.2.6 controls.mjs:2074-2085 JSDoc @param pan; registerControl supplies the Pattern result',
            's("[bd hh]*2").pan("<.5 1 .5 0>")',
          ],
        },
      ],
      evidence: ['s("[bd hh]*2").pan("<.5 1 .5 0>")'],
    },
    {
      longName: 'delay',
      returnType: 'Pattern',
      miniNotationArguments: [0],
      signatures: [
        {
          label: 'delay(level: number | Pattern)',
          parameters: [{ label: 'level: number | Pattern', documentation: 'between 0 and 1' }],
          source: 'catalog',
          provenance: [
            '@strudel/core@1.2.6 controls.mjs:1718-1733 JSDoc @param level; delaytime and delayfeedback are mini-notation controls, not positional arguments',
            's("bd bd").delay("<0 .25 .5 1>")',
          ],
        },
      ],
      evidence: ['s("bd bd").delay("<0 .25 .5 1>")'],
    },
    {
      longName: 'room',
      returnType: 'Pattern',
      miniNotationArguments: [0],
      signatures: [
        {
          label: 'room(level: number | Pattern)',
          parameters: [{ label: 'level: number | Pattern', documentation: 'between 0 and 1' }],
          source: 'catalog',
          provenance: [
            '@strudel/core@1.2.6 controls.mjs:2183-2196 JSDoc @param level; size is a mini-notation control, not a positional argument',
            's("bd sd [~ bd] sd").room("<0 .2 .4 .6 .8 1>")',
          ],
        },
      ],
      evidence: ['s("bd sd [~ bd] sd").room("<0 .2 .4 .6 .8 1>")'],
    },
    {
      longName: 'Pattern.fast',
      returnType: 'Pattern',
      signatures: [
        {
          label: 'fast(factor: number | Pattern)',
          parameters: [{ label: 'factor: number | Pattern', documentation: 'speed up factor' }],
          source: 'catalog',
          provenance: [
            '@strudel/core@1.2.6 pattern.mjs:1913-1936 JSDoc @param factor and @returns Pattern; pat is the injected method receiver',
            's("bd hh sd hh").fast(2) // s("[bd hh sd hh]*2")',
          ],
        },
      ],
      evidence: ['s("bd hh sd hh").fast(2)'],
    },
    {
      longName: 'Pattern.slow',
      returnType: 'Pattern',
      signatures: [
        {
          label: 'slow(factor: number | Pattern)',
          parameters: [{ label: 'factor: number | Pattern', documentation: 'slow down factor' }],
          source: 'catalog',
          provenance: [
            '@strudel/core@1.2.6 pattern.mjs:1947-1963 JSDoc @param factor and @returns Pattern; pat is the injected method receiver',
            's("bd hh sd hh").slow(2) // s("[bd hh sd hh]/2")',
          ],
        },
      ],
      evidence: ['s("bd hh sd hh").slow(2)'],
    },
    {
      longName: 'Pattern.echo',
      returnType: 'Pattern',
      signatures: [
        {
          label: 'echo(times: number, time: number, feedback: number)',
          parameters: [
            { label: 'times: number', documentation: 'how many times to repeat' },
            { label: 'time: number', documentation: 'cycle offset between iterations' },
            {
              label: 'feedback: number',
              documentation: 'velocity multiplicator for each iteration',
            },
          ],
          source: 'catalog',
          provenance: [
            '@strudel/core@1.2.6 pattern.mjs:2402-2415 JSDoc @param times/time/feedback and @returns Pattern; pat is injected',
            's("bd sd").echo(3, 1/6, .8)',
          ],
        },
      ],
      evidence: ['s("bd sd").echo(3, 1/6, .8)'],
    },
    {
      longName: 'Pattern.sometimes',
      returnType: 'Pattern',
      signatures: [
        {
          label: 'sometimes(function: function)',
          parameters: [
            { label: 'function: function', documentation: 'the transformation to apply' },
          ],
          source: 'catalog',
          provenance: [
            '@strudel/core@1.2.6 signal.mjs:789-802 JSDoc @param function and @returns Pattern; pat is injected',
            's("hh*8").sometimes(x=>x.speed("0.5"))',
          ],
        },
      ],
      evidence: ['s("hh*8").sometimes(x=>x.speed("0.5"))'],
    },
    {
      longName: 'Pattern.rev',
      returnType: 'Pattern',
      signatures: [
        {
          label: 'rev()',
          parameters: [],
          source: 'catalog',
          provenance: [
            '@strudel/core@1.2.6 pattern.mjs:2250-2261 JSDoc @returns Pattern; the registered function only receives the injected receiver',
            'note("c d e g").rev()',
          ],
        },
      ],
      evidence: ['note("c d e g").rev()'],
    },
    {
      longName: 'cat',
      returnType: 'Pattern',
      signatures: [
        {
          label: 'cat(...pats: Pattern)',
          parameters: [{ label: '...pats: Pattern', rest: true }],
          source: 'catalog',
          provenance: [
            '@strudel/core@1.2.6 pattern.mjs:1442-1455 JSDoc and export function cat(...pats)',
            'cat("e5", "b4", ["d5", "c5"]).note()',
          ],
        },
      ],
      evidence: [
        'cat("e5", "b4", ["d5", "c5"]).note()',
        '@strudel/core@1.2.6 pattern.mjs:1454 export function cat(...pats)',
      ],
    },
    {
      longName: 'stack',
      returnType: 'Pattern',
      signatures: [
        {
          label: 'stack(...pats: Pattern)',
          parameters: [{ label: '...pats: Pattern', rest: true }],
          source: 'catalog',
          provenance: [
            '@strudel/core@1.2.6 pattern.mjs:1308-1321 JSDoc and export function stack(...pats)',
            'stack("g3", "b3", ["e4", "d4"]).note()',
          ],
        },
      ],
      evidence: [
        'stack("g3", "b3", ["e4", "d4"]).note()',
        '@strudel/core@1.2.6 pattern.mjs:1321 export function stack(...pats)',
      ],
    },
    {
      longName: 'Pattern.euclid',
      returnType: 'Pattern',
      signatures: [
        {
          label: 'euclid(pulses: number, steps: number)',
          parameters: [{ label: 'pulses: number' }, { label: 'steps: number' }],
          source: 'catalog',
          provenance: [
            '@strudel/core@1.2.6 euclid.mjs:138 registers pulses and steps; pat is the injected method receiver',
            '@strudel/core@1.2.6 pattern.mjs:1666 method wrapper checks arity === args.length + 1',
          ],
        },
      ],
      evidence: [
        '@strudel/core@1.2.6 euclid.mjs:138 registers pulses and steps; pat is the injected method receiver',
        '@strudel/core@1.2.6 pattern.mjs:1669 method wrapper checks arity === args.length + 1',
      ],
    },
  ],
} satisfies ManualSemanticSnapshot;
