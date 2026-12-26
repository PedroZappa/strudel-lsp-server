# strudel-lsp-server 1.8.0

Published on 2026-12-25 from exact tag `v1.8.0` at commit `d48196197769f265a9e62fd25dc070c765de51e3` under ADR-192, ADR-193 and ADR-194 with `pedrozappa` as operator. This is an additive MINOR on top of published `1.7.0` under ADR-063/ADR-065. Published `1.7.0` and earlier releases remain immutable.

## Requirements and pinned versions

- Runtime: Node.js 24 or 26 with npm 11.x, declared in the package `engines` field.
- Validated platforms: Linux x64 with glibc, macOS arm64 and Windows x64. Other parser prebuild platforms remain best-effort until separately validated.
- Supported Strudel snapshot: `1.3.0` core family (`@strudel/core`, `@strudel/pattern`, `@strudel/mini`, `@strudel/transpiler`, `@strudel/tonal`, `@strudel/xen`, `@strudel/draw`, `@strudel/mqtt`, `@strudel/serial`, `@strudel/hydra`), with audio/web packages at `1.4.0`; `@strudel/reference@1.2.2` remains the generated JSDoc source. Strudel version selection remains unexposed.
- Parser: `tree-sitter-strudel@2.2.1` with `tree-sitter@0.25.1`, unchanged from `1.7.0`. No grammar, generated parser or binding source is copied into the package.
- Formatting: exact `strudel-formatter@0.2.0` (upgraded from `0.1.0`), aligning the licence (`AGPL-3.0-or-later`) and parser (`tree-sitter-strudel@2.2.1`) across the installed tree.
- Licence: AGPL-3.0-or-later, matching all pinned Strudel, parser and formatter sources. The already-recorded `hydra-synth@1.4.0` manifest discrepancy (`AGPL` versus bundled AGPL-3.0) is unchanged.
- Development-only supply chain: scoped `overrides` pin `ws@8.23.4` and `@typescript-eslint/typescript-estree` → `minimatch@11.0.23`; `npm audit --json` reports 0 vulnerabilities. Runtime dependencies are unaffected.

## What changed since 1.7.0

- **Full Hydra fact surface (ADR-187)**: completion, hover and signature help now cover all 52 `hydra-synth@1.4.0` GLSL functions — including `gradient()` and `.thresh()` — plus `o0`–`o3`, `s0`–`s3`, `out`, `initHydra`, `clearHydra` and `H`. The separate provenance-tagged layer still resolves by call form, so overlapping member names keep their Strudel Pattern documentation.
- **Upstream web-REPL language facts (ADR-187/188)**: 69 curated offline facts close the name gap against the web REPL, including generators and signals (`signal`, `steady`, `base`, `chooseIn`, `isquare`, `nothing`, `open`, `close`, `secondsPer`, `setDefaultJoin`), scale helpers (`edo`, `edoScale`), REPL globals and shortcut methods (`all`, `setCpm`, `p`, `q`, `p1`–`p9`, `d1`–`d9`, `q1`–`q9`, `piano`) and stepwise/dough methods pinned to upstream commit `23e2663873b3` (`fairShare`, `stepearly`, `steplate`, `withStep`, `dough`, `initDough`, `group`, `voices`, `glide`, `groupmod`, `gmod`). 22 signature overrides, three upstream deprecations and single-argument Euclidean mini-notation documentation align hover and signature help with the web REPL.
- **Curated sample-name facts (ADR-189)**: 1,059 name-only offline sample spellings from pinned AGPL packages and commit-pinned web-REPL JSON maps improve `s("...")` completion and hover. Each entry carries source provenance, exact SHA-256 digests and an explicit non-availability wording; no `unknown-sample` diagnostic is added.
- **Formatter upgrade (ADR-186)**: `strudel-formatter@0.2.0` removes the nested parser `2.0.3` and aligns licensing; well-formed formatting output is unchanged.
- **Audit remediation (ADR-190)**: fixed bare arrow-parameter body analysis, identifier initializers, skipped sub-expression inference, nested assignment planning, mid-word completion and import-path `textEdit` ranges, same-version `didChange` application, unguarded configuration-refresh rejections and unbounded stdin `Content-Length` framing. Semantic analysis now uses cached line indexes instead of linear offset scans (400-statement analysis p50 94.2 → 3.66 ms; 16.7 KB bare completion 19.5 → 1.12 ms). Added workspace directory/root budgets, four advisory benchmark workloads and stricter metadata/provenance tests.
- **Development-only advisory remediation (ADR-191)**: all four dev npm advisories cleared with scoped overrides; direct dependency pins unchanged.
- **Corpus evidence**: `validation/real-corpus.json` records catalog `strudel-1.3.0:ab7c1e9e`, 484 examples, 482 clean parses, the same two accepted upstream parser gaps, 1,803 symbols, 2,165 references, 292 unresolved references, 485 mini-notation arguments and zero range/incremental invariant failures.

