Published `strudel-lsp-server@1.7.0` on 2026-12-22 from exact tag `v1.7.0` at commit `88bc8cabc4c11479818038b15ed9b31872977e36` under ADR-182, ADR-183 and ADR-185 with `pedrozappa` as operator. This is an additive MINOR on top of published `1.6.0` under ADR-063/ADR-065. Published `1.6.0` and earlier releases remain immutable and unchanged.

## Requirements and pinned versions

- Runtime: Node.js 24 or 26 with npm 11.x, declared in the package `engines` field.
- Validated platforms: Linux x64 with glibc, macOS arm64 and Windows x64. Other parser prebuild platforms remain best-effort until separately validated.
- Supported Strudel snapshot: `1.3.0` core family (`@strudel/core`, `@strudel/pattern`, `@strudel/mini`, `@strudel/transpiler`, `@strudel/tonal`, `@strudel/xen`, `@strudel/draw`, `@strudel/mqtt`, `@strudel/serial`, `@strudel/hydra`), with audio/web packages at `1.4.0`; `@strudel/reference@1.2.2` is the JSDoc source. Strudel version selection remains unexposed.
- Parser: `tree-sitter-strudel@2.2.1` with `tree-sitter@0.25.1`, upgraded from `2.1.1` under ADR-181/ADR-182. The `2.2.1` release declares `AGPL-3.0-or-later` and keeps the `tree-sitter@^0.25.0` peer range and `LANGUAGE_VERSION` 15. No grammar, generated parser or binding source is copied into the package; all six platform prebuilds ship in the parser tarball.
- Formatting: exact `strudel-formatter@0.1.0` from npm, unchanged from `1.6.0`.
- Licence: AGPL-3.0-or-later, matching all pinned Strudel and parser sources. The already-recorded `hydra-synth@1.4.0` manifest discrepancy (`AGPL` versus bundled AGPL-3.0) is unchanged.

## What changed since 1.6.0

- The exact parser pin moves from `tree-sitter-strudel@2.1.1` to `2.2.1` (integrity `sha512-t1GhgoyQPShLK0emqig5SdhCXmnWBccZ1Zwuhh5Ol8k+B2i80oBmlzwcSfLVVEQAAf+uss2soo6y+0qbCvwTWA==`, SHA-1 `f5e6b7188cc82b5d08c3a0bd3d84a4f443657025`). Its licence declaration now agrees with the bundled AGPL-3.0 text and this project's licence.
- Upstream `mini_euclidean` grammar support for sequenced and optional-comma arguments (for example `s("bd(3 5,8 16)")` and `s("bd(3<0 2>,8)")`) parses cleanly. No public node types, token literals, fields, query captures or stable `SyntaxKind` values changed, and the server's recovery-oriented mini AST still makes no runtime `seg` semantics claim.
- Corpus evidence was deliberately regenerated under `2.2.1` with identical facts: `strudel-1.3.0:e760e616`, 484 examples, 482 clean parses, the same two upstream gaps, two error nodes, 1,645 symbols, 329 unresolved references and zero range/incremental invariant failures.

## Contract stability

Published `1.6.0` capabilities are not removed or made incompatible. The advertised capability matrix, trigger characters, configuration keys and defaults, seven diagnostic codes and severities, protocol fields and supported platform floor are unchanged. The `%` modulo and `??` nullish-coalescing host-operator gaps remain accepted upstream limitations.

## Install and launch

Install after publication:

```bash
npm install --global strudel-lsp-server@1.7.0
```

Configure the LSP client to launch `strudel-lsp-server` over stdio. For a source checkout, use `npm ci --ignore-scripts`, `npm run build` and `node dist/src/server.js`. Editor-specific configuration stays outside the package.

## Explicit limitations and known issues

