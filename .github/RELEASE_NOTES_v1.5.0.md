Release notes for `strudel-lsp-server@1.5.0`, published on 2026-12-13 from exact tag `v1.5.0` at commit `5ed9a785b98fb17f706e9eb9f440722d274f2039` under ADR-170 and ADR-171 with `pedrozappa` as operator. ADR-169 accepted Phase 34 as an additive MINOR on top of published `1.4.0` under ADR-063, ADR-172 records the exact local tag audit and ADR-173 records the registry, provenance and smoke evidence. `1.4.0` and earlier releases remain available and unchanged.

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

Install:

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

Candidate and publication gates are recorded in `docs/TESTING_STRATEGY.md`: strict TypeScript, ESLint, Prettier, API-documentation check, full tests, corpus validation, package-contents verification and advisory benchmarks. On Linux x64 with Node `26.14.0`, the Phase 34 gate passed; on darwin-arm64 with Node `26.8.2` the exact-commit gate passed 332/332 tests, corpus validation, all 20 benchmark baselines, package/consumer checks and `verify:release` with pack/publish dry-run parity. On Linux x64 with Node `26.13.1`, controlled workflow run `49138012652` repeated the full gate on the immutable tag and published successfully. Only the `completion-medium` advisory baseline changed relative to `1.4.0`. A client-only `minimatch` advisory was advisory for this dispatch under ADR-171; the runtime audit remained blocking.

## Corrections and rollback

npm versions are immutable. If a defect is found after publication, the fix will use a new version through the same tag-gated workflow; the published version will not be replaced. A known-bad version may be deprecated with an npm warning naming the replacement version. Unpublishing is reserved for exceptional security, legal or policy cases because it is irreversible and does not free the version number; it requires explicit operator authorization. See ADR-045 in `docs/DECISIONS.md`.

## Publication record

Published on 2026-12-13 from tag `v1.5.0` at commit `5ed9a785b98fb17f706e9eb9f440722d274f2039` through `.github/workflows/release.yml` under the `npm-release` environment with OIDC trusted publishing and `pedrozappa` as operator. Controlled workflow run `49138012652` completed with validation job `151156172437` and dispatch publish job `151156789090` both successful. `dist-tags.latest` is `1.5.0`, `gitHead` is `5ed9a785b98fb17f706e9eb9f440722d274f2039`, the tarball is 186 files with shasum `960c44d376c55f6abc1e171fc832a0b7dbda7362` and integrity `sha512-wbFTOPQRXxqoJHCv+1A7x2D57k3qhxdo4usEVswp7GsAtJc+b/p58W6x7rE6Kv21954fhwWhGL2uEIRxx/+8lQ==`. A clean public-registry install reported 12 verified signatures and 3 verified attestations; SLSA v1 provenance was verified for ref `refs/tags/v1.5.0`, repository `https://github.com/PedroZappa/strudel-lsp-server` and workflow path `.github/workflows/release.yml`. GitHub release `v1.5.0` was created from the exact tag; `validation/release-1.5.0.json` records the evidence. No local publish, republish, deprecation, unpublish, retag or manual dist-tag change was performed.

## Links

- Package: <https://www.npmjs.com/package/strudel-lsp-server>
- README: <https://github.com/PedroZappa/strudel-lsp-server#readme>
