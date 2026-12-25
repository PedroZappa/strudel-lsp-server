# Hydra Language Facts

This document records the Phase 32 Hydra fact layer implemented under ADR-156, ADR-157, ADR-158, ADR-159 and ADR-160, expanded to the full `hydra-synth@1.4.0` surface in the working tree under ADR-187. Phase 32 is accepted as an additive MINOR increment and published in `1.4.0` under ADR-164/165/166; the latest published release is `1.7.0` under ADR-185, which preserves the Phase 32 fact layer. The facts are offline metadata in this server, not a second server, package, transport, filetype or runtime dependency. Published `1.7.0` pins `@strudel/hydra@1.3.0` under ADR-175/ADR-179/ADR-180; published `1.5.0` used `1.2.6`. The expanded working-tree surface is not yet released.

## What editor users gain

In an ordinary `.strudel` buffer, completion, hover and signature help understand the full Hydra API that `initHydra()` injects at runtime:

- Bare calls such as `osc(10, 0.9, 300)`, `shape(H("3 4 5 [6 7]*2"))`, `gradient(0.5)`, `prev()`, `src(s0)`, `H(pattern)`, `initHydra()` and `clearHydra()`, and the source slots `o0`–`o3` and `s0`–`s3`, offer completion and hover with a short provenance note. Signature help shows the pinned parameter names and defaults.
- All 45 Hydra chain methods, including `.thresh()`, `.luma()`, `.modulate()`, `.modulateScale()`, `.modulateRepeat()`, `.posterize()`, `.shift()`, `.scroll()`, `.sum()` and `.out()`, are offered where no Strudel Pattern method owns the name.
- Recognised Hydra names no longer produce the pre-existing `unknown-global` or `unknown-pattern-method` information diagnostic. Unrecognised names keep the existing conservative policy, which is configurable through `strudelLsp.diagnostics.severity`.
- No new settings, diagnostic codes, capability entries, trigger characters or protocol changes are introduced. There is still one server over stdio.

**strdl.nvim-compatible note.** `gd` (`vim.lsp.buf.definition`) behaves exactly as before: runtime-injected Hydra globals have no source declaration, so it does not follow `initHydra`, `osc`, `shape`, `H`, `o0`–`o3` or Hydra chain methods, and it does not enter vendored Hydra bundles. Open the relevant `@strudel/hydra` or `hydra-synth` source directly when you need the implementation. Hover, completion and signature help work without any extra client configuration or plugin.

Overlapping names follow the call form: a bare `osc(...)` is the Hydra generator, while `s("bd").osc()` remains the Strudel `Pattern.osc` method. The same rule applies to `shape`, `color`, `noise` and every other overlapping spelling. A member reference that resolves against a Strudel Pattern receiver keeps its Strudel documentation; an unresolved Hydra-chain member such as `osc(10).color(...)` uses the Hydra fact, so Hydra chain facts never reuse Strudel Pattern documentation or signatures. Member completion is deliberately conservative for an incomplete prefix: it does not add a duplicate item when a Strudel Pattern-method record already owns that spelling.

## Supported surface

| Form                 | Names                                                                  |
| -------------------- | ---------------------------------------------------------------------- |
| Initializer/teardown | `initHydra`, `clearHydra`                                              |
| Bridge               | `H`                                                                    |
| Global generators    | `noise`, `voronoi`, `osc`, `shape`, `gradient`, `src`, `solid`, `prev` |
| Output sources       | `o0`, `o1`, `o2`, `o3`                                                 |
| Input sources        | `s0`, `s1`, `s2`, `s3`                                                 |
| Chain methods        | All 45 entries listed below                                            |

Chain methods: `rotate`, `scale`, `pixelate`, `posterize`, `shift`, `repeat`, `modulateRepeat`, `repeatX`, `modulateRepeatX`, `repeatY`, `modulateRepeatY`, `kaleid`, `modulateKaleid`, `scroll`, `scrollX`, `modulateScrollX`, `scrollY`, `modulateScrollY`, `add`, `sub`, `layer`, `blend`, `mult`, `diff`, `modulate`, `modulateScale`, `modulatePixelate`, `modulateRotate`, `modulateHue`, `invert`, `contrast`, `brightness`, `mask`, `luma`, `thresh`, `color`, `saturate`, `hue`, `colorama`, `sum`, `r`, `g`, `b`, `a`, `out`.

Audio helpers, custom transforms, runtime options beyond the pinned `@strudel/hydra` option keys, Hydra execution and Hydra availability diagnostics remain out of scope.

## Provenance and licence record

| Package          | Version | Role                                                 | Licence declaration                                                                             |
| ---------------- | ------- | ---------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `@strudel/hydra` | `1.3.0` | `initHydra`, `clearHydra`, `H`                       | Manifest `AGPL-3.0-or-later`; repository `git+https://codeberg.org/uzu/strudel.git`             |
| `hydra-synth`    | `1.4.0` | Generators, outputs and GLSL chain-method signatures | Manifest `AGPL`; bundled `LICENSE` is the full GNU Affero General Public License version 3 text |

- `@strudel/hydra@1.3.0` tarball: `https://registry.npmjs.org/@strudel/hydra/-/hydra-1.3.0.tgz`, integrity `sha512-STKU05mvAppH+esVHCSrPp7/AMD4cdvrPNbccV98ROb8nziNAkGeoG2PUjok7zCGdH7sYIcTfOyxTK9S1Q2kbA==`.
- `hydra-synth@1.4.0` tarball: `https://registry.npmjs.org/hydra-synth/-/hydra-synth-1.4.0.tgz`, integrity `sha512-suKn8wjx5Kqvj5Ev0aTByNzpT+7PTX2Qu83h9mIp7CArFn14VVNxlm6hBS0T/O4GG2E9P9SHvhyN2Ue0f1jH5A==`.
- Licence discrepancy: `hydra-synth@1.4.0` declares the generic value `AGPL` in its manifest while its bundled licence file is the full AGPL-3.0 text. Both values are recorded without being silently normalised.
- No Hydra source, generated bundle, GLSL file or Hydra `node_modules` directory is vendored into this repository or the published package. `@strudel/hydra@1.3.0` is an exact-pinned development dependency used only as a build-time metadata input; no Hydra package is a runtime dependency, and no Hydra source is imported by the published server. The original evidence is recorded in ADR-156.

The facts are recorded manually from the pinned sources in `src/languageDatabase/hydra.ts`. Each fact carries a short source identity such as `hydra-synth@1.4.0 src/glsl/glsl-functions.js:145`, shown in completion and hover. The server imports no Hydra code and needs no network access.

One evidence correction is recorded here: ADR-156 cited the format-example comment at `glsl-functions.js:5-23` for `osc(freq, sync, offset)`. The authoritative `osc` definition in the same pinned file is at line 145 and names its inputs `frequency` (default `60`), `sync` (default `0.1`) and `offset` (default `0`). The fact layer uses the authoritative definition, not the illustrative comment.

See [DECISIONS.md](DECISIONS.md) for ADR-156, ADR-157, ADR-158, ADR-159, ADR-160 and the ADR-187 surface expansion, and [ROADMAP.md](ROADMAP.md) for the accepted Phase 32 gates.