- The upstream grammar still rejects `%` modulo and `??` nullish coalescing in host JavaScript expressions; the grammar is not vendored or patched.
- `@strudel/reference@1.2.2` has no release for the new Strudel API, so descriptions, parameters and return annotations for some newly registered methods are unavailable; those methods use provenance-only or base-name-derived hover text with an explicit fact tier.
- `midi` and `mqtt` Pattern registrations are recovered from explicit source lines because those modules cannot be imported in this Node environment; their names and source lines are recorded.
- Range formatting returns a whole-document edit; narrower edits require a verified diff and are not claimed here.
- On-type formatting and expression reflow remain unsupported and unadvertised.
- Diagnostics stay conservative on incomplete or malformed input. Unknown globals and pattern methods remain informational, and runtime-injected or future-version names can still be unknown.
- Workspace symbols use a bounded `.strudel` file scan, not a persistent index or a cross-file module graph. Rename remains document-scoped and call hierarchy document-local.
- Inlay hints default to off and only report resolved symbols with known Strudel types.
- Documented sound examples are non-authoritative presentation candidates, not a complete sample catalog.
- Runtime extraction establishes only whether a name is a registered Pattern method. It does not supply arity, mini-notation argument positions, validity verdicts or sample completeness.
- The mini-notation AST is recovery-oriented rather than a full Strudel 1.3.0 compiler; note pitch, sample identity, velocity, shuffle and random outcomes remain unmodelled.
- Only stdio is provided and platforms outside the validated matrix are best-effort. Advisory benchmark and RSS observations are local evidence, not editor-latency thresholds or production telemetry.

## Verification

The candidate gate is recorded in `docs/TESTING_STRATEGY.md`: strict TypeScript, ESLint, Prettier, API-documentation check, 340 tests, corpus validation, clean package install and native prebuild load, package-contents verification and advisory benchmarks. On Linux x64 with Node `26.15.1` and `tree-sitter@0.25.1`, `NO_COLOR=1 make ci`, `npm run validate:corpus`, `npm run benchmark:check`, `npm run docs:api:check`, `npm run verify:contents` and `npm run verify:package` passed. No baseline was rewritten. ADR-182 accepts the parser pin upgrade, ADR-183 authorizes the exact release identity and ADR-185 records the publication evidence.

## Corrections and rollback

npm versions are immutable. If a defect is found after publication, the fix will use a new version through the same tag-gated workflow; the published version will not be replaced. A known-bad version may be deprecated with an npm warning naming the replacement version. Unpublishing is reserved for exceptional security, legal or policy cases because it is irreversible and does not free the version number; it requires explicit operator authorization. See ADR-045 in `docs/DECISIONS.md`.

## Publication record

Published on 2026-12-22 from tag `v1.7.0` at commit `88bc8cabc4c11479818038b15ed9b31872977e36` through `.github/workflows/release.yml` under the `npm-release` environment with OIDC trusted publishing and `pedrozappa` as operator. Controlled workflow run `51039891759` attempt 2 passed every validation job and `npm publish --access public` with shasum `8913f69a83585c26a7b8ad39421fc52c8fd346c0`, then failed only the bounded visibility wait after 12 polls; independent confirmation found the version visible at `2026-12-22T11:17:07.278Z` with the same shasum. ADR-184 corrected that workflow wait so future publications do not fail on registry propagation timing. `dist-tags.latest` is `1.7.0`, `gitHead` is `88bc8cabc4c11479818038b15ed9b31872977e36`, the licence is `AGPL-3.0-or-later`, the tarball has 186 files, shasum `8913f69a83585c26a7b8ad39421fc52c8fd346c0` and integrity `sha512-Et82XDdRUgdXsv94AyT/VeqKlYDUHk9niMzW+zG5/2du8kKZu/t7aF4MfdiNXagZJBqBMPVm6cAWvEOmb4mlvg==`. A clean public-registry install reported 12 verified signatures and 3 verified attestations; the SLSA v1 provenance subject digest is `12df365c3751520757b2ff780324ff55ea8a9580d41e4f6788ccd6fb31b9ff676ef24299bbfb7b685e0c7dd88d5da819241a8130f566e9c016bc43a66f89a5be` for ref `refs/tags/v1.7.0`, repository `https://github.com/PedroZappa/strudel-lsp-server` and path `.github/workflows/release.yml`. No local npm publish, republish, deprecation, unpublish, retag or manual dist-tag change was performed.

## Links

- Package: <https://www.npmjs.com/package/strudel-lsp-server>
- README: <https://github.com/PedroZappa/strudel-lsp-server#readme>
