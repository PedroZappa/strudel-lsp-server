Published `strudel-lsp-server@1.6.0` from tag `v1.6.0` at commit `ed0e61f1a669b863ac3842e87422189833259b7d` with `pedrozappa` as operator under ADR-177, ADR-178 and ADR-179. This is an additive MINOR on top of published `1.5.0` under ADR-063. Publication used the controlled OIDC workflow in `.github/workflows/release.yml`; exact registry, provenance and smoke evidence are in ADR-180. Published `1.5.0` and earlier releases remain immutable and unchanged.

## Requirements and pinned versions

- Runtime: Node.js 24 or 26 with npm 11.x, declared in the package `engines` field.
- Validated platforms: Linux x64 with glibc, macOS arm64 and Windows x64. Other parser prebuild platforms remain best-effort until separately validated.
- Supported Strudel snapshot: `1.3.0` core family (`@strudel/core`, `@strudel/pattern`, `@strudel/mini`, `@strudel/transpiler`, `@strudel/tonal`, `@strudel/xen`, `@strudel/draw`, `@strudel/mqtt`, `@strudel/serial`, `@strudel/hydra`), with audio/web packages (`webaudio`, `midi`, `osc`, `soundfonts`, `csound`, `codemirror`, `web`, `repl`) at `1.4.0`. `@strudel/reference@1.2.2` is still the JSDoc source; no newer reference release exists (ADR-175). Strudel version selection remains unexposed.
- Parser: `tree-sitter-strudel@2.1.1` with `tree-sitter@0.25.1`, unchanged from `1.5.0`. No grammar, generated parser or binding source is copied into the package.
- Formatting: exact `strudel-formatter@0.1.0` from npm, unchanged from `1.5.0`.
- Licence: AGPL-3.0-or-later for this project and all pinned Strudel sources. The already-recorded `hydra-synth@1.4.0` manifest discrepancy (`AGPL` versus bundled AGPL-3.0) is unchanged.

## What changed since 1.5.0

- Metadata pins move to the Strudel 1.3.0/1.4.0 family. Nineteen metadata sources carry verified version, tarball integrity, AGPL-3.0-or-later licence and Codeberg provenance; the generated snapshot is `strudel-1.3.0` with 1,301 records.
- The build-time extractor handles the `@strudel/pattern@1.3.0` split: both `@strudel/core` and `@strudel/pattern` source entry points are rewritten, `@kabelsalat/web` is rewritten only when installed, and browser-only registrations are recovered from explicit source lines. No Strudel package is imported or executed by the published server.
- Pattern-method intelligence covers 62 new runtime registrations, including `onSchedule`, `cycleStruct`, `flux`, `fTranspose`, `stackCut`, `superdirt`, `print` and the new inline widget `_print`. Methods removed from the runtime, such as `_density`, `_log2`, `delayspeed`, `dough` and `supradough`, are no longer indexed.
- Hydra fact provenance moves to `@strudel/hydra@1.3.0` with no fact-surface change. Strudel runtime facts move to repl/web `1.4.0`, correct the `s_polymeter` alias line to `dist/index.mjs:2826` and add `_print`.
- Corpus evidence was deliberately regenerated to `strudel-1.3.0:e760e616`: 1,645 symbols, 2,031 references (329 unresolved) and 473 mini-notation arguments, with parser facts and all range/incremental invariants unchanged.

## Contract stability

Published `1.5.0` capabilities are not removed or made incompatible. The advertised capability matrix, trigger characters, configuration keys and defaults, seven diagnostic codes and severities, protocol fields and supported platform floor are unchanged. The new method facts remove false `unknown-pattern-method` findings on valid chains; no diagnostic code is added or renamed. ADR-093's double-quoted-literal-only scale fallback is preserved.

## Install and launch

Install:

```bash
npm install --global strudel-lsp-server@1.6.0
```

Configure the LSP client to launch `strudel-lsp-server` over stdio. For a source checkout, use `npm ci --ignore-scripts`, `npm run build` and `node dist/src/server.js`. Editor-specific configuration stays outside the package.

## Explicit limitations and known issues

- `@strudel/reference@1.2.2` has no release for the new API, so descriptions, parameters and return annotations for some newly registered methods are unavailable; those methods use provenance-only or base-name-derived hover text with an explicit fact tier.
- `midi` and `mqtt` Pattern registrations are recovered from explicit source lines because those modules cannot be imported in this Node environment; their names and source lines are recorded.
- Range formatting returns a whole-document edit; narrower edits require a verified diff and are not claimed here.
- On-type formatting and expression reflow remain unsupported and unadvertised.
- Diagnostics stay conservative on incomplete or malformed input. Unknown globals and pattern methods remain informational, and runtime-injected or future-version names can still be unknown.
- Workspace symbols use a bounded `.strudel` file scan, not a persistent index or a cross-file module graph. Rename remains document-scoped and call hierarchy document-local.
- Inlay hints default to off and only report resolved symbols with known Strudel types.
- The pinned corpus still exposes two accepted upstream `tree-sitter-strudel@2.1.1` grammar gaps: `%` modulo in JavaScript expressions and `??` nullish coalescing. The grammar is not vendored or patched.
- Documented sound examples are non-authoritative presentation candidates, not a complete sample catalog.
- Runtime extraction establishes only whether a name is a registered Pattern method. It does not supply arity, mini-notation argument positions, validity verdicts or sample completeness.
- The mini-notation AST is recovery-oriented rather than a full Strudel 1.3.0 compiler; note pitch, sample identity, velocity, shuffle and random outcomes remain unmodelled.
- Only stdio is provided and platforms outside the validated matrix are best-effort. Advisory benchmark and RSS observations are local evidence, not editor-latency thresholds or production telemetry.

## Verification

The release gate is recorded in `docs/TESTING_STRATEGY.md`: strict TypeScript, ESLint, Prettier, API-documentation check, 337 tests, corpus validation, package-contents verification and advisory benchmarks. `NO_COLOR=1 make ci`, `npm run validate:corpus`, `npm run benchmark:check` and `npm run verify:contents` passed on the exact release commit with Node `v26.8.2`; no baseline was rewritten. ADR-177 accepts Phase 35, ADR-178 selects the exact release identity and ADR-179 authorizes publication. `RELEASE_TAG=v1.6.0 RELEASE_OPERATOR=pedrozappa npm run verify:release` passed pack/publish dry-run parity, and ADR-180 records the published artifact, provenance and clean-install evidence.

## Corrections and rollback

npm versions are immutable. If a defect is found after publication, the fix will use a new version through the same tag-gated workflow; the published version will not be replaced. A known-bad version may be deprecated with an npm warning naming the replacement version. Unpublishing is reserved for exceptional security, legal or policy cases because it is irreversible and does not free the version number; it requires explicit operator authorization. See ADR-045 in `docs/DECISIONS.md`.

## Links

- Package: <https://www.npmjs.com/package/strudel-lsp-server>
- README: <https://github.com/PedroZappa/strudel-lsp-server#readme>
