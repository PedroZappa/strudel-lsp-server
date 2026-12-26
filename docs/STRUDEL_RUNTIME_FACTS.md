# Strudel Runtime Facts

This document records the Phase 33 fact layer implemented under ADR-161 and ADR-162. Phase 33 was accepted by ADR-163 as an additive MINOR and published in `1.4.0` under ADR-164/165/166; the latest published release is `1.6.0` under ADR-180, which preserves this fact layer. These facts are offline metadata in this server, not a second server, package, transport, filetype or runtime dependency. The version identities below describe the published `1.6.0` fact layer from ADR-175/ADR-179/ADR-180; published `1.5.0` used core `1.2.6`, repl/web `1.3.0`, no `_print` fact and the `s_polymeter` alias at its 1.3.0 source line.

## Version relationship

The generated Strudel snapshot is pinned to `@strudel/core@1.3.0`, `@strudel/pattern@1.3.0`, `@strudel/mini@1.3.0` and `@strudel/reference@1.2.2`; audio/web packages are pinned at `1.4.0` (ADR-175). The runtime facts below come from the pinned `@strudel/repl@1.4.0` and `@strudel/web@1.4.0` bundles, and the snapshot identity is `strudel-1.3.0`.

## What editor users gain

In an ordinary `.strudel` buffer, valid chains built from registered Pattern methods no longer cascade into `unknown-pattern-method` findings after a control whose JSDoc has no return annotation. Bare calls such as `rev()` resolve because registered global functions are indexed from pinned source. The runtime-injected names `setCps`, `s_polymeter`, `scale` as a member, `rand` as a signal value and the widget methods `_pianoroll`, `_punchcard`, `_scope`, `_pitchwheel` and the newly registered `_print` get completion, hover and signature help from offline facts, and no longer produce unknown-name findings. Mini-notation string operations such as `"0 2 4".add("<0 3 4 0>")` are understood as pattern operations rather than JavaScript `String` methods.

**strdl.nvim-compatible note.** `gd` (`vim.lsp.buf.definition`) still has no target for runtime-injected names: the server creates no declarations and never enters a vendored Strudel bundle. Open the relevant `@strudel/repl` or `@strudel/web` source directly when you need the implementation. Completion, hover and signature help require no client configuration.

## Supported surface

| Form             | Names                                                                                                                        |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Runtime globals  | `setCps`, `s_polymeter`, `rand`                                                                                              |
| Runtime methods  | `s_polymeter`, `scale`, `add` (mini-notation string receiver), `_pianoroll`, `_punchcard`, `_scope`, `_pitchwheel`, `_print` |
| Metadata broadly | Pattern-returning names derived from `@strudel/pattern@1.3.0` and `@strudel/core@1.3.0` sources                              |

Input sources beyond this list, audio helpers, custom transforms, REPL execution and availability diagnostics remain out of scope. Genuinely unknown names still produce the existing informational `unknown-global`/`unknown-pattern-method` codes.

## Provenance and licence record

| Package         | Version | Role                                         | Licence                                                                             |
| --------------- | ------- | -------------------------------------------- | ----------------------------------------------------------------------------------- |
| `@strudel/repl` | `1.4.0` | `setCps`, widget methods, registered `scale` | Manifest `AGPL-3.0-or-later`, repository `git+https://codeberg.org/uzu/strudel.git` |
| `@strudel/web`  | `1.4.0` | `s_polymeter` Pattern-method alias           | Manifest `AGPL-3.0-or-later`, repository `git+https://codeberg.org/uzu/strudel.git` |
| `@strudel/core` | `1.3.0` | Pattern return types and registered globals  | Upgraded under ADR-175; Pattern identity now comes from `@strudel/pattern@1.3.0`    |

- `@strudel/repl@1.4.0` tarball: `https://registry.npmjs.org/@strudel/repl/-/repl-1.4.0.tgz`, integrity `sha512-7JlJHEf9wnFE/fJg10gAlvhsSrMkqaXz349EKx25Nz6Np8LjSBrUlmrj1FWpiFohgZErdQ81YDHRW+wNrHk2Mg==`.
- `@strudel/web@1.4.0` tarball: `https://registry.npmjs.org/@strudel/web/-/web-1.4.0.tgz`, integrity `sha512-M4beBfJibOzBs8boXICAJ5JUH91M6GT08tweCRVCi528c48oyYnUVTEBz4f/3wsKnBKaUA30OHBWnk5KXSK/0A==`.
- No Strudel runtime source, generated bundle or `node_modules` directory is vendored into this repository or published package. Both REPL bundles are exact-pinned development dependencies used only as build-time metadata inputs; neither is a runtime dependency.
- `add` on a mini-notation string and `rand.range()` come from official `@strudel/reference@1.2.2` examples; the pinned core source remains the authority for Pattern membership and return types. `drawLine` is explicitly excluded because it does not return a Pattern. `legato` → `clip` and `lp` → `lpf` are correct core aliases, not defects.

The facts live in `src/languageDatabase/strudelRuntime.ts`. Each carries a source identity shown in completion and hover. The server imports no Strudel code and needs no network access.

## Web-REPL fact sweep (working tree, ADR-187)

`src/languageDatabase/strudelUpstream.ts` adds a separate curated offline layer merged after the runtime facts in `createDefaultLanguageDatabase`. It covers names that work in the web REPL but are absent from `@strudel/reference@1.2.2`:

- Pinned npm sources already in the lockfile: generators and signals `signal`, `steady`, `base`, `chooseIn`, `setDefaultJoin`, `isquare`, `isquare2`, `nothing`, `secondsPer`, `sper`, `open`, `close` (`@strudel/pattern@1.3.0`), scale helpers `edo` (`@strudel/xen@1.3.0`) and `edoScale` (`@strudel/edo@0.2.0`), REPL globals `all`, `setcpm`, `setcps`, `backgroundImage`, `cleanupUi` (`@strudel/core@1.3.0`), `piano` (`@strudel/repl@1.4.0`) and the Pattern shortcut methods `p`, `q`, `p1`–`p9`, `d1`–`d9`, `q1`–`q9`.
- Upstream `main` commit `23e2663873b34a554453d562d0e5c685e52e040f` (the source the web REPL deploys): stepwise methods `fairShare`, `stepearly`, `steplate`, `withStep` and the web-REPL dough controls `dough`, `initDough`, `group`, `voices`, `glide`, `groupmod`, `gmod`.

Every fact records its pinned package source or upstream commit path and line in its description. No dependency, runtime import, setting, capability, diagnostic code or protocol change is introduced; published `1.8.0` carries both layers, while `1.7.0` is unchanged.

A further working-tree layer (`src/languageDatabase/strudelSamples.ts`, ADR-189) adds 1,059 name-only offline sample spellings from pinned AGPL packages and commit-pinned web-REPL JSON maps for mini-notation completion and hover; it makes no runtime availability claim and adds no diagnostic code.

See [DECISIONS.md](DECISIONS.md) for ADR-161, ADR-162 and ADR-187, and [ROADMAP.md](ROADMAP.md) for the accepted Phase 33 gates and the authorized Phase 35 upgrade.
