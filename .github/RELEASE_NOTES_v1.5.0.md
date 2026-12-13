Release notes candidate for `strudel-lsp-server@1.5.0`, prepared for tag `v1.5.0` with `pedrozappa` as operator under ADR-169 and ADR-170. This is an additive MINOR on top of published `1.4.0` under ADR-063. The candidate is **not published** by this repository state: no `v1.5.0` tag is pushed and publication is performed separately on the machine holding npm credentials. Published `1.4.0` and earlier releases remain immutable and unchanged.

## Requirements and pinned versions

- Runtime: Node.js 24 or 26 with npm 11.x, declared in the package `engines` field.
- Validated platforms: Linux x64 with glibc, macOS arm64 and Windows x64. Other parser prebuild platforms remain best-effort until separately validated.
- Supported Strudel snapshot: `1.2.6`. `@strudel/reference@1.2.2` remains the pinned JSDoc record source. Twelve additional exact-pinned `@strudel@1.2.6` development packages supply Pattern-registration facts; all 16 metadata sources carry verified version, tarball integrity, `AGPL-3.0-or-later` licence and Codeberg repository provenance (ADR-167). Strudel version selection remains unexposed.
- Parser: `tree-sitter-strudel@2.1.1` with `tree-sitter@0.25.1`, unchanged from `1.4.0`. No grammar, generated parser or binding source is copied into the package.
- Formatting: exact `strudel-formatter@0.1.0` from npm, unchanged from `1.4.0`.
- Licence: AGPL-3.0-only, consistent with the pinned parser and formatter. See the bundled `LICENSE`.

## What changed since 1.4.0

- The language knowledge base covers the complete pinned Strudel 1.2.6 Pattern method inventory. Fifteen packages register methods at runtime; the generated snapshot now contains 1,242 symbols, 960 `patternMethod` facts and 666 tier-tagged runtime records, and the method index serves 1,194 names including aliases (ADR-167).
- `._spectrum()` and the other five public inline visualizers (`._scope()`, `._pianoroll()`, `._punchcard()`, `._spiral()`, `._pitchwheel()`) now provide hover documentation derived from the authoritative base JSDoc and the official inline-visualizer convention.
- Documented methods from previously uninspected packages resolve as Pattern methods, including `.spectrum()`, `.scope()`, `.fscope()`, `.pianoroll()`, `.pick()`, `.scale()`, `.voicing()` and `.csoundm()`. Instance-scoped doclets such as `.struct()`, `.mask()`, `.hush()` and `.fmap()` are indexed too.
- Internal plain-value variants (`._add()`, `._mul()` and similar generated forms) and other runtime methods such as `.fft()` receive explicit provenance-tagged hover facts. Names that do not exist on the pinned prototype, including `._fscope()`, `._sound()` and `._lpf()`, are deliberately not invented; REPL-injected names such as `p`, `q` and `d1`–`d9` are not static facts.
- Method extraction runs in an isolated build-time child process using the ADR-124 resolution-hook path, merged with the runtime facts introduced in `1.4.0`. No Strudel runtime import occurs in the published server and no upstream package is patched. The generated and corpus artifacts were regenerated deliberately.
- The Hydra and Strudel runtime fact layers published in `1.4.0` are preserved and are not merged into the Pattern-method index.

## Contract stability

Published `1.4.0` capabilities are not removed or made incompatible. The advertised capability matrix, trigger characters, configuration keys and defaults, seven diagnostic codes and severities, protocol fields and supported platform floor are unchanged. The new method facts remove false `unknown-pattern-method` findings on valid chains; no diagnostic code is added or renamed. ADR-093's double-quoted-literal-only scale fallback is preserved.

## Install and launch

Install after publication:

```bash
npm install --global strudel-lsp-server@1.5.0
```

Configure the LSP client to launch `strudel-lsp-server` over stdio. For a source checkout, use `npm ci --ignore-scripts`, `npm run build` and `node dist/src/server.js`. Editor-specific configuration stays outside the package.

## Explicit limitations and known issues

- Range formatting returns a whole-document edit; narrower edits require a verified diff and are not claimed here.
- On-type formatting and expression reflow remain unsupported and unadvertised.
- Diagnostics stay conservative on incomplete or malformed input. Unknown globals and pattern methods remain informational, and runtime-injected or future-version names can still be unknown.
- Workspace symbols use a bounded `.strudel` file scan, not a persistent index or a cross-file module graph. Rename remains document-scoped and call hierarchy document-local.
- Inlay hints default to off and only report resolved symbols with known Strudel types.
- The pinned corpus still exposes two accepted upstream `tree-sitter-strudel@2.1.1` grammar gaps: `%` modulo in JavaScript expressions and `??` nullish coalescing. The grammar is not vendored or patched.
- Documented sound examples are non-authoritative presentation candidates, not a complete sample catalog.
- Runtime extraction establishes only whether a name is a registered Pattern method. It does not supply arity, mini-notation argument positions, validity verdicts or sample completeness; those remain derived from pinned authoritative records.
- The mini-notation AST is recovery-oriented rather than a full Strudel 1.2.6 compiler; note pitch, sample identity, velocity, shuffle and random outcomes remain unmodelled.
- Only stdio is provided and platforms outside the validated matrix are best-effort. Advisory benchmark and RSS observations are local evidence, not editor-latency thresholds or production telemetry.

## Verification

The candidate gate is recorded in `docs/TESTING_STRATEGY.md`: strict TypeScript, ESLint, Prettier, API-documentation check, full tests, corpus validation, package-contents verification and advisory benchmarks. On Linux x64 with Node `26.14.0`, `npm run check`, `npm run validate:corpus`, `npm run docs:api:check`, `npm run benchmark:check` and `npm run verify:contents` passed after the merged catalog regeneration. Only the `completion-medium` advisory baseline changed relative to `1.4.0`; the other committed workload values and advisory entries are unchanged. ADR-169 accepts Phase 34 and ADR-170 authorizes the exact release identity. `verify:release`, tag creation and publication are deliberately left to the machine that holds the npm credentials.

## Corrections and rollback

npm versions are immutable. If a defect is found after publication, the fix will use a new version through the same tag-gated workflow; the published version will not be replaced. A known-bad version may be deprecated with an npm warning naming the replacement version. Unpublishing is reserved for exceptional security, legal or policy cases because it is irreversible and does not free the version number; it requires explicit operator authorization. See ADR-045 in `docs/DECISIONS.md`.

## Links

- Package: <https://www.npmjs.com/package/strudel-lsp-server>
- README: <https://github.com/PedroZappa/strudel-lsp-server#readme>
