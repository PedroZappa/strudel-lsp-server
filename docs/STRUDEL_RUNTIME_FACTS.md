# Strudel Runtime Facts

This document records the Phase 33 fact layer implemented under ADR-161 and ADR-162. Phase 33 was accepted by ADR-163 as an additive MINOR and published in `1.4.0` under ADR-164/165/166; the latest published release is `1.5.0` under ADR-173, which preserves this fact layer. These facts are offline metadata in this server, not a second server, package, transport, filetype or runtime dependency.

## Version relationship

The generated Strudel snapshot remains pinned to `@strudel/core@1.2.6`, `@strudel/mini@1.2.6`, `@strudel/transpiler@1.2.6` and `@strudel/reference@1.2.2`. Those are the latest published record packages: `npm view` on 2026-12-04 returned `1.3.0` only for `@strudel/repl` and `@strudel/web`. The runtime facts below therefore come from the pinned `1.3.0` REPL bundles, while the Snapshot identity stays `strudel-1.2.6`. No package version, parser pin or metadata source pin is changed by this increment.

## What editor users gain

In an ordinary `.strudel` buffer, valid chains built from registered Pattern methods no longer cascade into `unknown-pattern-method` findings after a control whose JSDoc has no return annotation. Bare calls such as `rev()` resolve because registered global functions are indexed from pinned source. The runtime-injected names `setCps`, `s_polymeter`, `scale` as a member, `rand` as a signal value and the widget methods `_pianoroll`, `_punchcard`, `_scope` and `_pitchwheel` get completion, hover and signature help from offline facts, and no longer produce unknown-name findings. Mini-notation string operations such as `"0 2 4".add("<0 3 4 0>")` are understood as pattern operations rather than JavaScript `String` methods.

**strdl.nvim-compatible note.** `gd` (`vim.lsp.buf.definition`) still has no target for runtime-injected names: the server creates no declarations and never enters a vendored Strudel bundle. Open the relevant `@strudel/repl` or `@strudel/web` source directly when you need the implementation. Completion, hover and signature help require no client configuration.

## Supported surface

| Form             | Names                                                                                                              |
| ---------------- | ------------------------------------------------------------------------------------------------------------------ |
| Runtime globals  | `setCps`, `s_polymeter`, `rand`                                                                                    |
| Runtime methods  | `s_polymeter`, `scale`, `add` (mini-notation string receiver), `_pianoroll`, `_punchcard`, `_scope`, `_pitchwheel` |
| Metadata broadly | Pattern-returning names derived from `@strudel/core@1.2.6` `Pattern.prototype` and `strudelScope`                  |

Input sources beyond this list, audio helpers, custom transforms, REPL execution and availability diagnostics remain out of scope. Genuinely unknown names still produce the existing informational `unknown-global`/`unknown-pattern-method` codes.

## Provenance and licence record

| Package         | Version | Role                                         | Licence                                                                             |
| --------------- | ------- | -------------------------------------------- | ----------------------------------------------------------------------------------- |
| `@strudel/repl` | `1.3.0` | `setCps`, widget methods, registered `scale` | Manifest `AGPL-3.0-or-later`, repository `git+https://codeberg.org/uzu/strudel.git` |
| `@strudel/web`  | `1.3.0` | `s_polymeter` Pattern-method alias           | Manifest `AGPL-3.0-or-later`, repository `git+https://codeberg.org/uzu/strudel.git` |
| `@strudel/core` | `1.2.6` | Pattern return types and registered globals  | Already pinned for metadata generation in ADR-150 and ADR-161                       |

- `@strudel/repl@1.3.0` tarball: `https://registry.npmjs.org/@strudel/repl/-/repl-1.3.0.tgz`, integrity `sha512-haeqq/aIjh6WJrKpyl++d6mP2+8P+YF1wxOrD/8ikFVqRKBmKlo/9Ar6DP/d59YRx2VazkrvHG5CL9d1xIgULQ==`.
- `@strudel/web@1.3.0` tarball: `https://registry.npmjs.org/@strudel/web/-/web-1.3.0.tgz`, integrity `sha512-iob9+OrZMM5oMQmDNQAXc6+CYnzKaOUeARs8fcRRxDDSvCxewmZf/ancwyqVSCJsVzgCgw+I9PkpFyhSpLS3FQ==`.
- No Strudel runtime source, generated bundle or `node_modules` directory is vendored into this repository or published package. Neither REPL bundle is a runtime, development or build dependency here.
- `add` on a mini-notation string and `rand.range()` come from official `@strudel/reference@1.2.2` examples; the pinned core source remains the authority for Pattern membership and return types. `drawLine` is explicitly excluded because it does not return a Pattern. `legato` → `clip` and `lp` → `lpf` are correct core aliases, not defects.

The facts live in `src/languageDatabase/strudelRuntime.ts`. Each carries a source identity shown in completion and hover. The server imports no Strudel code and needs no network access.

See [DECISIONS.md](DECISIONS.md) for ADR-161 and ADR-162, and [ROADMAP.md](ROADMAP.md) for the authorized but unaccepted Phase 33 gates.