## Contract stability

Published `1.7.0` capabilities are not removed or made incompatible. The advertised capability matrix, trigger characters, configuration keys and defaults, seven diagnostic codes and severities, protocol fields and supported platform floor are unchanged. The `%` modulo and `??` nullish-coalescing host-operator gaps remain accepted upstream limitations.

## Install and launch

Install after publication:

```bash
npm install --global strudel-lsp-server@1.8.0
```

Configure the LSP client to launch `strudel-lsp-server` over stdio. For a source checkout, use `npm ci --ignore-scripts`, `npm run build` and `node dist/src/server.js`. Editor-specific configuration stays outside the package.

## Explicit limitations and known issues

- The upstream grammar still rejects `%` modulo and `??` nullish coalescing in host JavaScript expressions; the grammar is not vendored or patched.
- Curated sample names are offline spelling suggestions with provenance, not claims that a sample is loaded in the active session. Upstream web-REPL JSON maps from unlicensed third-party repositories are included strictly as name-only curated metadata with pinned commits and SHA-256 digests; no sample data or audio is vendored.
- Alias variables do not inherit mini-notation parameter positions from their initializer symbol. Global quotas on open documents and cached semantic-token results remain unbounded under hostile clients; recursive AST traversal on adversarial deep nesting is request-guarded but not iterative.
- Upstream-main facts are pinned to commit `23e2663873b3`; `@strudel/reference@1.2.2` still supplies the generated JSDoc snapshot, so some descriptions and parameters rely on curated upstream-commit overrides.

## Verification

Candidate gates executed on Linux x64 with Node `26.15.1` and npm `11.21.3`: `npm run check` (363/363 tests, strict typecheck, ESLint, Prettier, typeref API check), `npm run validate:corpus` (0 invariant failures), `npm run benchmark:check` (20/20 baseline workloads within thresholds plus 6 advisory workloads), `npm run generate:samples -- --check`, `npm audit --json` and `npm audit --omit=dev` (0 vulnerabilities), `npm run verify:package` (clean offline installs, native prebuild load, stdio handshakes) and `npm run verify:release` pre-publication pack/publish dry-run parity.

## Corrections and rollback

`1.8.0` is published from immutable tag `v1.8.0`. Published versions are immutable and corrections require a new version through the same tag-gated workflow; see ADR-045 for the rollback and correction policy.

## Publication record

Published on 2026-12-25 from exact tag `v1.8.0` at commit `d48196197769f265a9e62fd25dc070c765de51e3` with `pedrozappa` as operator via controlled workflow run `51780736997` (publish job `160080863549`) using OIDC trusted publishing in the protected `npm-release` environment. Registry: 198 files, shasum `f967fd4c5ceb13fc200494726f90cab1ac82222b`, integrity `sha512-hopMUTjgLQOTTXsv0/wKuKadFXJRjbXYIDRiMmTicZ5dQXMqRyjppGhRL6ZA7E35Pb5DO4RGsgcn+e/Grx90hQ==`. A clean public-registry install verified 11 signatures and 4 attestations; the SLSA v1 subject digest is `868a4c5138e02d03934d7b2fd3fc0ab8a69d1572518db5d82034623264e2719e5d41732a4728e9a468512fa640ec4df93dbe433b8446b20727f9efc6af1f7485`. ADR-194 records the tag-policy preflight (`72589183`) and full evidence.
