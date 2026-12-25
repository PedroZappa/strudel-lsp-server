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
    // Upstream web-REPL precision overrides pinned to commit 23e2663873b3 (ADR-188).
    // These refine signatures and deprecation flags for shared names without
    // replacing the generated snapshot or its 17 pinned sources.
    {
      longName: 'Pattern.loopAtCps',
      returnType: 'Pattern',
      deprecated: true,
      evidence: ['23e2663873b3 web REPL docs: Pattern#loopAtCps deprecated: use loopAt or fit'],
    },
    {
      longName: 'midi2note',
      returnType: 'Unknown',
      deprecated: true,
      evidence: ['23e2663873b3 web REPL docs: midi2note deprecated'],
    },
    {
      longName: 'Pattern.tune',
      returnType: 'Pattern',
      deprecated: true,
      evidence: ['23e2663873b3 web REPL docs: Pattern#tune deprecated'],
    },
    {
      longName: 'Pattern#queryArc',
      returnType: 'Pattern',
      signatures: [
        {
          label: 'queryArc(begin: Fraction | number, end: Fraction | number, controls?: object)',
          parameters: [
            { label: 'begin: Fraction | number' },
            { label: 'end: Fraction | number' },
            { label: 'controls?: object', optional: true },
          ],
          source: 'catalog',
          provenance: [
            '23e2663873b3 packages/pattern/pattern.mjs:405 queryArc(begin, end, controls = {})',
          ],
        },
      ],
      evidence: ['23e2663873b3 packages/pattern/pattern.mjs:405'],
    },
    {
      longName: 'aliasBank',
      returnType: 'Unknown',
      signatures: [
        {
          label: 'aliasBank(...args: string | object)',
          parameters: [{ label: '...args: string | object', rest: true }],
          source: 'catalog',
          provenance: ['23e2663873b3 packages/superdough/superdough.mjs:141 aliasBank(...args)'],
        },
      ],
      evidence: ['23e2663873b3 packages/superdough/superdough.mjs:141'],
    },
    {
      longName: 'register',
      returnType: 'Unknown',
      signatures: [
        {
          label:
            'register(name: string | string[], func: Function, config?: object, ...configArgs: any[])',
          parameters: [
            { label: 'name: string | string[]' },
            { label: 'func: Function' },
            { label: 'config?: object', optional: true },
            { label: '...configArgs: any[]', rest: true },
          ],
          source: 'catalog',
          provenance: [
            '23e2663873b3 packages/pattern/register.mjs:55 register(name, func, config, ...configArgs)',
          ],
        },
      ],
      evidence: ['23e2663873b3 packages/pattern/register.mjs:55'],
    },
    {
      longName: 'Pattern',
      returnType: 'Unknown',
      signatures: [
        {
          label: 'Pattern(query: Function, steps?: Fraction | number)',
          parameters: [
            { label: 'query: Function' },
            { label: 'steps?: Fraction | number', optional: true },
          ],
          source: 'catalog',
          provenance: [
            '23e2663873b3 packages/pattern/pattern.mjs:46 constructor(query, steps = undefined)',
          ],
        },
      ],
      evidence: ['23e2663873b3 packages/pattern/pattern.mjs:46'],
    },
    {
      longName: 'lfo',
      returnType: 'Pattern',
      signatures: [
        {
          label: 'lfo(config: Object)',
          parameters: [
            {
              label: 'config: Object',
              documentation:
                'Options object: control, subControl, rate, sync, depth, depthabs, dcoffset, shape, skew, curve, retrig, fxi, id.',
            },
          ],
          source: 'catalog',
          provenance: [
            '23e2663873b3 packages/core/controls.mjs:3652 and web REPL @param config.* docs',
          ],
        },
      ],
      evidence: ['23e2663873b3 packages/core/controls.mjs:3652'],
    },
    {
      longName: 'env',
      returnType: 'Pattern',
      signatures: [
        {
          label: 'env(config: Object)',
          parameters: [
            {
              label: 'config: Object',
              documentation:
                'Options object: control, subControl, depth, depthabs, attack, decay, sustain, release, acurve, dcurve, rcurve, fxi, id.',
            },
          ],
          source: 'catalog',
          provenance: [
            '23e2663873b3 packages/core/controls.mjs:3709 and web REPL @param config.* docs',
          ],
        },
      ],
      evidence: ['23e2663873b3 packages/core/controls.mjs:3709'],
    },
    {
      longName: 'bmod',
      returnType: 'Pattern',
      signatures: [
        {
          label: 'bmod(config: Object)',
          parameters: [
            {
              label: 'config: Object',
              documentation:
                'Options object: bus, control, subControl, depth, depthabs, dc, fxi, id.',
            },
          ],
          source: 'catalog',
          provenance: [
            '23e2663873b3 packages/core/controls.mjs:3746 and web REPL @param config.* docs',
          ],
        },
      ],
      evidence: ['23e2663873b3 packages/core/controls.mjs:3746'],
    },
    {
      longName: 'pianoroll',
      returnType: 'Pattern',
      signatures: [
        {
          label: 'pianoroll(options?: object)',
          parameters: [
            {
              label: 'options?: object',
              documentation:
                'Options object keyed by cycles, playhead, vertical, labels, flipTime, flipValues, overscan, hideNegative, smear, fold, active, inactive, background, playheadColor, fill, fillActive, stroke, strokeActive, hideInactive, colorizeInactive, fontFamily, minMidi, maxMidi, autorange.',
              optional: true,
            },
          ],
          source: 'catalog',
          provenance: [
            '23e2663873b3 packages/draw/pianoroll.mjs:80 and web REPL @param options.* docs',
          ],
        },
      ],
      evidence: ['23e2663873b3 packages/draw/pianoroll.mjs:80'],
    },
    {
      longName: 'pitchwheel',
      returnType: 'Pattern',
      signatures: [
        {
          label: 'pitchwheel(options: object)',
          parameters: [
            {
              label: 'options: object',
              documentation:
                'Options object keyed by hapcircles, circle, edo, root, thickness, hapRadius, mode, margin.',
            },
          ],
          source: 'catalog',
          provenance: [
            '23e2663873b3 packages/draw/pitchwheel.mjs:165 and web REPL @param options.* docs',
          ],
        },
      ],
      evidence: ['23e2663873b3 packages/draw/pitchwheel.mjs:165'],
    },
    {
      longName: 'spiral',
      returnType: 'Pattern',
      signatures: [
        {
          label: 'spiral(options: object)',
          parameters: [
            {
              label: 'options: object',
              documentation:
                'Options object keyed by stretch, size, thickness, cap, inset, playheadColor, playheadLength, playheadThickness, padding, steady, activeColor, inactiveColor, colorizeInactive, fade, logSpiral.',
            },
          ],
          source: 'catalog',
          provenance: [
            '23e2663873b3 packages/draw/spiral.mjs:157 and web REPL @param options.* docs',
          ],
        },
      ],
      evidence: ['23e2663873b3 packages/draw/spiral.mjs:157'],
    },
    {
      longName: 'fscope',
      returnType: 'Pattern',
      signatures: [
        {
          label: 'fscope(config: object)',
          parameters: [
            {
              label: 'config: object',
              documentation: 'Options object keyed by color, scale, pos, lean, min, max.',
            },
          ],
          source: 'catalog',
          provenance: [
            '23e2663873b3 packages/webaudio/scope.mjs:114 and web REPL @param config.* docs',
          ],
        },
      ],
      evidence: ['23e2663873b3 packages/webaudio/scope.mjs:114'],
    },
    {
      longName: 'Pattern#midi',
      returnType: 'Pattern',
      signatures: [
        {
          label: 'midi(midiport: string | number, options?: object)',
          parameters: [
            { label: 'midiport: string | number' },
            {
              label: 'options?: object',
              documentation:
                'Options object keyed by isController, noteOffsetMs, midichannel, velocity, gain, midimap.',
              optional: true,
            },
          ],
          source: 'catalog',
          provenance: [
            '23e2663873b3 packages/midi/midi.mjs:307 and web REPL @param options.* docs',
          ],
        },
      ],
      evidence: ['23e2663873b3 packages/midi/midi.mjs:307'],
    },
    {
      longName: 'slowcatPrime',
      returnType: 'Pattern',
      signatures: [
        {
          label: 'slowcatPrime(...pats: Pattern)',
          parameters: [{ label: '...pats: Pattern', rest: true }],
          source: 'catalog',
          provenance: ['23e2663873b3 packages/pattern/composers.mjs:139 slowcatPrime(...pats)'],
        },
      ],
      evidence: ['23e2663873b3 packages/pattern/composers.mjs:139'],
    },
    {
      longName: 'drawLine',
      returnType: 'String',
      signatures: [
        {
          label: 'drawLine(pat: Pattern, chars?: number)',
          parameters: [{ label: 'pat: Pattern' }, { label: 'chars?: number', optional: true }],
          source: 'catalog',
          provenance: ['23e2663873b3 packages/pattern/drawLine.mjs:28 drawLine(pat, chars = 60)'],
        },
      ],
      evidence: ['23e2663873b3 packages/pattern/drawLine.mjs:28'],
    },
    {
      longName: 'partials',
      returnType: 'Pattern',
      signatures: [
        {
          label: 'partials(list: Array<number> | Pattern)',
          parameters: [{ label: 'list: Array<number> | Pattern' }],
          source: 'catalog',
          provenance: ['23e2663873b3 packages/pattern/misc.mjs:55 partials = (list) =>'],
        },
      ],
      evidence: ['23e2663873b3 packages/pattern/misc.mjs:55'],
    },
    {
      longName: 'phases',
      returnType: 'Pattern',
      signatures: [
        {
          label: 'phases(list: Array<number> | Pattern)',
          parameters: [{ label: 'list: Array<number> | Pattern' }],
          source: 'catalog',
          provenance: ['23e2663873b3 packages/pattern/misc.mjs:78 phases = (list) =>'],
        },
      ],
      evidence: ['23e2663873b3 packages/pattern/misc.mjs:78'],
    },
    {
      longName: 'Pattern#appWhole',
      returnType: 'Pattern',
      signatures: [
        {
          label: 'appWhole(whole_func: Function, pat_val: Pattern)',
          parameters: [{ label: 'whole_func: Function' }, { label: 'pat_val: Pattern' }],
          source: 'catalog',
          provenance: [
            '23e2663873b3 packages/pattern/pattern.mjs:116 appWhole(whole_func, pat_val)',
          ],
        },
      ],
      evidence: ['23e2663873b3 packages/pattern/pattern.mjs:116'],
    },
    {
      longName: 'useRNG',
      returnType: 'Unknown',
      signatures: [
        {
          label: 'useRNG(mode: string)',
          parameters: [{ label: 'mode: string' }],
          source: 'catalog',
          provenance: ['23e2663873b3 packages/pattern/signal.mjs:335 useRNG = (mode = "legacy")'],
        },
      ],
      evidence: ['23e2663873b3 packages/pattern/signal.mjs:335'],
    },
    {
      longName: 'brandBy',
      returnType: 'Unknown',
      signatures: [
        {
          label: 'brandBy(pPat: number | Pattern)',
          parameters: [{ label: 'pPat: number | Pattern' }],
          source: 'catalog',
          provenance: ['23e2663873b3 packages/pattern/signal.mjs:546 brandBy = (pPat) =>'],
        },
      ],
      evidence: ['23e2663873b3 packages/pattern/signal.mjs:546'],
    },
    {
      longName: 'irand',
      returnType: 'Unknown',
      signatures: [
        {
          label: 'irand(ipat: number | Pattern)',
          parameters: [{ label: 'ipat: number | Pattern' }],
          source: 'catalog',
          provenance: ['23e2663873b3 packages/pattern/signal.mjs:572 irand = (ipat) =>'],
        },
      ],
      evidence: ['23e2663873b3 packages/pattern/signal.mjs:572'],
    },
    {
      longName: 'setMaxPolyphony',
      returnType: 'Unknown',
      signatures: [
        {
          label: 'setMaxPolyphony(polyphony: number)',
          parameters: [{ label: 'polyphony: number' }],
          source: 'catalog',
          provenance: [
            '23e2663873b3 packages/superdough/superdough.mjs:50 setMaxPolyphony(polyphony)',
          ],
        },
      ],
      evidence: ['23e2663873b3 packages/superdough/superdough.mjs:50'],
    },
    {
      longName: 'setGainCurve',
      returnType: 'Unknown',
      signatures: [
        {
          label: 'setGainCurve(newGainCurveFunc: Function)',
          parameters: [{ label: 'newGainCurveFunc: Function' }],
          source: 'catalog',
          provenance: [
            '23e2663873b3 packages/superdough/superdough.mjs:89 setGainCurve(newGainCurveFunc)',
          ],
        },
      ],
      evidence: ['23e2663873b3 packages/superdough/superdough.mjs:89'],
    },
  ],
} satisfies ManualSemanticSnapshot;
