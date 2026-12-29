# Decisions

Status: decision record for the re-implementation. Resolved decisions are authoritative unless explicitly reopened or superseded; ADR-021 records the Phase 6 deferred-item completion, ADR-022 records Phase 7 quick fixes, ADR-023 records document-scoped rename, ADR-024 records document symbols, ADR-025 records semantic tokens, ADR-026 records conservative formatting, ADR-027 records prototype client dependency remediation, ADR-028 records inline-constant refactoring, ADR-029 records bounded on-demand workspace symbols, ADR-030 records the Phase 8 performance baseline and advisory check, ADR-031 records Phase 9 local packaging verification, ADR-032 records the AGPL-3.0-only project licence decision, ADR-033 records the `0.1.0` release identity and SemVer policy, ADR-034 records the deferred user configuration boundary, ADR-035 records the `0.1.0` supported runtime and OS matrix, ADR-036 records the Phase 11 clean-install validation design, ADR-037 records the real documentation corpus validation design, ADR-038 records the Phase 11 protocol robustness review and transport behaviour, ADR-039 records the npm namespace and publication access review, ADR-040 records the Phase 12 licensing and provenance sign-off, ADR-041 records the Phase 12 dependency and secret audit, ADR-042 records the controlled release workflow design, ADR-043 records the publish/pack dry-run comparison, ADR-044 records the changelog and GitHub release notes preparation, ADR-045 records the rollback and correction policy, ADR-046 records the post-publication smoke plan, ADR-047 records the Phase 13 release authorization, ADR-048 records the Phase 13 gate confirmation, ADR-049 records the first-publish bootstrap exception, ADR-050 records the Phase 13 publication evidence and provenance limitation, ADR-051 records the proposed `0.2.0` scope and deferred work, ADR-052 records the focused diagnostics configuration contract, ADR-053 records the workspace-symbol filesystem boundary, ADR-054 records the clean consumer install and `.npmrc` removal, ADR-055 records hermetic npm cache handling for package verification, ADR-056 records the bounded soak/lifecycle test design, ADR-057 records the separate advisory installed-binary benchmark, ADR-058 records the independent editor-client smoke evidence, ADR-059 records the `0.2.0` release-preparation authorization, ADR-060 records the exact Phase 15 publication authorization, ADR-061 records the Phase 15 publication and smoke evidence, ADR-062 records publication-state-aware release verification, ADR-063 records the initial v1 stability charter and its Phase 26 frozen-baseline amendment, ADR-064 records the Phase 17 package, support and SBOM decisions, ADR-065 records the Phase 18 parser, metadata and platform compatibility closure, ADR-066 records the exact Phase 19 publication authorization, and ADR-067 records the completed `0.3.0` publication and smoke evidence, ADR-068 records the Phase 20 semantic-depth and additive-signature decisions, ADR-069 records the Phase 21 additive mini-notation recovery AST, ADR-070 records the bounded registry-visibility wait, ADR-071 records the exact Phase 22 publication authorization, ADR-072 records the completed `0.4.0` publication and smoke evidence, ADR-073 records the Phase 23 editor-ergonomics capability contract, ADR-074 records the Phase 24 scale, timing and advisory-threshold contract, and ADR-075 records the exact Phase 25 publication authorization, and ADR-076 records the completed publication and smoke evidence; ADR-077 records the v1 scope amendment and post-v1 roadmap, ADR-078 records the Phase 26 compatibility-matrix consumer verification scope, ADR-079 records the Phase 26 candidate audit evidence, ADR-080 confirms the Phase 26 package, support and performance policy, ADR-081 records the candidate changelog and release-note preparation, ADR-082 re-freezes the final `v1.0.0` capability matrix with all four ADR-077 additions advertised, ADR-083 records the exact local `v1.0.0` candidate audit, ADR-084 authorizes the exact `v1.0.0` controlled publication, and ADR-085 records its controlled publication and smoke evidence, and ADR-086 records the TypeDoc API-reference integration, while ADR-131 records its replacement by typeref and removal of the ADR-089 backport; ADR-135 records provenance-backed documented sound examples as completion and hover facts only; ADR-136 authorizes the exact `v1.1.0` release candidate and controlled publication scope; ADR-139 records the working-tree formatter adoption, ADR-140 replaces its interim local dependency with exact `strudel-formatter@0.1.0`, and ADR-141 pins `tree-sitter-strudel@2.1.0` with a compatibility projection, and ADR-142 authorizes the exact `v1.2.0` controlled release candidate, with ADR-143 recording its exact local tag audit, and ADR-144 recording the completed `1.2.0` publication, provenance and visibility-race evidence, with ADR-145 recording the post-publication development-only `cross-spawn` lockfile remediation, and ADR-146 authorizing the exact `v1.2.1` documentation PATCH candidate, with ADR-147 recording its exact local tag audit and tag policy, and ADR-148 recording the completed `1.2.1` publication and verification evidence, with ADR-149 recording research-only project-scoped rename gates. ADR-150 records runtime-registered Pattern-method metadata as a post-publication correctness fix, and ADR-151 authorizes the exact `1.3.0` candidate that carries it. ADR-152 upgrades the working-tree parser pin to `2.1.1` to resolve CI corpus drift, and ADR-153 authorizes the exact `v1.3.0` controlled publication, with ADR-154 recording its exact local tag audit, and ADR-155 recording the completed publication and smoke evidence. ADR-156 records the research and recommendation for Hydra-aware language facts for `.strudel` files, ADR-157 records their implementation contract, ADR-158 authorizes Phase 32 implementation, validation and release-preparation work only, ADR-159 amends the Phase 32 fact surface and unknown-name diagnostic behaviour, ADR-160 accepts Phase 32 as an additive MINOR increment without authorizing a release, ADR-161 records the evidence and design contract for chained method resolution and runtime-injected names, and ADR-162 authorizes Phase 33 implementation, validation and release-preparation work only, while ADR-163 accepts Phases 32 and 33 as an additive MINOR and records release-preparation documentation without selecting a version or publication, and ADR-164 authorizes the exact `v1.4.0` candidate and controlled publication with `pedrozappa` as operator, while ADR-165 records the exact local tag audit and ADR-166 records the completed `v1.4.0` publication and smoke evidence. ADR-167 records the complete pinned Pattern method inventory, ADR-168 authorizes Phase 34, ADR-169 accepts Phase 34 and ADR-170 selects the exact `1.5.0` candidate without publishing it. ADR-171 authorizes the controlled `v1.5.0` publication with a scoped prototype-client audit exception; ADR-172 records the exact candidate audit, ADR-173 records the publication evidence and ADR-174 records a post-publication, development-only client lockfile remediation that does not change the published package. ADR-175 selects the Strudel 1.3.0/1.4.0 metadata family, ADR-176 authorizes Phase 35 implementation and validation, ADR-177 accepts Phase 35, ADR-178 selects the exact `1.6.0` / `v1.6.0` candidate without publishing it, and ADR-179 authorizes the exact `v1.6.0` controlled publication from this machine with a dev-only client lockfile remediation, while ADR-180 records the completed publication evidence. ADR-181 upgrades the parser pin to `tree-sitter-strudel@2.2.1`, ADR-182 accepts that upgrade, and ADR-183 selects the exact `1.7.0` / `v1.7.0` candidate, and ADR-184 fixes the post-publish visibility-wait timeout in the release workflow, and ADR-185 records the completed `1.7.0` publication evidence, and ADR-186 upgrades the pinned formatter to `strudel-formatter@0.2.0` in the working tree. ADR-187 records the complete web-REPL language-fact sweep, the full `hydra-synth@1.4.0` fact surface and the curated upstream-commit Strudel fact layer; ADR-188 records the curated signature and deprecation precision overrides; ADR-189 records the offline, name-only curated sample-name layer; ADR-190 records the full-repo audit remediation; ADR-191 records the scoped dev-dependency advisory remediation; ADR-192 accepts Phases 37–41 and selects the exact `1.8.0` release candidate; ADR-193 authorizes the exact `1.8.0` candidate commit and branch push; ADR-194 records the completed `v1.8.0` publication and ADR-125 tag-policy preflight.

Reading historical ADRs: decisions recorded before ADR-060 are point-in-time records. Statements such as “unreleased”, “no publish authorized”, “no package has been published”, old registry observations and older test counts describe the state when the decision was made and are not current release claims. Current publication state is recorded in ADR-173 (`1.5.0`), with earlier records including ADR-144 (`1.2.0`), current release authorization in ADR-084 for published `1.0.0`, ADR-136 for `1.1.0`, ADR-142 for `1.2.0`, ADR-164 for `1.4.0` and ADR-171/ADR-173 for `1.5.0`, current planning state in ADR-077, ADR-078, ADR-082, ADR-083, ADR-099, ADR-100, ADR-101, ADR-102, ADR-103, ADR-104, ADR-105, ADR-106, ADR-107, ADR-108 and ADR-109, ADR-156, ADR-157, ADR-158, ADR-159, ADR-160, ADR-161, ADR-162, ADR-163, ADR-164, ADR-165, ADR-166, ADR-175 and ADR-176 and the status heading of `docs/ROADMAP.md`; completed phases and their evidence are preserved in `docs/ROADMAP_ARCHIVE.md`, so historical references to earlier roadmap phase records resolve there. ADR-050 records the first-publish provenance limitation.

## ADR-001 — Clean-slate re-implementation

Status: accepted by `AGENTS.md`.

The existing repository implementation is an experimental prototype, not an architectural foundation. Implementation code, structure, dependencies, build configuration and tests may be replaced. Prototype architecture and behaviour are not preserved merely for compatibility.

Rationale: `AGENTS.md` section 1 explicitly authorises this and requires the approved architecture and specifications to guide the work.

## ADR-002 — Documentation as source of truth

Status: accepted.

Detailed requirements live in the ten documents under `docs/`; `AGENTS.md` defines agent behaviour and development rules. Conflicts are identified and resolved explicitly rather than by selecting a convenient interpretation.

## ADR-003 — Parser licence (historical 1.1.8 decision)

Status: superseded by ADR-032 on 2026-11-27; retained as evidence for the earlier decision.

Historical decision: treat **MIT** as the authoritative licence for the 1.1.8-era parser packages. This was based on the MIT metadata in the published npm packages and in both repositories' `package.json` files, together with the user's confirmation. It does not govern the adopted `tree-sitter-strudel@2.0.2` dependency or the published server.

Verified source facts:

- `PedroZappa/tree-sitter-strdl` and `joshuadanpeterson/tree-sitter-strdl` both contain AGPL-3.0 `LICENSE` files.
- Both repositories' `package.json` files declare MIT.
- npm declares MIT for `tree-sitter-strdl@1.1.8` and `1.3.4`.
- The upstream `LICENSE` was changed to AGPL-3.0 in a signed 2025-07-29 commit by the repository owner.
- `joshuadanpeterson/tree-sitter-strdl` is a fork of `PedroZappa/tree-sitter-strdl`.
- No public issue or pull-request comment was found that resolves the licence contradiction.

Consequences:

- The AGPL `LICENSE` files contradicted the historical MIT metadata. The user planned an owner-owned upstream correction; no issue or pull request was opened, and no action was taken against the fork. That plan is no longer a release gate.
- The exact parser package and runtime are pinned in ADR-013, and compatibility validation passed.
- The already-published `tree-sitter-strudel@1.1.8` npm tarball contains an AGPL `LICENSE`. The 2.0.2 metadata and licence are consistent, which prompted the re-evaluation recorded in ADR-032.

## ADR-004 — Complete `AGENTS.md` section 9

Status: resolved on 2026-11-25.

The user approved drafting the missing section 9. A full "Testing and Verification" section was appended to `AGENTS.md`, covering test scope, separate suites, live-coding fixtures, regression tests, validation gates, honest reporting and benchmark percentiles. `docs/TESTING_STRATEGY.md` is now authoritative rather than provisional.

## ADR-005 — Editor-agnostic stdio npm server

Status: accepted by `AGENTS.md`.

The server is an npm package using standard LSP over stdio as the primary transport. Individual editors are not architectural requirements. Editor-specific clients, configuration and examples remain separate from the core.

## ADR-006 — No general JavaScript/TypeScript compiler

Status: accepted by `AGENTS.md`.

Implement Strudel-specific semantics and only the JavaScript interoperability needed by the language. A complete JS/TS compiler or type checker is out of scope.

## ADR-007 — Semantic engine independent of Tree-sitter

Status: accepted by `AGENTS.md`.

The parser is the syntax layer only. Semantic engine interfaces must not depend on Tree-sitter APIs, allowing future parser or grammar evolution.

## ADR-008 — Test tooling

Status: accepted on 2026-11-25.

The selected baseline is Node's built-in `node:test` runner over compiled ESM JavaScript, with the TypeScript compiler producing test output. This avoids a separate test-framework dependency while still supporting module, protocol and subprocess tests.

Vitest remains a documented alternative if richer ergonomics become necessary. Phase 2 added the first stdio transport smoke test, Phase 4 added the semantic engine suite, Phase 5 added the metadata-generation and language-database suite, and Phase 6 added the language-feature suite and expanded the stdio test into an end-to-end capability integration test.

## ADR-009 — Repository licence metadata

Status: resolved on 2026-11-25; licence identifier amended by ADR-032 on 2026-11-27.

Root `LICENSE` previously carried the Microsoft MIT template notice while manifests identified `Zedro`. It was corrected to MIT with `Copyright (c) 2025-present Zedro`; ADR-032 now replaces the MIT identifier with AGPL-3.0-only while retaining that copyright notice. Repository identity, Git history and ownership information remain preserved.

## ADR-010 — Measured performance targets

Status: accepted by `AGENTS.md`; targets pending measurement.

Performance targets are derived from representative workloads and documented p50/p95/p99 measurements. Arbitrary thresholds are not invented.

## ADR-011 — Scaffold dependency installation

Status: completed on 2026-11-25.

The user explicitly approved installing scaffold dependencies. The root `package.json` was updated to pin the selected toolchain and LSP runtime libraries, and `npm install --ignore-scripts` succeeded. `package-lock.json` was regenerated.

Installed dependencies:

- Runtime: `vscode-languageserver@11.0.1`, `vscode-languageserver-textdocument@1.0.16`
- Development: `@eslint/js@9.33.0`, `@stylistic/eslint-plugin@2.13.0`, `@types/node@26.6.10`, `eslint@9.33.0`, `prettier@3.10.1`, `typescript@6.0.3`, `typescript-eslint@8.74.0`

`@stylistic/eslint-plugin` is retained because the existing ESLint configuration imports it. Prototype source files were not removed. Parser and Tree-sitter runtime dependencies were added later under ADR-013; Strudel metadata sources were added under ADR-014.

`npm audit --omit=dev` reported zero runtime vulnerabilities. The initial full audit found six development-only advisories in transitive tooling packages; ADR-015 records their remediation. Both audits now report zero vulnerabilities.

Current lint, type-check and prototype test failures are pre-existing scaffold issues and are recorded with exact commands in `docs/TESTING_STRATEGY.md`. Prototype sources were not modified to make them pass.

## ADR-012 — TypeScript and ESLint version compatibility

Status: accepted on 2026-11-25.

TypeScript is pinned to `6.0.3` rather than the latest `7.0.2` because `typescript-eslint@8.74.0` declares a peer range of `>=4.8.4 <6.1.0`. ESLint is pinned to `9.33.0` alongside `@eslint/js@9.33.0` to maintain a mutually compatible peer set with `typescript-eslint@8.74.0`.

This is a deliberate compatibility choice, not a rejection of future upgrades. Revisit when `typescript-eslint` supports TypeScript 7.

## ADR-013 — Parser version and runtime

Status: accepted on 2026-11-25; upgraded to 2.0.2 on 2026-11-26 by user direction.

Decision: pin `tree-sitter-strudel@2.0.2` from `PedroZappa/tree-sitter-strdl` and `tree-sitter@0.25.1`.

Rationale:

- `tree-sitter-strudel` is the npm package whose repository field points to the parser project named in `AGENTS.md`. Version 2.0.2 is now the adopted version.
- The 1.1.8 candidate was originally selected because it had prebuilt native bindings and a WASM artifact, while `tree-sitter-strdl@1.3.4` pointed to a fork without prebuilds. The user directed the 2.0.2 upgrade, which retains the same repository and adds prebuilds and WASM.
- The 2.0.2 grammar is a major rewrite with JavaScript-like node names; the adapter's stable contracts absorbed the change without affecting other layers.

Compatibility finding:

- 1.1.8 declared `peerOptional tree-sitter: ^0.22.4` but used `LANGUAGE_VERSION 15` metadata and failed with `tree-sitter@0.22.4`. Runtime 0.25.1 was required.
- 2.0.2 declares `tree-sitter ^0.25.0`, which matches the pinned `tree-sitter@0.25.1`. The stale-peer workaround is no longer specific to the parser.
- Both versions parse successfully with `tree-sitter@0.25.1`, including incremental reparsing and malformed-input recovery.

Consequences:

- `.npmrc` originally set `legacy-peer-deps=true` as a general workaround. The parser-specific rationale no longer applied; ADR-054 removes the file after compatibility was demonstrated without it.
- Phase 3 parser integration tests validate loading, parse structure, non-ASCII ranges, incremental edits and malformed-input recovery with 2.0.2. Results are recorded in `docs/PARSER_INTEGRATION.md`.
- 2.0.2 declares `AGPL-3.0-only` consistently in both `package.json` and its bundled `LICENSE`. The earlier MIT-authoritative decision applied only to 1.1.8 metadata and was superseded by ADR-032 for the adopted parser.

## ADR-014 — Strudel metadata source versions

Status: accepted on 2026-11-25.

Decision: pin these exact development dependencies as authoritative metadata inputs:

- `@strudel/reference@1.2.2`
- `@strudel/core@1.2.6`
- `@strudel/mini@1.2.6`
- `@strudel/transpiler@1.2.6`

Rationale:

- `@strudel/reference` is the headless package explicitly documented as containing metadata for all documented Strudel functions.
- The `1.2.6` core/mini/transpiler versions are a coherent set from the same Strudel repository and match the current latest `@strudel/core` release.
- All four packages come from `git+https://codeberg.org/uzu/strudel.git` and declare `AGPL-3.0-or-later`; this provenance and licence must be recorded with generated metadata.

Pinned package provenance:

| Package               | Version | Tarball                                                                 | Integrity                                                                                         |
| --------------------- | ------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `@strudel/reference`  | 1.2.2   | `https://registry.npmjs.org/@strudel/reference/-/reference-1.2.2.tgz`   | `sha512-1zJwv4U2NVWhw/T2fDL6XJjSKi8ltetw9qX79Lum51g7x0CX1naf6imbkdBzS7QKYyKnUYyHCtxsgFIKyGyiDg==` |
| `@strudel/core`       | 1.2.6   | `https://registry.npmjs.org/@strudel/core/-/core-1.2.6.tgz`             | `sha512-FA5Kxv3U+UhNRLIeuEpXck2o2J5AjHZbkAdSAK9Q2N3Az1G9Vnc+bXXfgDFyY3yRH9mXXQvTerz8jr876pGGng==` |
| `@strudel/mini`       | 1.2.6   | `https://registry.npmjs.org/@strudel/mini/-/mini-1.2.6.tgz`             | `sha512-I5GFPLHI3TPcJuD2RdDcurA+lTogaSQ0TB+EimKTgEtSAbU6ZMEkSUOXZIFO5eaAcJcMucgKaBcmTKpD4oZjPA==` |
| `@strudel/transpiler` | 1.2.6   | `https://registry.npmjs.org/@strudel/transpiler/-/transpiler-1.2.6.tgz` | `sha512-NzmyQDS4BqjafOPzHGFowxILDx3ZRAPD47YszxNaPB7PggMA2rMo9t3rLz80G0GxA0ZAyMbVMR3px9jDWnJ5hg==` |

Validation:

- Importing `@strudel/reference` exposes `reference.docs`, an array of 577 JSDoc records with fields such as `name`, `longname`, `kind`, `params`, `examples` and `description`.
- Direct Node ESM imports of `@strudel/core`, `@strudel/mini` and `@strudel/transpiler` fail because their transitive `@kabelsalat/web@0.4.1` package points `main` at a browser IIFE without Node-discoverable named exports. These packages are therefore pinned as source/integrity inputs, not as directly importable runtime modules.
- Generated metadata extraction must use the pinned package files or a bundler-aware process until upstream packaging supports direct Node ESM import. Phase 5 satisfies this with `scripts/generate-metadata.mjs`, which imports only `@strudel/reference` and records the other three packages as integrity inputs.

## ADR-015 — Development dependency advisory remediation

Status: completed on 2026-11-25.

Decision: run `npm audit fix --ignore-scripts` to patch the six development-only advisories without changing direct dependency versions.

The advisories all came from transitive ESLint/tooling dependencies: `@humanfs/node`, `ajv`, `brace-expansion`, `flatted`, `js-yaml` and `minimatch`. `npm audit --omit=dev` had already reported zero runtime vulnerabilities.

Resulting patched versions:

| Package           | Previous | Patched |
| ----------------- | -------- | ------- |
| `@humanfs/node`   | 0.16.6   | 0.16.8  |
| `@humanfs/core`   | 0.19.1   | 0.19.2  |
| `ajv`             | 6.12.6   | 6.15.0  |
| `brace-expansion` | 1.1.12   | 1.1.22  |
| `flatted`         | 3.3.3    | 3.4.4   |
| `js-yaml`         | 4.1.0    | 4.3.2   |
| `minimatch`       | 3.1.2    | 3.1.5   |

`npm audit` and `npm audit --omit=dev` both report zero vulnerabilities. A subsequent `npm install --ignore-scripts` remains clean, and all fifteen direct dependency versions are unchanged. The separate `tree-sitter` peer-range override in ADR-013 remains in force; a full-tree `npm ls --all` reports that stale peer mismatch as expected.

## ADR-016 — Single-package server scaffold

Status: accepted on 2026-11-26.

Decision: the repository root is now the npm package `strudel-lsp-server`. It is ESM, strictly typed, and exposes an executable stdio LSP entry point at `dist/src/server.js`. Source and tests live under `src/` and `test/`; prototype `client/`, `server/`, `dist/` and editor-specific files are excluded from build, lint, format and test scopes. `@stylistic/eslint-plugin` remains a development dependency because the ESLint configuration uses it.

The server entry point explicitly uses `process.stdin`/`process.stdout`. Phase 2 initially advertised only `textDocumentSync: None` to avoid claiming unimplemented features; Phase 6 replaced this with incremental sync and the verified core capabilities described in ADR-020. A stdio integration test verifies that contract. The benchmark script is a runner placeholder; Phase 8 establishes workloads and measured p50/p95/p99 targets.

Consequences:

- Prototype sources and the six tracked files modified before preparation remain untouched.
- A `Makefile` provides the canonical developer and agent entry point, with targets that delegate to the authoritative root npm scripts.
- Pre-existing root `README.md` still describes the prototype and is not authoritative for the npm package; packaging documentation is revisited in Phase 9.
- `npm ci --ignore-scripts`, audits, typecheck, lint, format verification, tests and the combined `npm run check` gate pass. The documented ADR-013 parser peer-range warning remains expected.

## ADR-017 — Parser-independent syntax adapter

Status: accepted on 2026-11-26.

Decision: `src/syntax/` wraps the pinned Tree-sitter adapter behind a parser-independent contract. The native tree is retained in a `WeakMap` keyed by the returned `SyntaxDocument`; other layers receive only `SyntaxNode`, `SyntaxRange` and `SyntaxKind` values.

Rationale:

- ADR-007 requires semantic interfaces to remain independent of Tree-sitter APIs. Parser-specific node names are confined to `kinds.ts`, so grammar changes require adapter updates only. This was exercised by the 1.1.8 → 2.0.2 major grammar rewrite: only `kinds.ts`, `types.ts` and parser tests changed.
- The pinned Node binding reports node indices and edit positions in UTF-16 code units, which match LSP character offsets. `textCoordinates.ts` derives positions directly from document text rather than parser-specific point values; this was verified against source containing non-ASCII characters.
- WeakMap keying avoids retaining stale native trees when a document is superseded while still enabling incremental `update` calls.

Consequences:

- Parser integration tests under `test/parser/` import only the stable `SyntaxAdapter` contract, never Tree-sitter APIs. They run independently via `npm run test:parser`.
- `update` falls back to a full parse when no native tree is associated with the previous document or when edits are empty but text changed. This is a correctness fallback, not a performance claim.
- Grammar/parser/bindings are consumed as npm dependencies only; none are copied into this repository.

## ADR-018 — Phase 4 semantic model boundaries

Status: accepted on 2026-11-27.

Decision: the semantic engine consumes the stable `SyntaxDocument` contract and exposes its own `SemanticDocument`, `SemanticCatalog`, `SemanticEngine` and cancellation contracts. It does not import Tree-sitter APIs, and semantic tests hand-build syntax fixtures rather than invoking the parser adapter.

Strudel-specific knowledge is injected as a `SemanticCatalog`; no authoritative function, method or sample list is hardcoded in Phase 4. Pattern constructors, pattern methods and mini-notation argument positions come from catalog entries, so the Phase 5 language database can supply versioned metadata without rewriting the engine.

Incremental analysis reuses unchanged top-level statements by stable content key and shifts their ranges after edits. A change to the global declaration signature forces a conservative full rebuild, preventing stale global binding types. Cancellation is cooperative and checked at analysis boundaries; a cancelled analysis is never cached.

Mini-notation initially used a flattened context model: the engine recorded string ranges, owner names and `MiniNotationPattern` inference. A richer token submodel was deferred to Phase 6 after language-feature requirements were validated and is recorded in ADR-021.

Rationale: these boundaries satisfy ADR-007, keep the Phase 4 scope to semantics rather than metadata generation or LSP features, and make correctness under live edits more important than maximum reuse granularity. The reuse strategy is deliberately coarse until Phase 8 measurements justify finer invalidation.

Consequences:

- Semantic engine tests are independent of parser/grammar tests and do not import Tree-sitter APIs.
- Phase 5 must produce a `SemanticCatalog` implementation or adapter.
- Phase 6 feature providers must treat `Unknown` and unresolved references as uncertainty, not as diagnostics by default.
- `Boolean` and `SampleName` are part of the type model but have limited inference until metadata and expression coverage expand.

## ADR-019 — Reproducible language database

Status: accepted on 2026-11-27.

Decision: `src/languageDatabase/` owns a committed, versioned metadata snapshot generated from the pinned inputs in ADR-014. `scripts/generate-metadata.mjs` validates package versions, tarball integrity, licences and repository provenance, transforms `reference.docs` into deterministic TypeScript, and excludes machine-specific path data. The snapshot records origin, version and licence for all four Strudel packages.

Metadata is layered:

- Generated records provide documented names, kinds, scopes, parameters, returns, descriptions, examples and conservative `StrudelTypeKind` values.
- Manual entries in `manual.ts` supply curated return types and mini-notation argument positions for common pattern constructors and controls, with evidence from pinned reference examples.
- Runtime-derived entries are an explicit `RuntimeSymbolMetadata` option. No runtime import is used by default, so the server works offline after installation.

`createCatalogFromLanguageDatabase` adapts any registered Strudel version to the Phase 4 `SemanticCatalog` boundary. `LanguageDatabaseOptions.versions` permits additional generated snapshots in future without changing semantic-engine code. Catalog versions include a deterministic hash of manual and runtime layers so semantic caches invalidate when those layers change.

Rationale: the design satisfies the offline requirement, avoids direct Node imports of packages with incompatible browser packaging, and preserves provenance for AGPL-3.0-or-later sources. Generated descriptions and examples are included for future hover and signature features; the project licence is AGPL-3.0-or-later under ADR-032, with source obligations documented rather than assumed away.

Consequences:

- Regeneration must be deliberate through `npm run generate:metadata` or `make generate-metadata`.
- Metadata tests compare fresh generator output with the committed snapshot and do not access the network.
- Pattern-method types are generated from `memberOf: 'Pattern'` and `scope: 'static'`; sample names remain unavailable because no pinned authoritative sample list exists.
- Generated parameter metadata is consumed by signature help, and token-level mini-notation analysis is implemented in ADR-021; richer signatures and a recovery parser remain future work.

## ADR-020 — Phase 6 core language intelligence

Status: accepted on 2026-11-27; deferred items completed in ADR-021.

Scope decision: implement an approved core increment of resilient diagnostics, position-aware completion, hover documentation, go to definition and references. Signature help and token-level mini-notation analysis were deferred until JSDoc parameter metadata and pinned mini-notation grammar evidence could be validated.

Decision: `src/lsp/` owns a text document store built on `vscode-languageserver-textdocument` and a per-version analysis cache. Each open/change stores one `AnalyzedDocument` combining the text, `SyntaxDocument` and `SemanticDocument`. Single-range changes are forwarded to the parser's incremental `update`; multi-change events and full-text changes fall back to a full parse. Semantic analysis reuses the previous snapshot. Out-of-order versions are discarded to avoid regressing to stale content.

`src/features/` contains transport-independent providers. They consume `FeatureContext` (document text, syntax node at the request offset, semantic model and language database) and return plain result objects that `src/server.ts` maps to LSP types. Provider-layer separation keeps future editors and request types independent of feature logic.

Live-coding policy:

- Outermost non-empty syntax error nodes produce warning diagnostics; missing nodes and speculative semantic conclusions are suppressed.
- Unknown calls and pattern methods produce informational diagnostics only when the syntax tree is clean, so temporary malformed state does not cascade.
- Unresolved value references are not reported because runtime globals may be injected outside the document.
- Builtin and method symbols resolve through the language database and document descriptions, examples and source provenance in hover and completion.
- Builtins have no source declaration, so definition requests correctly return no location.

Request/transport behaviour: updates are analysed on the next event-loop turn. Request handlers await the latest scheduled analysis for the URI and then use the current snapshot. Superseded versions are discarded before diagnostic publication. Capabilities are advertised only for implemented and verified features: incremental sync, completion with a `.` trigger, hover, definition, references and push diagnostics. No pull-diagnostic or unimplemented capability is claimed.

Rationale: incremental reuse, deferred analysis and version suppression protect responsiveness and correctness during rapid edits. Keeping providers out of the LSP layer and the database out of the semantic layer preserves ADR-007 and ADR-019 boundaries.

Consequences:

- Signature help and mini-notation token analysis were added in ADR-021, quick fixes in ADR-022, document-scoped rename in ADR-023, document symbols in ADR-024, semantic tokens in ADR-025 and formatting in ADR-026; completion resolution, workspace symbols, broader refactoring and remaining extended capabilities remain deferred.
- User-facing configuration for diagnostics and Strudel version selection is not exposed; ADR-034 records the explicit first-release deferral.
- The stdio integration test now exercises capability advertisement, all implemented request types, diagnostic publication, document closure and rapid-edit suppression.
- Performance work in Phase 8 must measure this pipeline; no latency target is claimed here.

## ADR-021 — Signature help and mini-notation token analysis

Status: accepted on 2026-11-27.

Decision: complete the two Phase 6 deferred items without adding dependencies or vendoring parser code.

Signature help is a transport-independent provider in `src/features/signatureHelp.ts`. It collects calls containing the request offset, selects the innermost call whose argument node contains that offset, resolves the callee against the language database, and returns a single LSP signature with UTF-16 parameter label ranges and the active parameter index. Global calls use global records and member calls use pattern-method records; calls resolving to user definitions are skipped rather than mislabeled as builtins. `src/server.ts` advertises `signatureHelpProvider` only with `(` and `,` triggers and maps provider results to LSP types. Documentation and parameters come from the committed JSDoc-derived database rather than handwritten signatures.

Mini-notation analysis lives in `src/miniNotation/`, outside the Tree-sitter adapter and semantic engine APIs. It scans the content of plain double-quoted string arguments and emits ordered tokens with absolute document offsets plus conservative structural issues. Empty groups, unmatched or mismatched closers, and missing steps at the start of or between `,` or `|` separators become warnings; unclosed groups, trailing separators, other trailing operators, unsupported characters and template substitutions are not diagnosed during live editing. Unsupported characters still advance the scanner and are represented as `unknown` tokens so analysis cannot stall. Issue ranges and token ranges are cloned and shifted by `cloneStatementAnalysis` when unchanged statements are reused after edits. Diagnostics and hover consume the submodel through `MiniNotationArgument.analysis`.

Evidence:

- `@strudel/mini@1.2.6` `krill.pegjs`: numbers (61–94), step characters (107–110), groups and slices (113–128), operators (132–163), sequences and stacks (166–197), quoted mini notation (205–206), haskellish statements (210–281); confirmed by the shipped generated parser and `mini.test.mjs`.
- `@strudel/core@1.2.6` JSDoc: `*` as `.fast()` (`pattern.mjs:1914`), `/` as `.slow()` (`pattern.mjs:1948`), `~` as silence (`pattern.mjs:1245`), `:` as sample parameters (`controls.mjs:24–31, 97–110`) and Euclidean calls (`euclid.mjs:54–69`).
- `@strudel/reference@1.2.2` is the pinned generated JSDoc source for signature metadata. It is one minor version behind mini/core, so grammar evidence takes precedence for mini-notation token boundaries.
- `@strudel/transpiler@1.2.6` converts double-quoted literals and template literals only, which defines the current string-argument scope.

Rationale: generated JSDoc already carries authoritative parameter names, types and descriptions, so signature help needed no new database. A lexical mini-notation submodel gives useful operator hover and clearly invalid-structure warnings without importing the mini runtime or pretending to reproduce its full PEG recovery behaviour. Suppression rules match the live-coding requirement that incomplete input must not cascade into speculative errors.

Consequences:

- Capabilities are advertised for signature help with `(`, `,` triggers; no `retriggerCharacters` or client-dependent capability is claimed.
- Mini-notation analysis is deliberately not a full AST or haskellish parser; sample-name validation and semantic argument checks remain out of scope.
- The mini-notation suite runs independently via `npm run test:mini` or `make test-mini`; feature and stdio integration tests cover provider mapping, nested calls, active parameters, conservative diagnostics, operator hover and incremental range shifting.
- The added linear token scan has no benchmark yet; Phase 8 must include it in latency workloads.

## ADR-022 — Conservative quick fixes for mini notation

Status: accepted on 2026-11-27.

Decision: implement the first Phase 7 extended capability as quick fixes limited to the four validated mini-notation structural diagnostics. No new dependency or general refactoring provider is introduced.

`src/features/codeActions.ts` recomputes actions from the current semantic snapshot and returns a fix only when the diagnostic range intersects the requested LSP range. `LanguageDiagnostic` carries an optional transport-independent `DiagnosticFix` containing the title, replacement range and replacement text. `src/server.ts` advertises `codeActionProvider` with only `CodeActionKind.QuickFix` and `resolveProvider: false`, then maps each fix to a single-document `WorkspaceEdit`. Client-supplied diagnostics are not used to authorize edits because they may be stale.

Mini-notation issues now supply fix metadata: an empty group is deleted, an unmatched closer is deleted, a redundant separator is deleted, and a mismatched closer records `expectedClose` so it can be replaced with the delimiter demanded by the opener. Syntax errors, unknown calls and methods, unresolved values and incomplete live-coding states produce no actions.

Rationale: the Phase 6 diagnostics policy already identified these four structural faults as reliable enough to report. Their issue ranges are exact and their repairs are deterministic text edits. Broader fixes would require sample-name knowledge, a recovery parser or speculative type information, which would conflict with live-coding resilience and the remaining roadmap evaluation policy.

Consequences:

- `textDocument/codeAction` is an implemented and verified request; no source action kinds are advertised.
- Mismatched-closer fixes use the expected delimiter recorded by the analyzer rather than parsing diagnostic messages.
- Feature tests cover all four edits, non-actionable diagnostics and range filtering; the stdio test covers capability advertisement and edit mapping.
- The code-action path recomputes diagnostics from cached syntax and semantic snapshots and has no measured latency figure; Phase 8 must include it in code-action workloads.

## ADR-023 — Document-scoped rename

Status: accepted on 2026-11-27.

Decision: implement rename for the current document only, using existing semantic resolution, and reject every case that cannot be proven safe from the available model. No workspace index, new dependency or general JavaScript symbol engine is introduced.

`src/features/rename.ts` exposes `prepareRename` and `provideRename`. A symbol is renamable only when it has a declaration and its kind is `variable`, `function`, `parameter` or `import`. Builtins, pattern methods, unresolved names, no-op renames and documents with syntax errors are rejected. New names must match ECMAScript identifier syntax and must not be reserved or strict-mode reserved words. Every replacement range is checked against the original symbol text, so stale incrementally shifted ranges cannot be applied. Edits come from `provideReferences(context, offset, true)` and are mapped to a single-document `WorkspaceEdit` by `src/server.ts`.

`renameProvider` advertises `prepareProvider: true`; `textDocument/prepareRename` returns the exact token range and current placeholder before an edit is requested.

Rationale: the semantic model already resolves local declarations and references reliably, but there is no workspace index or authoritative cross-file module graph. Claiming workspace-wide rename would be incorrect. Restricting rename to verified document-local symbols provides a useful, deterministic capability while preserving live-coding resilience and the editor-agnostic architecture.

Consequences:

- Rename never edits strings, comments, mini-notation content or symbols resolved only through the language database.
- Import binding renames change the local binding only; external module exports are outside this model.
- Feature tests cover declaration and reference edits, parameter rename, prepare ranges, builtin and method rejection, invalid names and incomplete input; the stdio test covers capability advertisement and both requests.
- Rename uses the cached semantic snapshot and has no measured latency figure; Phase 8 must include it in representative request workloads.

## ADR-024 — Document symbols without workspace indexing

Status: accepted on 2026-11-27.

Decision: implement `textDocument/documentSymbol` from the current semantic snapshot and defer `workspace/symbol`. No workspace index, file watcher, new dependency or general JavaScript symbol engine is introduced.

`src/features/documentSymbols.ts` walks scopes and symbols from the semantic document. Only declarations whose source text still matches their recorded range are returned; catalog-only builtins, methods and samples have no declaration and are omitted. A named function owns the declarations in its function scope as children, giving outline hierarchy where the semantic model supports it. Scopes without a declared owner are flattened into the enclosing level. `src/server.ts` advertises `documentSymbolProvider`, handles `textDocument/documentSymbol` and maps the result to hierarchical LSP `DocumentSymbol` values.

Rationale: the semantic model already contains accurate local declarations, scopes and types. Exposing them is useful and deterministic. There is no workspace index or authoritative cross-file module graph, so a workspace-symbol request over open documents only would be incomplete and could mislead clients. Adding an index would be a separate architectural decision with file discovery, persistence and invalidation concerns.

Consequences:

- Document symbols are read-only and work on incomplete live-coding documents; malformed declaration ranges are skipped instead of crashing.
- `detail` reflects the limited Strudel type model, not a JavaScript type checker.
- Feature tests cover function-scope children, type details, catalog-only exclusion, imports and incomplete input; the stdio test covers capability advertisement and response mapping.
- Document-symbol traversal uses the cached semantic snapshot and has no measured latency figure; Phase 8 must include it in representative request workloads.
- `workspace/symbol` was not advertised until a workspace indexing strategy was approved; ADR-029 supersedes this deferral with a bounded on-demand scan.

## ADR-025 — Conservative semantic tokens

Status: accepted on 2026-11-27.

Decision: implement full-document semantic tokens from verified semantic and mini-notation facts, with an exact legend and no range or delta support. No general JavaScript tokenizer, TextMate grammar, new dependency or unvalidated keyword colouring is introduced.

`src/features/semanticTokens.ts` emits tokens for resolved declarations and references, catalog globals, pattern methods, and mini-notation numbers and operators. Symbol kinds map to the `function`, `method`, `variable` and `parameter` legend entries. Declared user symbols carry `declaration`; catalog symbols carry `defaultLibrary`. Mini-notation tokens come from the pinned 1.2.6 lexical model: numbers become `number`, and validated operators and group delimiters become `operator`. Unknown identifiers, ordinary steps, whitespace, syntax errors and stale ranges are skipped. `src/server.ts` advertises `semanticTokensProvider`, maps provider results through `SemanticTokensBuilder` and handles `textDocument/semanticTokens/full`.

Rationale: semantic tokens are valuable only where they convey meaning the client cannot infer reliably from syntax. The semantic model provides authoritative symbol resolution, and the mini-notation analyser provides validated token kinds. Guessing from raw text would duplicate generic highlighting and would produce misleading colours during live coding. A limited legend also avoids advertising modifier or token categories the server cannot support.

Consequences:

- Unresolved names receive no semantic token; clients retain their normal syntax highlighting for them.
- The legend is `function`, `method`, `variable`, `parameter`, `number`, `operator` with `declaration` and `defaultLibrary` modifiers.
- `range: false` and `full: true` are advertised; no incremental delta computation is claimed.
- Feature tests cover classification, unresolved names, mini-notation tokens and incomplete input; the stdio test verifies legend advertisement and encoded response data.
- Semantic-token computation uses the cached semantic snapshot and has no measured latency figure; Phase 8 must include it in representative request workloads.

## ADR-026 — Conservative indentation formatting

Status: accepted on 2026-11-27.

Decision: implement `textDocument/formatting` as a syntax-guided indentation pass only. No external formatter, new dependency, general JavaScript printer or custom configuration channel is introduced. Range formatting, on-type formatting and expression reflow are deferred.

`src/features/formatting.ts` walks the parser-independent `SyntaxDocument` and rewrites only the leading whitespace of statement-level nodes, statement-position comments and block braces. Indentation depth is derived from enclosing block nodes. `tabSize` and `insertSpaces` come from standard LSP `DocumentFormattingParams.options`, defaulting to two spaces with `tabSize` constrained to 1–8. Code tokens, line breaks, trailing whitespace, string and template contents, multi-line comment bodies and expression continuation lines are never edited. Lines with ambiguous candidates and documents with syntax errors produce no edits.

Rationale: Strudel documents are JavaScript-like but depend on literal mini-notation strings and are edited live. A full printer would require a general JavaScript formatter and would risk changing strings or partial expressions. Indentation is useful, deterministic and verifiable from the syntax tree, while LSP formatting options already give users editor-native preferences. Doing nothing on malformed input protects live coding from disruptive edits.

Consequences:

- Formatting output depends only on the current syntax snapshot and client formatting options.
- Already-correct documents produce an empty edit list; no edit ever changes non-whitespace source characters.
- Feature tests cover nested blocks, tab and space preferences, protected strings/templates/comments, blank lines, clean documents and syntax errors; the stdio test verifies capability advertisement and edit mapping.
- Formatting uses the cached syntax snapshot and has no measured latency figure; Phase 8 must include it in representative request workloads.
- Broader refactoring and range formatting require separate usefulness and safety cases before implementation.

## ADR-027 — Prototype client dependency advisories

Status: accepted on 2026-11-27.

Decision: clear all GitHub Dependabot advisories in the preserved prototype VS Code client by upgrading its direct `glob` dependency from `^11.0.0` to `^14.0.6` and regenerating `client/package-lock.json`. No server dependency, server source or client source file is changed.

Root `npm audit` and `npm audit --omit=dev` already reported zero vulnerabilities. All 17 open Dependabot alerts were confined to `client/package-lock.json`: high advisories in `brace-expansion`, `@isaacs/brace-expansion`, `minimatch` and `glob`, and moderate advisories in `glob` and `minimatch`. A non-breaking lockfile refresh cleared the high alerts but left the moderate alerts because both vulnerable ranges extend through the versions allowed by `glob@11`. `glob@14.0.6` uses `minimatch@11`, which is outside those ranges. `npm audit fix --package-lock-only` then patched the remaining nested `minimatch@5` and `brace-expansion` advisories without further direct dependency changes.

Licence: `glob@14.0.6` is `BlueOak-1.0.0`, an OSI-approved permissive licence with an express patent grant and a notice-retention requirement. It remains compatible with the project's AGPL-3.0-or-later licence; no `glob` source is copied into the published server, and npm lockfile metadata retains the licence identifier. Sources: [OSI approval](https://opensource.org/license/blueoak-1-0-0) and [licence steward](https://blueoakcouncil.org/license/1.0.0).

Compatibility: the `glob.glob(...)` call in `client/src/test/index.ts` remains exported by `glob@14`, and the package supports Node `18 || 20 || >=22`. The prototype client is not part of the published server package.

Consequences:

- `npm audit --prefix client` reports zero vulnerabilities; `npm run check` passes.
- CI audits the client lockfile in addition to the root package, and `make audit-client` exposes the same check locally.
- The client manifest has one intentional breaking major version change; retiring the prototype client would remove it entirely.
- GitHub Dependabot alerts are expected to close after the lockfile change is pushed.

## ADR-028 — Inline-constant refactoring

Status: accepted on 2026-11-27.

Decision: implement the first broader code action as `refactor.inline` for a narrow, verifiable case: a `const` variable with one declaration, exactly one resolved value reference and a literal initializer. All other refactorings remain deferred. No new dependency, workspace index or general JavaScript rewrite engine is introduced.

`src/features/refactorings.ts` derives the action from the current syntax and semantic snapshots. Eligible initializers are strings, numbers, substitution-free templates and the identifiers `true`, `false`, `null` and `undefined`. The provider rejects calls, assignments, imports, parameters, functions, exported declarations, multiple declarators, multiple uses, stale source text and documents with syntax errors. Edits remove the declaration statement and replace the one verified reference with the initializer's exact source text. `src/server.ts` advertises `quickfix` and `refactor.inline` only, with `resolveProvider: false`.

Rationale: broad refactoring in a live-coding language would require a complete JavaScript transformer and reliable mutation analysis. Those are outside the project's semantic scope and would risk disrupting partial patterns. A single-use literal binding is common when prototyping Strudel patterns, and its safety can be established from existing semantic resolution and syntax ranges.

Consequences:

- Clients see one additional deterministic code action kind; no action is applied automatically.
- Inlining preserves expression text and does not reflow or rewrite unrelated code.
- Feature tests cover literal inlining, range filtering, numbers, multi-use, assignment, exported, multi-declarator, call, template-substitution and malformed cases; the stdio test verifies advertisement and response mapping.
- Refactoring computation uses the cached semantic snapshot; its latency is measured by the `refactor-inline-small` workload in the Phase 8 baseline.

## ADR-029 — Bounded on-demand workspace symbols

Status: accepted on 2026-11-27.

Decision: supersede the ADR-024 deferral and implement `workspace/symbol` with a bounded on-demand workspace scan. `src/lsp/workspaceFiles.ts` discovers `.strudel` files beneath the initialized workspace folders, using deterministic traversal with file-count, file-size and depth limits and skipping hidden and generated directories. `src/server.ts` analyzes unopened files at request time, replaces any scanned file with its current in-memory document when open, and uses `src/features/workspaceSymbols.ts` to flatten verified document outlines with container names. Queries use relaxed case-insensitive subsequence matching, and results are limited. No persistent index, watcher, cross-file module graph, symbol resolution or new dependency is introduced.

Rationale: an open-documents-only provider would be incomplete and could mislead clients, while a persistent index with watcher invalidation adds substantial state and failure modes for a single navigation request. A bounded scan is current at request time, uses the same semantic engine and verified declaration ranges as document symbols, and fails safely when individual files are unreadable or oversized.

Consequences:

- `workspaceSymbolProvider` is advertised; `workspaceSymbol/resolve` is not.
- Results reflect unsaved open-document state and on-disk `.strudel` files; files outside workspace folders, other extensions and oversized files are not indexed.
- The scan respects request cancellation and applies explicit limits, so worst-case work is bounded rather than proportional to an unbounded repository.
- Feature tests cover relaxed matching, container names and result limits; stdio tests cover advertisement, scanning of unopened files, open-document overrides and exclusion of non-Strudel files.
- Workspace-symbol scanning is measured by the `workspace-symbols-scan` workload over the committed nested workspace fixture.

## ADR-030 — Performance baseline and advisory regression check

Status: accepted on 2026-11-27.

Decision: use a deterministic in-repository harness with synthetic fixtures as the performance baseline. `scripts/benchmark.mjs` measures 18 transport-independent workloads, reports p50, p95 and p99 using nearest-rank percentiles within five batches and the median across those batches, and stores environment metadata and numeric warning thresholds in `benchmarks/baseline.json`. Thresholds are `max(baseline × 2, 0.05 ms)` for p50, `max(baseline × 2.5, 0.05 ms)` for p95 and `max(baseline × 3, 0.05 ms)` for p99. `npm run benchmark:check` fails locally on a threshold breach or missing workload, while CI runs it with `continue-on-error: true`.

Rationale: a dedicated harness gives repeatable layer-level evidence without adding dependencies, spawning an editor, or exposing internal timing controls in production. Median-of-batches prevents one GC or scheduling pause from setting the committed tail target, while the wider p95/p99 factors absorb remaining observed variance. Multiplying measured percentiles rather than inventing absolute limits accounts for the hardware difference between the development machine and hosted runners. The absolute floor prevents timer noise on sub-millisecond operations from producing false failures. Advisory CI reporting keeps hardware variance from blocking unrelated correctness work while preserving a local regression signal.

Consequences:

- The baseline is environment-specific and must be regenerated deliberately after validated parser, dependency, semantic or hardware changes.
- CI performance output is informational; `npm run check` remains the blocking gate.
- Fixtures and results are kept outside `src/` and the published package.
- Cancellation and superseded-version behaviour remain covered by stdio integration tests rather than latency samples.
- Incremental semantic updates are measured but not yet optimised; the large fixture currently shows the full snapshot rebuild cost.

## ADR-031 — Phase 9 local packaging verification

Status: accepted for local preparation on 2026-11-27; publication awaits explicit release authorization.

Decision: keep the package as a single ESM npm package with a stdio executable at `dist/src/server.js`, replace the stale prototype README with authoritative package documentation, and verify the distributable with `scripts/verify-package.mjs`. The script packs the built tarball, checks the `LICENSE`, `README.md` and compiled server are present while tests and benchmarks are absent, performs a runtime-only `npm ci --offline` followed by an offline install of the tarball, and runs an LSP initialize/shutdown handshake against the installed binary. It is exposed as `npm run verify:package`, `make verify-package` and a CI validation step, and is included in `make verify-all`.

Rationale: a package can pass source-level checks while still shipping the wrong files, missing an executable entry point, or depending on registry access at runtime. Exercising the exact tarball in a temporary offline project verifies the published artifact and the offline-usability requirement without adding dependencies or editor-specific tooling. Keeping prototype instructions in a clearly marked legacy section preserves existing user work while no longer presenting it as package documentation.

Consequences:

- No `npm publish` has been performed; explicit release authorization is still required.
- The parser redistribution gate was resolved by ADR-032: the project is AGPL-3.0-or-later and the pinned `tree-sitter-strudel@2.0.2` parser declared AGPL-3.0-only. Publication still requires explicit release authorization.
- The offline verification depends on a populated npm cache from the committed lockfile; it is a packaging check, not a claim that arbitrary machines can install without a cache or registry mirror.
- If the package is released, the README and roadmap release status must be revisited so they no longer describe an unpublished pre-release state.

## ADR-032 — AGPL-3.0-or-later project licence

Status: accepted by explicit user decision on 2026-11-27; supersedes ADR-003.

Decision: license the root npm package and re-implemented server source under the GNU Affero General Public License, version 3 or (at your option) any later version (`AGPL-3.0-or-later`). The root `LICENSE`, root package manifest, committed lockfile metadata and README now use that identifier. This supersedes the earlier `AGPL-3.0-only` choice recorded here: the pinned parser and formatter were relicensed under the same identifier, and the project now matches the official Strudel packages. Generated Strudel metadata continues to record the accurate `AGPL-3.0-or-later` provenance of its upstream packages. The legacy prototype manifests remain outside the published package and are not changed by this decision.

Rationale: the user asked whether the parser should match "the tree sitter parser and Strudel itself" and whether that licence is GPL-3.0. Verified evidence shows that the exact family is AGPL, not plain GPL, and that the components are not identical:

- Strudel's repository `LICENSE` is AGPL-3.0; `@strudel/core@1.2.6` declares `AGPL-3.0-or-later` in npm and repository metadata.
- The pinned `tree-sitter-strudel@2.0.2` parser declares `AGPL-3.0-only` and bundles an AGPL-3.0 `LICENSE`; its metadata and licence file are consistent.
- The Tree-sitter runtime `tree-sitter@0.25.1` and upstream Tree-sitter repository are MIT, so one identifier cannot match every component named in the question.
- `AGPL-3.0-or-later` matches the official Strudel package metadata. The pinned parser and formatter now use the same identifier, so the earlier `-only` concern no longer applies.

Evidence:

- <https://codeberg.org/uzu/strudel/raw/branch/main/LICENSE>
- <https://registry.npmjs.org/@strudel/core/1.2.6>
- <https://registry.npmjs.org/tree-sitter-strudel/2.0.2>
- <https://raw.githubusercontent.com/PedroZappa/tree-sitter-strdl/main/package.json>
- <https://raw.githubusercontent.com/PedroZappa/tree-sitter-strdl/main/LICENSE>
- <https://registry.npmjs.org/tree-sitter/0.25.1>
- <https://raw.githubusercontent.com/tree-sitter/tree-sitter/master/LICENSE>

This is a project-governance and dependency-metadata decision, not legal advice.

Consequences:

- The MIT-authoritative parser decision in ADR-003 and the MIT-corrected parser release gate in `docs/ROADMAP.md` are superseded.
- `npm run verify:package` now checks the installed package's AGPL-3.0-or-later manifest metadata and AGPL licence text in addition to its existing tarball and stdio checks.
- No `npm publish` has been performed; explicit release authorization is still required.
- This decision can be reopened if the parser dependency is replaced or relicensed under different terms.

## ADR-033 — Initial release identity and SemVer policy

Status: accepted by explicit user decision on 2026-11-27.

Decision: publish the first public version as `0.1.0`, use Git tags of the form `vX.Y.Z` (therefore `v0.1.0` for the first release), and follow [Semantic Versioning 2.0.0](https://semver.org/spec/v2.0.0.html). The root `package.json` and `package-lock.json` now use `0.1.0`; no tag has been created and no package has been published.

While the package is `0.x`, a MINOR increase may introduce breaking changes, and a PATCH increase is reserved for backward-compatible bug fixes. Backward-compatible additions may also use a MINOR increase. The project makes no stable-API commitment before `1.0.0`; that version requires a separate decision defining the supported public API and compatibility obligations. npm versions are immutable, so corrections after publication use a new version rather than replacing an existing artifact.

Rationale: `0.0.1` was a development placeholder and would misrepresent the first public release. `1.0.0` would claim a stability commitment that has not been approved. `0.1.0` follows the convention for an initial usable pre-1.0 release while leaving room for breaking refinements as real editor feedback arrives.

Consequences:

- Phase 10 release identity is approved; the remaining compatibility-metadata tasks still require completion.
- The release tag, changelog heading and publication authorization must name the same exact version.
- Releases continue to require all Phase 10–12 gates plus the explicit Phase 13 authorization; this ADR is not publication authorization.

## ADR-034 — Deferred user configuration for `0.1.0`

Status: accepted on 2026-11-27 for the first release. The Strudel-version portion remains authoritative for the v1 route; the diagnostics portion was superseded for the unreleased `0.2.0` work by ADR-052, and its stability boundary for v1 is defined by ADR-063.

Decision: do not add a custom configuration channel in `0.1.0`. Diagnostics remain enabled with their provider-defined severities; formatting uses only standard LSP `tabSize` and `insertSpaces` options; language metadata remains pinned to the committed Strudel snapshot. Diagnostic enablement/severity overrides and Strudel compatibility/version selection are deferred.

Rationale: `docs/LSP_FEATURES.md` described diagnostic and Strudel-version options as configuration while the server advertises no dynamic configuration support and the language database contains only one Strudel version. Exposing a version selector would imply support that does not exist, and diagnostic overrides would add a cross-client settings contract before a concrete user requirement has been demonstrated. The conservative diagnostic policy already distinguishes errors, warnings and informational findings, and editor-specific settings remain outside the server core under ADR-005.

Consequences:

- `docs/LSP_FEATURES.md`, `docs/ARCHITECTURE.md`, `docs/TESTING_STRATEGY.md` and the README now state the implemented defaults and deferred options explicitly.
- This is an explicit first-release exception to the broader configuration guidance in `AGENTS.md` section 5; it must be revisited before a stability commitment or when multiple Strudel metadata snapshots exist.
- No capability advertisement, provider behaviour or test suite changes are made by this decision.
- Future settings require configuration contract tests and documentation before implementation; this ADR is not publication authorization.

## ADR-035 — Supported runtime and OS matrix for `0.1.0`

Status: accepted on 2026-11-27.

Decision: support Node.js `^24.0.0 || ^26.0.0` with npm `>=11 <12`, declared through `engines` in `package.json` and the committed lockfile. Both majors are release targets rather than supporting Node 24 alone. The required Phase 11 validation matrix is Linux x64 with glibc, macOS arm64 and Windows x64, tested with the npm version bundled by each supported Node major. Linux arm64, macOS x64 and Windows arm64 have parser prebuilds and are best-effort targets; they are not claimed as supported until validated.

Evidence:

- The Node.js release archive identifies v24.22.3 and v26.13.1 as LTS as of 2026-11-10, with bundled npm v11.19.1 and v11.20.0 respectively: <https://nodejs.org/en/about/previous-releases>, <https://nodejs.org/en/download/archive/v24.22.3> and <https://nodejs.org/en/download/archive/v26.13.1>.
- CI uses a Node 24/26 matrix on Ubuntu; the test globs were corrected after a Node 24 test-discovery failure, so both majors are part of the verified correctness target.
- The pinned `tree-sitter-strudel@2.0.2` package ships prebuilds for `darwin-x64`, `darwin-arm64`, `linux-x64`, `linux-arm64`, `win32-x64` and `win32-arm64`.
- Local development and package verification ran on Node v26.13.1 with npm v11.20.0 on Linux x64.

Rationale: Node 24 and 26 are both maintained LTS lines and CI already covers both, so excluding either would understate the tested runtime. npm 11 is bundled across these Node releases, while earlier npm majors are not part of the supported first-release environment. The required OS subset covers the common platforms where clean-room validation is practical for the first release; the remaining prebuild targets are acknowledged without making an unverified support claim.

Consequences:

- README, `docs/PROJECT_SPEC.md` and the roadmap now state the declared runtime range and required validation matrix.
- Phase 11 must test both Node majors with npm 11 on each required platform, including install paths with and without scripts.
- Supporting additional OS/architecture combinations or Node majors requires validation and an update to this ADR before advertisement.
- This ADR records compatibility policy only; it is not publication authorization.

## ADR-036 — Phase 11 clean-install validation design

Status: accepted on 2026-11-27.

Decision: validate the required runtime matrix with a dedicated GitHub-hosted compatibility workflow instead of assuming that the local Linux x64 host covers every supported platform. The matrix is `ubuntu-latest` for Linux x64 with glibc, `macos-15` for macOS arm64, and `windows-latest` for Windows x64, crossed with Node 24 and 26 using each release's bundled npm 11. Every job builds the package and runs `npm run verify:package`.

`verify-package.mjs` now packs the release candidate once, then installs it in two separate temporary projects: one with `--ignore-scripts` and one with install scripts enabled. Both paths run offline from the npm cache, verify the installed manifest and AGPL licence, load `tree-sitter-strudel` with an actual parse to force the native binding to resolve, assert that no local parser `build` directory was produced, and complete an LSP initialize/shutdown handshake through the platform-specific installed bin shim. The script also asserts that the active Node major is 24 or 26 and that npm is major 11.

Evidence:

- GitHub's hosted-runner reference identifies `ubuntu-latest` as Linux x64, `macos-15` as macOS arm64 and `windows-latest` as Windows x64: <https://docs.github.com/en/actions/reference/runners/github-hosted-runners>.
- Node 24.22.3 and 26.13.1 bundle npm 11.19.1 and 11.20.0 respectively, as recorded in ADR-035.
- The pinned `tree-sitter-strudel@2.0.2` package ships `linux-x64`, `darwin-arm64` and `win32-x64` prebuilds without needing source compilation.
- A local Linux x64 run on Node v26.13.1 and npm 11.20.0 passed both install modes, parser binding load and the installed stdio handshake.

Rationale: the working machine has only Node 26 on Linux x64, Docker access is unavailable, and Node 24 is not installed locally. GitHub-hosted runners provide the declared platforms and Node majors without adding a dependency or a standalone binary requirement. Reusing the packaging verifier keeps the compatibility check aligned with the exact artifact that would be published.

Consequences:

- `.github/workflows/compatibility.yml` runs on pushes to `main`, pull requests and manual dispatch; it does not publish anything.
- The workflow is a blocking correctness matrix, unlike the advisory performance check.
- Phase 11 clean-install and installed-handshake items require a green run of all six jobs before being marked complete.
- The green matrix run on commit `4c3f6b4` recorded both install modes, parser prebuild loading with no compiled `build` directory, and installed stdio handshakes on all six combinations: <https://github.com/PedroZappa/strudel-lsp-server/actions/runs/45990023185>. Detailed platform, Node and npm results are in `docs/TESTING_STRATEGY.md`.
- The first matrix run failed only because Windows `npm.cmd` was spawned without a shell; the verifier now uses the platform shell for npm, and the fix was confirmed by the green run.
- Changes to runner labels, Node majors or npm majors require an update to this ADR and the workflow together.

## ADR-037 — Real documentation corpus validation

Status: accepted on 2026-11-27.

Decision: use the pinned authoritative JSDoc examples in `@strudel/reference@1.2.2` as the Phase 11 real Strudel corpus instead of fetching external `.strudel` files or copying compositions into the repository or npm package. `scripts/validate-corpus.mjs` rechecks the pinned version, tarball, integrity, licence and repository recorded in ADR-014, then feeds all 484 non-empty examples through the production syntax adapter and database-backed semantic engine without rewriting them. For each example it checks parser range and source-text agreement, semantic range bounds, incremental newline append with semantic reuse, and preservation of clean parse state and fact counts. The result is compared with the committed `validation/real-corpus.json`; regeneration is an explicit `npm run validate:corpus:write` operation.

Evidence:

- `@strudel/reference@1.2.2` is generated from the official Strudel repository at `git+https://codeberg.org/uzu/strudel.git`, is pinned by integrity in `package-lock.json`, and exposes 577 documentation records with 484 non-empty examples covering chained patterns, mini notation, user functions, imports, labeled statements and comments.
- The recorded run parsed 484/484 examples without throwing, with 477 clean parses and 7 parser error/missing-node cases; all syntax and semantic ranges matched source text, all 484 incremental updates and reuses completed without throwing, and 347 mini-notation arguments produced zero structural issues.
- Minimal reproductions isolate two upstream `tree-sitter-strudel@2.0.2` grammar gaps: `%` in JavaScript expressions and `//` inside string literals such as sample URLs. The seven affected documentation names and SHA-256 identifiers are recorded in the evidence report; no example text is stored.

Rationale: pinned documentation examples are authoritative Strudel source that is already installed as a development dependency, so validation is reproducible and offline without introducing new dependencies, network access at test time or a redistribution question about third-party compositions. Comparing derived facts rather than source text protects the package allowlist while still detecting any parser, corpus or semantic regression.

Consequences:

- `npm run validate:corpus`, `make validate-corpus` and the CI `verify` job on Node 24 and 26 run the deterministic check; report regeneration is deliberate and must be reviewed.
- Upstream parser gaps are documented in `docs/PARSER_INTEGRATION.md` rather than patched in this repository; the grammar remains an external AGPL dependency under ADR-032.
- Unresolved references and conservative mini-notation behaviour are recorded as observations, not new diagnostics.
- This validation decision is not publication authorization; Phase 13 gates still apply.

## ADR-038 — Protocol robustness review

Status: accepted on 2026-11-27.

Decision: keep the `vscode-languageserver@11.0.1` connection as the sole owner of LSP framing, method dispatch, cancellation tokens and lifecycle exit codes, and validate its observable behaviour with a raw stdio harness rather than introducing a custom JSON-RPC layer. Add only three targeted server hardening changes found by the review: tolerant parsing of optional `initialize` fields, capability-gated workspace-folder queries, and rejection of stale document versions before analysis is scheduled.

Evidence:

- `test/protocolRobustness.test.ts` writes raw LSP frames to a spawned server, parses every stdout response frame and asserts framed stdout, valid JSON-RPC envelopes and empty stderr across eight error-path scenarios.
- The review confirmed that malformed JSON bodies are ignored, malformed envelopes produce `window/logMessage`, unknown methods return `-32601`, invalid handler parameters return typed fallbacks without stopping the server, `$/cancelRequest` bounds an in-flight workspace scan, and exit codes are 0 after `shutdown` then `exit` and 1 for `exit` without `shutdown`.
- Before the fix, non-array `workspaceFolders` made `initialize` fail with `-32603`; before capability gating, a minimal no-workspace client could receive `workspace/workspaceFolders`; before the version guard, a version 2 edit following a version 3 edit could be applied after the newer edit. Each case has a regression test.
- `npm run check` passed 63/63 tests, `npm run test:protocol` passed 8/8, `make test-protocol` passed, `npm run verify:package` passed both offline install modes on darwin-arm64, and `npm run benchmark:check` passed all 18 workloads within thresholds.

Rationale: the library already implements the specification-sensitive parts of stdio transport, so a bespoke parser or lifecycle layer would add risk and maintenance cost without evidence of a defect. The observed defects were all in server-owned policy, and the smallest coherent changes fix them at the boundary where the bad input enters the server.

Consequences:

- `npm run test:protocol` and `make test-protocol` are the isolated gates, and the CI `verify` job runs the suite on Node 24 and 26.
- `docs/LSP_FEATURES.md` records the observable protocol lifecycle behaviour; `docs/TESTING_STRATEGY.md` records the review evidence.
- Future transport changes must keep stdout free of non-protocol bytes and extend the raw harness rather than relying only on higher-level feature tests.
- This decision does not authorize publication; Phase 12 and 13 gates still apply.

## ADR-039 — npm namespace and publication access review

Status: accepted on 2026-11-27; gate closed on 2026-11-27 after the operator enabled 2FA. The exact name, ownership and account state should be rechecked immediately before publication under Phase 13.

Decision: retain the exact unscoped name `strudel-lsp-server` for the first release, enable 2FA on the publishing account before publication, and prefer npm trusted publishing through a GitHub Actions OIDC workflow with a protected environment and manual approval over a long-lived npm token. Trusted publishing is configured from the package's settings page, so it cannot be registered until the package exists; first publication may therefore need an operator-supplied token, which must not be stored in the repository or workflow files. The operator supplied account access and enabled 2FA themselves; neither this agent nor the repository performed account changes. No trusted-publisher registration or publication has occurred because Phase 13 has not authorized a release. Sources: <https://docs.npmjs.com/trusted-publishers>, <https://docs.npmjs.com/cli/v11/commands/npm-profile> and <https://docs.npmjs.com/configuring-two-factor-authentication>.

Evidence collected on 2026-11-27:

- `npm config get registry` returned `https://registry.npmjs.org/`; `npm view strudel-lsp-server --json` returned `E404` from that registry, so the exact unscoped name in `package.json` is currently unregistered and available.
- `package.json` declares `name: strudel-lsp-server`, version `0.1.0`, `bin.strudel-lsp-server`, and `repository`, `homepage` and `bugs` URLs under `github.com/PedroZappa/strudel-lsp-server`. The Git remote is `git@github.com:PedroZappa/strudel-lsp-server.git`.
- `gh auth status --hostname github.com` succeeded as account `PedroZappa` with `repo` scope; this confirms repository access only and does not imply npm account access.
- `npm whoami` initially returned `ENEEDAUTH`. The operator subsequently ran `npm login` themselves and `npm whoami` now returns `pedrozappa`, confirming account access. The login credential is held by npm in the operator's `~/.npmrc` outside the repository; it is not recorded here. After login, `npm view strudel-lsp-server --json` still returned `E404`, so the name remains available.
- `npm profile get` initially reported `two-factor auth: disabled` and `npm profile get --json` reported `tfa: false`. The operator enabled 2FA through the npmjs.com web UI; it now reports `two-factor auth: auth-and-writes` and `tfa: {"pending":null,"mode":"auth-and-writes"}`. This satisfies the `2FA or trusted-publisher setup` sub-item. No trusted publisher is registered.
- Trusted publishing is configured from the package's settings page on npmjs.com, but `strudel-lsp-server` is still unregistered; npm issue <https://github.com/npm/cli/issues/8910> confirms the package must be published before a trusted publisher can be added. Consequently 2FA is the only sub-item that can be satisfied before first publication.
- `.github/workflows` contains `ci.yml` and `compatibility.yml` only. No release or publish workflow exists, so no trusted-publisher entry has been configured against a workflow in this repository.

Rationale: the unscoped name is already the documented package identity and is available on the configured registry, so changing it would add needless churn. Trusted publishing is preferred because it removes long-lived tokens and can attach provenance, while an approval-gated environment prevents ordinary commits from publishing. Account access, name availability and 2FA are now verified; the final name recheck and trusted-publisher registration remain release-time operator actions because publication is not authorized.

Consequences:

- Account access, name availability and 2FA are confirmed. The CLI path `npm profile enable-2fa auth-and-writes` failed with `E403` on `POST /-/npm/v1/user` after password prompts; the operator enabled 2FA through the npmjs.com account settings web UI instead. No account security change was made by this agent. Name availability is point-in-time and must be rechecked against the Phase 13 gate.
- The controlled release workflow remains a separate Phase 12 task. It must define the trusted-publisher mapping, the protected environment with manual approval, `id-token: write` for OIDC, provenance generation and no publish path from ordinary commits. Its first-publish path must account for the package not yet existing; trusted publishing is configured after that first publish.
- No publication is authorized by this decision; Phases 12 and 13 gates still apply.

## ADR-040 — Phase 12 licensing and provenance sign-off

Status: accepted on 2026-11-27. This is a release review based on repository and package evidence; it is not legal advice.

Decision: record the first-release licensing and provenance review as complete for the current commit. No licence identifier, dependency or source file was changed for this review.

Evidence:

- Distributed artifact: `npm pack --dry-run --json` produced `strudel-lsp-server-0.1.0.tgz` with 132 files and a size of 146,981 bytes. The file list contains only `LICENSE`, `README.md`, `package.json` and `dist/src/**`. No grammar, generated parser, native binding, parser `build/`, test, benchmark, editor or `.npmrc` file is included. `git ls-files` contains no `grammar.js`, `binding.gyp`, C/C++ source or `build/` entry; the parser remains an external dependency under ADR-032.
- AGPL notices: the root `LICENSE` carries `Copyright (c) 2025-present Zedro`, the AGPL-3.0-or-later grant text and the full 677-line GNU Affero General Public License version 3 text. `package.json` declares `AGPL-3.0-or-later`, README documents the project and dependency licences, and `scripts/verify-package.mjs` asserts that the installed manifest has `license: AGPL-3.0-or-later` and the installed `LICENSE` contains the AGPL heading.
- Dependency licences: all 15 declared runtime and development dependencies are exact-pinned in `package.json` and integrity-pinned in `package-lock.json`. Runtime dependencies are `tree-sitter@0.25.1` (MIT), `tree-sitter-strudel@2.0.2` (AGPL-3.0-only, with a matching bundled AGPL `LICENSE`), `vscode-languageserver@11.0.1` (MIT) and `vscode-languageserver-textdocument@1.0.16` (MIT), each with a registry URL and integrity in the lockfile. The four dev Strudel packages are AGPL-3.0-or-later; remaining dev tooling is MIT or Apache-2.0. These identifiers and the earlier parser history are recorded in ADR-014, ADR-032 and `docs/PARSER_INTEGRATION.md`.
- Generated metadata provenance: `npm run generate:metadata` regenerated `src/languageDatabase/generated.ts` from 576 reference records with no working-tree diff. The generator rechecks each pinned version, tarball integrity, `AGPL-3.0-or-later` licence and Codeberg repository before emitting. The snapshot records package name, version, tarball URL, integrity, licence, repository and role for all four Strudel sources. No compiled source map under `dist/src` contains a local `/Users/zedro` path.
- Real-corpus provenance: ADR-037 records the 484 pinned JSDoc examples; no composition text is copied into the repository or package, only hashes and aggregate counts in `validation/real-corpus.json`.
- No secrets: a scan of all tracked text files for npm/GitHub token patterns, `_authToken`/`_auth`, private-key headers and key/secret/password assignments returned zero hits. `.npmrc` contains only the `legacy-peer-deps=true` setting and its comment, and is excluded from the tarball. No workflow references `secrets.*`.
- Public source URL: `package.json` `repository`, `homepage` and `bugs` URLs and the README source/documentation/issues links all point to `https://github.com/PedroZappa/strudel-lsp-server`. `test/packageScripts.test.ts` asserts the name, licence, bin entry and those URLs.
- Verification: `npm pack --dry-run --json`, `npm run generate:metadata`, `npm run verify:package` (both clean offline install modes, native parser prebuild load, installed AGPL metadata and stdio handshakes, 132 files), `git ls-files`, the tracked-file secret scan and the source-map path scan all passed. No code changed for this review, and `git diff --check` was clean.

Rationale: the evidence is drawn from the actual tarball, lockfile, installed dependency metadata, generated snapshot and committed tests rather than from assumed declarations. Keeping the parser external and the project AGPL-3.0-or-later maintains the licence position of ADR-032.

Consequences:

- This sign-off is point-in-time. It must be repeated against the exact release commit before publication; a changed dependency, licence field, generated snapshot or tarball file list invalidates it.
- The remaining Phase 12 audit, workflow, dry-run comparison, changelog, rollback and smoke-plan tasks still apply.
- This review does not authorize publication; Phase 13 gates still apply.

## ADR-041 — Phase 12 dependency and secret audit

Status: accepted on 2026-11-27. Release audit evidence for commit `c6a9200d0f7d4aa5fbf2480b6684800cfc13ae7c`; it is not publication authorization.

Decision: record the final dependency and secret audit as complete for the current release candidate, with `npm audit --omit=dev` as the blocking gate. No dependency, lockfile or source change was made for this audit.

Evidence:

- `npm audit --omit=dev --json` exited 0 with `metadata.vulnerabilities` reporting zero info, low, moderate, high and critical findings and no advisories. The blocking gate passes.
- `npm audit --json` for the full tree including development dependencies also exited 0 with zero findings in every severity.
- The unshipped prototype manifests `client/package.json` and `server/package.json` each have a committed `package-lock.json`. `npm audit --json --prefix client` and `npm audit --json --prefix server` both exited 0 with zero findings in every severity. These manifests are excluded from the published tarball under ADR-040.
- A scan of all 123 tracked text files for npm/GitHub token patterns, `_authToken`/`_auth`, PEM private-key headers and key/secret/password assignments found zero hits. No matched values were recorded.
- A static scan of `src/` and `scripts/`, excluding the generated metadata snapshot, found no imports of Node network modules, no `fetch`/`WebSocket` use and no telemetry or analytics identifiers. Occurrences of `segment` in generated Strudel examples are music-pattern text, not network code.
- A runtime guard used a temporary Node `--require` preload that patched `net.Socket.connect`, `http`/`https` `request` and `get`, `dns.lookup` and `resolve*`, `tls.connect`, `dgram.createSocket` and `globalThis.fetch` to log any invocation. The built server was spawned with that preload and completed an `initialize`/`shutdown`/`exit` stdio handshake: exit code 0, both request responses observed, empty stderr and zero probe hits. The harness lives in the approved temporary directory and was not added to the repository or its dependencies.
- `npm run verify:package` passed both offline install modes, native parser prebuild load and installed stdio handshakes on darwin-arm64, as recorded in ADR-040.

Rationale: `npm audit --omit=dev` is the blocking gate because runtime dependencies determine consumer exposure; the full-tree and prototype audits were reviewed as supporting evidence. The runtime guard checks observable behaviour instead of relying only on source inspection.

Consequences:

- This audit is point-in-time for commit `c6a9200`. It must be rerun on the exact release commit; a changed dependency, lockfile, generated snapshot or server code invalidates it.
- No new dependency, npm script or committed test was introduced by the audit.
- This decision does not authorize publication; Phase 13 gates still apply.

## ADR-042 — Controlled release workflow

Status: accepted on 2026-11-27. Source: <https://docs.npmjs.com/trusted-publishers> and <https://docs.npmjs.com/generating-provenance-statements>. This decision adds automation only; it does not authorize or perform publication.

Decision: use a single `.github/workflows/release.yml` with a validate job and a publish job. Pushes of `vX.Y.Z` tags run validation and then the publish job; `workflow_dispatch` is validation-only and requires an explicit version and operator. The publish job requires the protected `npm-release` environment, uses `id-token: write` for npm trusted publishing with automatic provenance, runs on a GitHub-hosted runner, pins `actions/checkout` and `actions/setup-node` to the same commit SHAs as CI, and contains no npm token reference. Ordinary branch commits cannot publish. No `--provenance` flag is used because trusted publishing generates attestations automatically.

Evidence and implementation:

- Workflow triggers are `push.tags: ['v*']` and `workflow_dispatch` inputs `version` and `operator`. The publish job is guarded by `github.event_name == 'push' && startsWith(github.ref, 'refs/tags/v')`; the validate job runs for both trigger types. The workflow YAML was parsed and its jobs, triggers, environment and permissions inspected locally.
- The publish job declares `environment.name: npm-release` and `permissions: { contents: read, id-token: write }`. GitHub repository settings must add required reviewers to that environment; this cannot be expressed in the workflow file and remains an operator action. Tag protection is likewise a repository setting.
- `scripts/verify-release.mjs`, exposed as `npm run verify:release` and `make verify-release`, requires npm >= 11.5.1, checks manifest identity and the executable shebang, requires `v${version}` to equal `RELEASE_TAG`, checks that the tag resolves to `HEAD`, rejects tracked worktree changes, requires a named operator for manual validation, and compares `npm pack --dry-run` with `npm publish --dry-run`. Both dry-runs run in a temporary copy because npm normalises `package.json` in place during publish; a local dry-run was observed adding `main`, `directories`, a `git+` repository prefix and a normalised `bin` path, and none of those mutations are retained.
- The comparison covers name, version, filename, size, shasum, integrity and the complete sorted file list. It requires `LICENSE`, `README.md`, `package.json` and `dist/src/server.js`, and rejects tests, prototypes, scripts, parser grammar/binding files, `node_modules` and `.npmrc`. The isolated dry-runs agreed on 132 files for `0.1.0` with shasum `c9e7f8a9b5c5450b03d988e56e119fcb9a3f1daf` in that local run.
- `test/releaseWorkflow.test.ts` asserts the trigger, approval environment, OIDC permission, single publish command, pinned action SHAs, absence of `secrets.`/token names, the post-publish `npm audit signatures` step and the verifier wiring in `package.json` and the `Makefile`. `test/packageScripts.test.ts` was updated to treat it as a root-level test.
- Validation on commit `c6a9200`: `RELEASE_OPERATOR=pedrozappa npm run verify:release`, `npm run check` (66/66), `npm run test:protocol` (8/8), `npm run validate:corpus` (484 examples, zero invariant failures), `npm run verify:package` (132 files, both offline install modes and stdio handshakes), `npm audit --omit=dev` (zero vulnerabilities) and `git diff --check` all passed. No workflow run was triggered and no package was published.

Rationale: a tag trigger gives an immutable commit identity, while the approval environment provides the explicit human gate without editor-specific assumptions. OIDC trusted publishing removes long-lived tokens from repository settings and workflow files. Keeping manual dispatch validation-only avoids a second publish path and the workflow-name ambiguity npm documents for manual publishing. Comparing pack and publish dry-runs in an isolated copy checks the exact artifact contract without altering the candidate.

Consequences:

- Before a release, the operator must create the `npm-release` environment with required reviewers, protect `v*` tags, and register the trusted publisher on npmjs.com with owner `PedroZappa`, repository `strudel-lsp-server`, workflow filename `release.yml`, environment `npm-release` and `npm publish` permission. npm states a new trusted-publisher configuration must complete its first successful publish within two days, so it should be registered close to the authorized release.
- The exact unscoped package is still unregistered, so trusted publishing cannot be configured yet. The first publication therefore needs a separately authorized bootstrap decision: an operator-supplied short-lived credential outside repository files, or an operator-managed publish, with provenance verified afterwards. This workflow cannot provide OIDC authentication until the package exists, and no bootstrap token path is committed. Phase 13 must resolve this explicitly before publication.
- npm requires the published package and source repository to be public and the manifest repository URL to match the source; provenance attestations cannot be generated for a private repository. The manifest currently uses the unsuffixed HTTPS repository URL that npm normalises at publish time; the release-time gate must confirm that normalisation does not break trusted publishing.
- Provenance generation and the `npm audit signatures` verification step cannot be exercised before publication. The roadmap's provenance exit criterion remains open until the first successful release is inspected.
- This decision does not authorize publication; Phase 13 gates still apply.

## ADR-043 — Publish and pack dry-run comparison

Status: accepted on 2026-11-27. This is a release-candidate review on HEAD `c6a9200d0f7d4aa5fbf2480b6684800cfc13ae7c`; it is not publication authorization.

Decision: treat `npm run verify:release` as the canonical `npm pack --dry-run` versus `npm publish --dry-run` comparison, cross-checked against `npm run verify:package`. The publish dry-run executes in an isolated copy because npm normalises `package.json` in place; the comparison therefore leaves the candidate unchanged. No package was published.

Evidence:

- The repository currently has no `v*` tag. HEAD is `c6a9200` and the release-governance changes are uncommitted, so the exact final release commit does not yet exist. This review uses the current candidate state, including the `verify:release` script addition in `package.json`; it must be repeated on the exact tagged commit.
- `RELEASE_OPERATOR=pedrozappa npm run verify:release` passed with npm 11.19.1. It reported version `0.1.0`, 132 dry-run files and matching name, version, filename, size, shasum and integrity from both commands. The local-run shasum was `c9e7f8a9b5c5450b03d988e56e119fcb9a3f1daf`; this is an artifact of that isolated build and is not a stable release identifier.
- The verifier asserts the manifest name, version, `AGPL-3.0-or-later` licence, public source URLs, `files` allowlist, `dist/src/server.js` bin target and node shebang. It also checks that the packed `LICENSE`, `README.md` and `dist/src/server.js` sizes match the local files, and that `LICENSE` contains the Zedro copyright and full AGPL v3 text.
- `npm run verify:package` passed on darwin-arm64 with Node v26.8.2 and npm 11.19.1: both offline install modes, parser prebuild load, installed `AGPL-3.0-or-later` manifest and AGPL licence text, a 132-file `strudel-lsp-server-0.1.0.tgz`, and installed stdio initialize/shutdown handshakes.
- `git diff --check` was clean. No workflow was triggered and no registry mutation occurred.

Rationale: dry-run parity checks the artifact contract before the irreversible publish step, while `verify-package.mjs` checks the same tarball after a clean consumer-style install. Running the publish dry-run in a temporary copy prevents npm's manifest normalisation from contaminating the release candidate.

Consequences:

- This comparison is point-in-time. A changed manifest, dependency, generated snapshot or build output invalidates it, and the exact tagged release commit must be rechecked before publication.
- The published tarball must still be verified from the public registry after publication; this review covers only local dry-runs and the locally packed tarball.
- This decision does not authorize publication; Phase 13 gates still apply.

## ADR-044 — Changelog and GitHub release notes preparation

Status: accepted on 2026-11-27. This prepares release text for the planned `0.1.0` publication; it does not create a release, tag or publication.

Decision: keep a versioned `## [0.1.0] - 2026-11-27` section in `CHANGELOG.md` under an empty `Unreleased` heading, and use `.github/RELEASE_TEMPLATE.md` as the prepared body for the GitHub `v0.1.0` release. The changelog is a concise Keep a Changelog record of added, changed, fixed and known-issue items; the release template is the user-facing summary with pinned versions, capabilities, explicit limitations, installed-package verification and links. `test/releaseWorkflow.test.ts` asserts that both artifacts match the manifest version and contain the required release-note sections.

Evidence:

- Version and runtime facts come from `package.json` and ADR-033/ADR-035: version `0.1.0`, `vX.Y.Z` tags, Node `^24.0.0 || ^26.0.0`, npm `>=11 <12`, and the Linux x64/macOS arm64/Windows x64 validation matrix.
- Language facts come from `docs/LANGUAGE_SPECIFICATION.md` and ADR-014: core/mini/transpiler `1.2.6`, reference `1.2.2`, parser `tree-sitter-strudel@2.0.2` with `tree-sitter@0.25.1`. No Strudel version selection is exposed, as recorded in ADR-034.
- Capability and limitation statements are drawn from `docs/LSP_FEATURES.md`, `docs/SEMANTIC_ENGINE.md` and the README. Known issues include the two upstream grammar gaps behind seven corpus examples recorded in `validation/real-corpus.json` and `docs/PARSER_INTEGRATION.md`.
- Verification statements reuse ADR-036 (six-job compatibility run `45990023185`), ADR-037 (484 examples, 477 clean parses, seven parser gaps, zero invariant failures), ADR-038 (protocol robustness), ADR-043 (dry-run parity) and the recorded `npm run check`/`npm run verify:package` results. No new validation claim is introduced.

Rationale: GitHub populates release bodies from `.github/RELEASE_TEMPLATE.md`, so keeping the prepared notes there avoids a second, conflicting release-note document under `docs/`. The changelog remains the historical package record. `CHANGELOG.md` is not in the current `files` allowlist, so the GitHub release notes are the user-facing summary; changing the allowlist is a separate backlog item.

Consequences:

- The release date, tag, exact commit and `Publication record` line must be confirmed when the authorized release is created. The notes must be reread after any capability, version or verification change; the version-consistency test catches manifest drift but not prose drift.
- Publication and provenance remain unverified and unauthorized under Phase 13. The release template deliberately contains no claim that a publish, signature audit or provenance check has already succeeded.
- This decision does not authorize publication; Phase 13 gates still apply.

## ADR-045 — Rollback and correction policy

Status: accepted on 2026-11-27. This defines policy only; it does not authorize publishing, deprecating, unpublishing or changing dist-tags, and no registry mutation is performed.

Sources: npm's [unpublish policy](https://docs.npmjs.com/policies/unpublish), [`npm unpublish`](https://docs.npmjs.com/cli/v11/commands/npm-unpublish), [`npm deprecate`](https://docs.npmjs.com/cli/v11/commands/npm-deprecate), [dist-tags](https://docs.npmjs.com/adding-dist-tags-to-packages) and [version updates](https://docs.npmjs.com/updating-your-published-package-version-number).

Decision:

1. A published `name@version` is never replaced or republished. Corrections to released code are a new SemVer patch version from a new commit and `vX.Y.Z` tag, using the same controlled workflow and gates as the first release. Under the ADR-033 pre-1.0 policy, `0.1.0` corrections are `0.1.1`, `0.1.2`, and so on; `1.0.0` remains reserved for a stability commitment.
2. For an ordinary defect, publish the patch release, add a `CHANGELOG.md` entry, create a GitHub release for the new tag and update `.github/RELEASE_TEMPLATE.md` so the published notes point to the fix.
3. When a released version is known bad, deprecate that specific version with `npm deprecate strudel-lsp-server@X.Y.Z "<message>"`, naming the replacement version and a GitHub issue URL. Deprecation is preferred over unpublishing because it warns installers without breaking existing builds. Deprecate a SemVer range only with explicit approval, since ranges also affect prereleases.
4. A `dist-tag` correction is an exceptional operator action, not an automated rollback: if a newer version was tagged `latest` prematurely and a previously published version is sound, an authorized operator may move the tag. Trusted-publishing dist-tag permission is disabled by default and requires a separate npm configuration and newer CLI than the locally recorded 11.19.1; no workflow change is authorized here.
5. `npm unpublish` is reserved for exceptional security, malware, legal/copyright or credential-exposure cases, or a clearly accidental publication, and only where npm's current criteria allow it. It requires an explicit decision recording the exact version, operator and reason. Unpublishing cannot be undone, the name/version can never be reused, and unpublishing all versions imposes a 24-hour republish wait. Requests outside npm's criteria go through npm support rather than `--force`.
6. Before publication, a failed gate is handled by fixing the candidate on a new commit and rerunning validation; there is nothing to roll back in the registry. Git `v*` tags and released commits are not deleted or rewritten to hide a bad release.
7. User notification uses, as applicable: the npm deprecation warning, a versioned changelog entry, the GitHub release and release notes for the correction, and a linked GitHub issue. Notices must state the affected and replacement versions and must not expose credentials or private data. The workflow contains no automatic rollback or notification step; every registry mutation remains a separately authorized operator action.

Evidence: npm states registry data is immutable and that an unpublished name/version combination can never be reused. Its policy permits unpublishing a newly created package within 72 hours when no registry package depends on it, or an older package with no dependents, fewer than 300 weekly downloads and a single owner; otherwise it recommends deprecation. `npm deprecate` adds a warning for installers and supports specific versions or SemVer ranges. `npm dist-tag add` can retag an existing version. All five sources were fetched from official npm documentation on 2026-11-27.

Rationale: patch releases preserve installers and provenance history, deprecation gives a clear upgrade signal without breaking builds, and unpublishing is a last resort with lasting consequences. Keeping each corrective registry action outside the publish workflow avoids an unattended destructive path and preserves the Phase 13 authorization gate.

Consequences:

- The first release notes now include a short corrections section so users know where fixes and warnings will appear. The test in `test/releaseWorkflow.test.ts` guards the presence of that section.
- A future patch release must repeat the manifest, tag, dry-run, CI and package verification gates; ADR-043's artifact evidence is point-in-time and does not carry over.
- No credential, token, `--force` flag or unpublish/dist-tag command is added to the repository. Any exceptional action needs a new decision with explicit authorization and an operator named at that time.
- This decision does not authorize publication or any rollback action; Phase 13 gates still apply.

## ADR-046 — Post-publication smoke plan

Status: accepted on 2026-11-27. This defines the Phase 13 checklist only; it does not authorize publication or perform any registry, tag or release mutation.

Sources: npm [`view`](https://docs.npmjs.com/cli/v11/commands/npm-view) for published registry fields, npm [`audit`](https://docs.npmjs.com/cli/v11/commands/npm-audit) for `npm audit signatures --json --include-attestations`, and GitHub [release management](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository) for tags, drafts and published release records. All three sources were fetched on 2026-11-27.

Decision: after the authorized publication succeeds, verify the Git tag and GitHub release record, public npm metadata and licence, a clean-machine install from the public registry, the documented `strudel-lsp-server` launch command with a full initialize/shutdown stdio handshake, and the release notes. The executable checklist is in the `Post-publication smoke plan` section of `docs/TESTING_STRATEGY.md`. The GitHub release may be prepared as a draft from the exact tag, but it is published only after the smoke checks pass. Evidence must record the version, tag, commit, operator, platform, Node/npm versions, commands and outcomes without tokens or other secrets. A missing provenance attestation is recorded honestly under ADR-042 rather than silently treated as success.

Rationale: pre-publication checks validate a local tarball; only a post-publication check proves what users actually receive from the registry. Running the handshake through the installed `PATH` command validates the documented launch path, while checking the tag and release body keeps Git, npm and user-facing notes tied to the same commit. Keeping registry and Git mutations outside the smoke run preserves the Phase 13 authorization gate and the ADR-045 correction policy.

Consequences:

- Phase 13 now has a deterministic checklist; the required headings are guarded by `test/releaseWorkflow.test.ts`.
- The smoke plan is executed once after publication and repeated for each patch release under ADR-045. Results are added to `docs/TESTING_STRATEGY.md` and the Phase 13 decision record after execution.
- No new npm script, dependency, workflow step or saved credential is introduced by this decision.
- Any failed check blocks release completion and is handled by ADR-045; no registry repair, tag deletion or history rewrite is implied.

## ADR-047 — Phase 13 release authorization

Status: accepted on 2026-11-27. This records explicit user authorization for the first Phase 13 release. It does not create a tag, GitHub release or publication, and it does not waive any remaining gate.

Authorization: publish exactly `strudel-lsp-server@0.1.0`, using `pedrozappa` as the named release operator. The user gave this authorization in response to a direct question naming the exact package version and operator; no token, password, OTP or recovery code was supplied or recorded.

Evidence: `package.json`, `CHANGELOG.md` and `.github/RELEASE_TEMPLATE.md` identify `0.1.0` as the release candidate under ADR-033 and ADR-044. ADR-039 records `pedrozappa` as the npm account returned by `npm whoami` on 2026-11-27. The authorization matches those recorded identities exactly.

Scope and limits:

- This satisfies the Phase 13 task requiring explicit authorization that names the version and operator; no exception to any other gate is granted.
- The release is limited to version `0.1.0`. A different version, a retag, a deprecation, an unpublish or a dist-tag change needs a new explicit decision under ADR-045.
- The first-publish bootstrap decision in ADR-042 remains unresolved. The operator must still choose between an operator-supplied short-lived credential outside repository files and an operator-managed publish, with provenance verified afterwards.
- Git state-changing commands still require the project's per-command approval. This ADR authorizes the release outcome, not an unattended sequence of tag, push or publish commands.
- The exact tagged commit, clean worktree, CI result, package/dry-run parity, namespace recheck, release notes and post-publication smoke plan must all be confirmed at release time as required by Phases 12 and 13.

Rationale: the roadmap explicitly gates first publication on an authorization naming the exact version and operator. Recording it in the decision log makes the scope auditable and prevents later releases from treating a one-time authorization as blanket permission.

Consequences:

- The Phase 13 authorization task and exit criterion can be checked, but Phase 13 remains incomplete until publication and smoke checks succeed.
- No publication was performed while recording this decision, and no credential was added to the repository.
- The next work is the read-only gate confirmation for the exact release candidate, followed by the bootstrap decision before any publish command.

## ADR-048 — Phase 13 gate confirmation

Status: accepted as a review record on 2026-11-27. This does not mark the Phase 13 gate-confirmation task complete: the review found unresolved pre-publication blockers and no approved exception for them. No tag, GitHub release, registry mutation or repository setting was changed.

Scope: Phase 0–12 exit criteria, ADR-039–ADR-047, the current worktree, npm namespace, GitHub release settings and the rerunnable local validation gates. The validation evidence is also recorded in `docs/TESTING_STRATEGY.md`.

Checked gates:

- Release authorization: ADR-047 records exactly `strudel-lsp-server@0.1.0` and operator `pedrozappa`.
- Release identity, configuration boundary, runtime matrix and manifest/README review: ADR-033–ADR-035 and `test/packageScripts.test.ts`; the manifest version is `0.1.0`.
- Licensing/provenance sign-off and dependency/secret audit: ADR-040 and ADR-041, recorded against the candidate tarball and commit `c6a9200`.
- Controlled workflow design and local validation: ADR-042 and ADR-043; no ordinary-commit publish path, no committed token, and matching pack/publish dry-runs on the candidate.
- Changelog, release notes, rollback policy and smoke plan: ADR-044–ADR-046 and their contract tests.
- Local validation rerun during this review: `npm run check` (69/69), `npm run test:protocol` (8/8), `npm run validate:corpus` (484 examples, 477 clean parses, seven upstream parser gaps, zero invariant failures), `npm run verify:package` (132 files, both offline install modes, parser prebuild load and stdio handshakes on darwin-arm64 with Node 26.8.2/npm 11.19.1), `npm audit --omit=dev` (zero vulnerabilities), `npm run benchmark:check` (18/18 workloads within thresholds) and `git diff --check` (clean) all passed.
- Namespace recheck: `npm view strudel-lsp-server version --json` still returned `E404` on 2026-11-27, so the exact unscoped name remains unregistered. `gh auth status --hostname github.com` showed the authenticated GitHub account as `PedroZappa`; no token value was recorded.

Open pre-publication blockers:

1. First-publish bootstrap (ADR-042): the workflow uses OIDC trusted publishing and has no token path, but a trusted publisher cannot be registered until the package exists. The operator must explicitly choose an operator-supplied short-lived credential outside repository files or an operator-managed publish. No such exception or decision has been recorded, so this is not waived.
2. GitHub repository settings: `gh api repos/PedroZappa/strudel-lsp-server/environments/npm-release` returned `404`, and `gh api repos/PedroZappa/strudel-lsp-server/tags/protection` returned `404`. The `npm-release` environment with required reviewers and `v*` tag protection are not configured. These are operator actions outside the workflow file and are blocking.
3. Exact tagged release commit: `git tag -l 'v*'` is empty, `HEAD` is `0e5e022`, and the tracked worktree contains uncommitted release-governance changes. CI, `npm run verify:release`, audits, dry-run parity and release-artifact confirmation must be repeated on the exact commit after those changes are committed and tagged. This is a future gate, not an exception.

Publication-dependent gates (cannot be confirmed before publication): workflow provenance, public registry metadata/licence, installed-package smoke checks, GitHub release record and final changelog presence under the release tag.

Non-blocking deferred work: the release-quality backlog and items deferred until after the first release are intentionally outside the blocking gate set. Their deferral is already visible in `docs/ROADMAP.md` and, where user-facing, in `.github/RELEASE_TEMPLATE.md`; no separate approved exception is required.

Rationale: the Phase 13 task asks for confirmation, not an assumption. Recording a negative result with precise blockers prevents the controlled workflow from being started with missing approval environment, tag protection or bootstrap credentials, and keeps point-in-time evidence from being mistaken for exact-tag evidence.

Consequences:

- The roadmap task stays unchecked until blockers 1 and 2 are resolved and blocker 3 is repeated on the exact tag.
- No `--force`, token, credential or unattended publish path was added or approved.
- The next decision needed is the first-publish bootstrap method with an explicit operator choice; repository settings then require operator configuration outside this repository.
- After those blockers are resolved, the local validation suite should be rerun on the exact tagged commit rather than reusing the candidate evidence above.

## ADR-049 — First-publish bootstrap exception

Status: accepted on 2026-11-27. This is a first-publication-only exception to ADR-042 and the Phase 13 controlled-workflow criterion. It does not authorize publication by the agent, and it does not waive clean-worktree, exact-tag, CI, dry-run, audit, namespace or smoke-plan gates.

Decision: for exactly `strudel-lsp-server@0.1.0`, operator `pedrozappa` performs an operator-managed publish from the validated release commit after all blocking gates pass. No npm token, password, OTP, recovery code or long-lived credential is added to the repository or supplied to the agent. The workflow still validates tag pushes but has no workflow publish for `v0.1.0`; the exact-tag guard is in `.github/workflows/release.yml`. After `0.1.0` exists, the operator configures npm trusted publishing, and `0.1.1` and later releases use the controlled OIDC workflow unchanged. A provenance attestation for `0.1.0` is not assumed; its presence or absence is recorded under ADR-042 and ADR-046 after publication.

GitHub settings: the operator will configure the `npm-release` environment with required reviewers and `v*` tag protection. The agent makes no external repository-setting changes.

Rationale: npm trusted publishing cannot be registered for a package that does not yet exist, while the approved workflow deliberately has no token path. An operator-managed first publication avoids adding a long-lived secret to the workflow. Excluding only the exact `v0.1.0` tag from the publish job prevents a duplicate publish attempt after the operator has published the immutable version; validation still runs on the tag.

Scope and limits:

- This exception supersedes only the first-publish bootstrap blocker recorded in ADR-048. It is limited to exactly `strudel-lsp-server@0.1.0`; a different version, a retag, a deprecation, an unpublish or a dist-tag change requires a new explicit decision under ADR-045.
- The operator controls npm login, 2FA and the publish command. No credential value is recorded in chat, the repository or logs.
- The local annotated tag must point to a clean commit containing the release governance artifacts. CI, `npm run verify:release`, audits, dry-run parity and namespace checks must be repeated on that exact commit and tag.
- The `npm-release` environment and `v*` tag protection remain operator-configured pre-publication gates until confirmed.
- Because the first publish does not use trusted publishing, a missing provenance attestation is a recorded limitation, not a failed smoke check and not a false claim of provenance.

Consequences:

- The Phase 13 bootstrap exception is recorded without weakening later release controls.
- `.github/workflows/release.yml` validates `v0.1.0` but skips its publish job; later `v*` tags retain the approval-guarded OIDC publish path.
- The GitHub release record, smoke plan and rollback policy remain unchanged, and the operator still decides when to publish.
- No publication, tag push, repository-setting change or registry mutation was performed by this decision.

## ADR-050 — Phase 13 publication evidence and provenance limitation

Status: accepted on 2026-11-27 as the final Phase 13 evidence record. It completes the publication-dependent evidence deferred in ADR-048 and records the provenance limitation allowed by ADR-049. It does not alter the published artifact, retag a commit or authorize further registry mutation.

Inputs: version `0.1.0`, tag `v0.1.0`, release commit `271da3738ce1e81161fd0087c17ebe06e7870b06`, operator `pedrozappa`, and release <https://github.com/PedroZappa/strudel-lsp-server/releases/tag/v0.1.0>. The detailed command-level smoke evidence is in `docs/TESTING_STRATEGY.md`.

Recorded evidence:

- Gate resolution: the operator configured the `npm-release` environment with required reviewer `PedroZappa` and admin bypass disabled, and an active tag ruleset targeting `refs/tags/v*` with update, deletion and non-fast-forward restrictions. The local tag was pushed and dereferenced to the expected release commit. Exact-tag CI run `46015208619` succeeded: validation passed and the publish job was skipped for `v0.1.0` under ADR-049.
- Publication: operator `pedrozappa` published `strudel-lsp-server@0.1.0` from the clean exact-commit checkout. The agent handled no npm credential, password, OTP, recovery code or 2FA challenge. The new-name bootstrap produced the public `0.0.0-stage` placeholder; the operator approved the staged `0.1.0` artifact in their authenticated session. Because `npm stage list` was empty in the agent session, the agent verified artifact identity after publication rather than before operator approval.
- Registry identity: published metadata matched the release manifest for name, version, description, licence `AGPL-3.0-only`, homepage, repository, bugs, engines and `bin`. `dist-tags.latest` was `0.1.0`; no deprecation field was present. `dist.shasum` was `c9e7f8a9b5c5450b03d988e56e119fcb9a3f1daf`, matching the expected release artifact. The downloaded tarball reproduced that SHA-1 and `dist.integrity` `sha512-jrsNUsg5amzb1DtGun7Kk3raK8q1vcUonNE3GB0Jl6APlEkir7bgV++y1F7Grun5s3vLO693GczF/u9FZykgmw==`. `fileCount` was 132 and `gitHead` was the release commit.
- Signatures: registry metadata contained registry signatures, and `npm audit signatures --json --include-attestations` on the installed tree reported no invalid or missing signatures. Dependencies with public SLSA attestations were reported as verified.
- Clean installs: isolated prefix installs with fresh caches succeeded locally with `--ignore-scripts` and globally into a clean prefix. Both installed manifests reported `0.1.0`, `AGPL-3.0-only`, the expected `bin` and `engines`, and the installed `LICENSE` contained the AGPL-3.0 notice. The installed PATH shim completed initialize/initialized/shutdown/exit with framed JSON-RPC, advertised completion, definition and workspace-symbol providers, and exited with code 0. Smoke environment: darwin-arm64, Node `v26.8.2`, npm `11.19.1`, registry `https://registry.npmjs.org/`, `legacy-peer-deps=false`, `omit` empty.
- Release record: the GitHub release was drafted from the exact tag before smoke checks and published only after they passed. It has no assets and uses the prepared release template body. No manual dist-tag change, deprecation, unpublish or retag occurred.
- Later-release path: the operator confirmed that npm trusted publishing was configured after `0.1.0` existed for repository `PedroZappa/strudel-lsp-server`, workflow `release.yml`, environment `npm-release`, with publish permission. The agent could not independently list that configuration because `npm trust list` required an operator 2FA challenge; no challenge or credential value was recorded.

Provenance limitation: `strudel-lsp-server@0.1.0` has no public provenance attestation. The registry attestation endpoint returned 404, and ADR-049 did not assume provenance for the operator-managed first publish. This is a supply-chain traceability limitation, not a failed functional smoke check: registry signatures were present, and tarball shasum/integrity matched the locally verified artifact. No provenance was added retroactively because that would require an unauthorized registry mutation. Later releases should use the controlled OIDC workflow, whose attestations remain to be verified on those releases.

Rationale: Phase 13 cannot be marked complete on implementation intent alone. Recording exact-tag CI, public artifact identity, installed behavior and the release record prevents point-in-time candidate evidence from being mistaken for release evidence, while stating the provenance gap plainly avoids a false claim under ADR-042.

Consequences:

- Phase 13 is complete with the provenance limitation recorded here and in `docs/ROADMAP.md` and `docs/TESTING_STRATEGY.md`.
- `0.1.0` remains the only authorized published version; a correction requires a new explicit decision under ADR-045.
- Trusted publishing is operator-confirmed for later controlled releases, but its exact-tag provenance is not yet independently verified by the agent.
- No registry mutation, tag change, deprecation, unpublish or manual dist-tag change was performed by the smoke run.

## ADR-051 — Proposed v0.2.0 scope and deferred work

Status: accepted on 2026-11-27 as roadmap planning only. It approves the recorded scope and its deferred boundary; it does not authorize implementation, a version bump, a tag, a publication, a registry mutation or a GitHub release. A release authorization naming the exact version and operator remains required before Phase 15.

Decision: `0.2.0` is a consolidation release focused on configuration, robustness, consumer-install evidence and the normal controlled publication path. It is not a feature-count release. Phase 14 implements and verifies the selected work; Phase 15 prepares and performs the controlled release only after separate explicit authorization.

In scope for v0.2.0:

- A focused diagnostics configuration through standard `workspace/configuration`: global enablement, per-code severity overrides with suppression, and unchanged defaults when the client has no configuration capability. The codes are `syntax-error`, `unknown-global`, `unknown-pattern-method`, `empty-group`, `unmatched-close`, `mismatched-close` and `empty-step`. `workspace/didChangeConfiguration` is covered. No internal engine settings are exposed. This follows ADR-034 without adding a broad settings surface.
- Bounded workspace-symbol hardening for symlinks, path traversal, unreadable files and file-size/depth limits, retaining open-document overrides and deterministic results. No persistent index, file watcher or cross-file module graph is introduced.
- Clean consumer installation evidence without inheriting this repository's `.npmrc`, especially `legacy-peer-deps=true`. Completed under ADR-054: compatibility was demonstrated and the setting removed with `npm run verify:consumer` evidence.
- A deterministic bounded soak/lifecycle test for rapid edits, repeated initialize/shutdown cycles and memory-growth observation. If timing proves environment-sensitive, the result is advisory; no production timing hooks or telemetry are added.
- One end-to-end JSON-RPC/installed-binary benchmark workload with p50/p95/p99, reported separately from layer-level results and kept advisory under ADR-030.
- Two independent LSP-client smoke tests with all client configuration outside the server core. Results are recorded as client behaviours exercised, and no editor dependency enters the published package.
- Documentation updates as behaviour lands, plus the decision-header correction that adds ADR-050 to the ADR index.

Deferred beyond v0.2.0:

- Strudel compatibility/version selection and multiple metadata snapshots: needs an authoritative multi-version metadata design, not merely another setting.
- Incremental semantic reuse optimization: the current large incremental edit remains slower than full parse/analysis, but complexity is not justified without real editing evidence.
- Replacement of synthetic benchmark fixtures with real-world workloads: requires provenance and redistribution terms.
- Completion resolution, range/on-type formatting, folding ranges, selection ranges, inlay hints, call hierarchy, broader refactorings and cross-file navigation: each remains subject to the usefulness/correctness/cost evaluation in `docs/LSP_FEATURES.md`.
- Packaging allowlist changes, a dependency-update policy, SBOM generation, issue/support templates and any other unassigned item in the Phase 13 release-quality backlog: not selected for this increment.
- Additional release attestations beyond the OIDC provenance to be verified in Phase 15.

Phase 15 boundary: unlike ADR-049, this release uses the controlled OIDC workflow with `npm-release` approval and no bootstrap exception. Provenance absence or mismatch is a blocker, not an assumption. The exact tag, operator and publication time require a new explicit authorization.

Rationale: `0.1.0` established the core language server and exposed a finite set of concrete follow-up gaps. Addressing those gaps and proving the normal trusted-publish path gives more user value than partially implementing several deferred capabilities. Keeping the deferred list explicit prevents roadmap entries from becoming implicit commitments.

Consequences:

- `docs/ROADMAP.md` now has Phases 14–15 as planned work and marks selected backlog items as assigned to Phase 14.
- No source, manifest, lockfile, test, benchmark, release note or registry state was changed by this decision.
- Phase 14 implementation requires its own task authorization; Phase 15 publication requires a separate authorization naming `0.2.0` and the operator.
- `0.1.0` remains the only published version, and its provenance limitation remains recorded in ADR-050.

## ADR-052 — Focused diagnostics configuration

Status: accepted on 2026-11-27 for the unreleased `0.2.0` work. This decision implements the selected Phase 14 task; it does not authorize a version bump, tag or publication.

Decision: add a narrow settings surface using standard LSP configuration, without exposing internal engine settings. Clients that advertise `workspace.configuration` receive a `workspace/configuration` request for the `strudelLsp` section. A client may also send `workspace/didChangeConfiguration` with settings under `strudelLsp.diagnostics`.

Accepted settings:

- `diagnostics.enabled`: boolean, default `true`.
- `diagnostics.severity`: optional map from `syntax-error`, `unknown-global`, `unknown-pattern-method`, `empty-group`, `unmatched-close`, `mismatched-close` and `empty-step` to `error`, `warning`, `information`, `hint` or `off`.
- Omitted or invalid values retain provider defaults. `off` suppresses the diagnostic. Enabled quick fixes are derived from the resulting diagnostics, so suppression also suppresses the corresponding fix.
- A global `enabled: false` suppresses all diagnostics and fixes.

Defaults remain unchanged when a client does not advertise configuration capability. Dynamic changes are reparsed and all open documents receive republished diagnostics. Formatting continues to use only standard LSP `tabSize` and `insertSpaces` options, and Strudel version selection remains deferred because only one metadata snapshot exists.

Rationale: ADR-034 deferred a broad settings contract for the first release. The `0.2.0` scope in ADR-051 selected one concrete diagnostics use case; a standard LSP section avoids editor-specific files and keeps the surface small. Provider defaults stay authoritative unless a client explicitly supplies a valid override, preserving live-coding resilience and published `0.1.0` behavior.

Consequences:

- Parsing and application are isolated in `src/configuration/` and consumed by the diagnostics provider, quick-fix provider and LSP server lifecycle.
- Configuration contract tests cover defaults, invalid values, both LSP delivery shapes, severity remapping, suppression and dynamic republishing.
- `docs/LSP_FEATURES.md`, `docs/TESTING_STRATEGY.md`, the README and the CHANGELOG describe this as unreleased behavior until a version is published.
- No Strudel version selector, engine tuning setting, editor-specific configuration file or new dependency is introduced.

## ADR-053 — Workspace-symbol filesystem boundary

Status: accepted on 2026-11-27 for the unreleased `0.2.0` work. This decision implements the selected Phase 14 hardening task; it does not authorize a version bump, tag or publication.

Decision: keep workspace-symbol discovery bounded and on demand, and make its filesystem boundary explicit. Workspace folder URIs are normalized before traversal. Directory entries with separators, `.`/`..` names or NUL characters are rejected, as are resolved paths outside the root. Symlink entries are never followed. Unreadable directories, stat failures and read failures are skipped without failing the symbol request. File count, file size and directory depth limits remain enforced, including a post-read UTF-8 byte-length check. Directory and result ordering use code-unit comparison rather than locale-dependent `localeCompare`.

An injectable `WorkspaceScanFileSystem` seam is used for deterministic tests; production uses the Node filesystem implementation by default. The server continues to override scanned contents with open documents and does not add a persistent index, file watcher, cross-file module graph or production telemetry.

Rationale: the original scan was already bounded, but symlink handling was implicit in `Dirent` behaviour, ordering depended on the host locale, and filesystem error paths were difficult to cover deterministically across operating systems. ADR-051 selected this hardening task for `v0.2.0`; the narrow test seam proves the boundary without adding an editor dependency or a user-facing configuration surface.

Consequences:

- `src/lsp/workspaceFiles.ts` owns normalization, containment, symlink rejection, limit enforcement and deterministic ordering.
- `test/lsp/workspaceFiles.test.ts` is an isolated suite exposed through `npm run test:lsp`, `make test-lsp` and CI.
- The pre-change locale ordering was observed as `_a.strudel,a.strudel,B.strudel`; the new contract returns code-unit order.
- Published `0.1.0` behaviour is unchanged in the registry; these updates remain unreleased until separately authorized.

## ADR-054 — Clean consumer install and `.npmrc` removal

Status: accepted on 2026-11-27 for the unreleased `0.2.0` work. This decision implements the selected Phase 14 consumer-install task; it does not authorize a version bump, tag or publication.

Decision: remove the repository `.npmrc` and require `legacy-peer-deps=false` for both consumer and development installs. A new `npm run verify:consumer` script (`make verify-consumer`, also run in CI) packs the built server, creates a consumer directory outside the repository, empties user and global npm configuration into isolated files, uses a fresh npm cache, installs the tarball with `--legacy-peer-deps=false`, and checks the installed manifest, licence, native parser prebuild, `.bin` shim and stdio initialize/shutdown in both `--ignore-scripts` and default-script modes. Existing package verification remains unchanged for offline installs from the committed lockfile.

Rationale: ADR-013 kept the workaround until compatibility was demonstrated. `tree-sitter-strudel@2.0.2` declares `tree-sitter ^0.25.0`, which matches the pinned runtime, and no other direct dependency has an unmet peer range. Leaving a repository-wide legacy-peer setting would hide real resolution failures from consumers and from CI.

Evidence: on darwin-arm64 with Node `v26.8.2`, npm `11.19.1`, registry `https://registry.npmjs.org/` and isolated `legacy-peer-deps=false`, both consumer install modes passed for the 138-file tarball. The installed manifest matched name, version, licence, `bin` and `engines`; the AGPL `LICENSE` text, native parser prebuild and stdio handshake passed. A development `npm ci --dry-run` with the same isolated configuration resolved all 137 pinned packages. No npm credential, token, password, OTP or recovery code was read or recorded.

Consequences:

- `.npmrc` is deleted; default npm peer resolution applies in the repository and CI.
- `scripts/lib/installVerification.mjs` shares npm/stdio verification helpers between `verify-package.mjs` and `verify-consumer.mjs`.
- `test/packageScripts.test.ts` guards the verification scripts and the absence of a repository `.npmrc`.
- Published `0.1.0` remains unchanged; these changes are unreleased until separately authorized.

## ADR-055 — Hermetic npm cache for package verification

Status: accepted on 2026-11-27 for the unreleased `0.2.0` work. This decision fixes local verification reliability; it does not authorize a version bump, tag or publication.

Decision: isolate only npm's cache writes during `npm pack`. `scripts/verify-package.mjs` now uses a temporary npm cache and empty user/global npm configuration for packing, while its `npm ci --offline` and tarball installs continue to use the surrounding cache populated by the normal development install. The package-content preview moves from a raw `npm pack --dry-run --ignore-scripts` in CI and `make pack-check` to `npm run verify:contents`, which performs the same hermetic pack and asserts the full tarball allowlist without installing. `npm run verify:package` keeps both offline install modes, the parser prebuild check, AGPL metadata checks and the installed stdio initialize/shutdown handshake.

Evidence: before the change, the local default cache contained a pre-existing root-owned `content-v2/sha512/0d/3b` directory, and `npm pack --dry-run --ignore-scripts` failed with `EEXIST`/`EACCES` before any project verification ran. After the change, `npm run verify:contents`, `npm run verify:package`, `npm run verify:consumer`, `npm run benchmark:check`, `npm run check` (82/82 tests) and a complete `make verify-all` all passed with the default global cache on darwin-arm64 with Node `v26.8.2` and npm `11.19.1`. The pack reported the expected 138 files. No global cache file or permission was changed.

Rationale: a pack operation need not consume or mutate the dependency cache, so a corrupt or unwritable global cache should not mask the correctness of the package. Isolating the entire verification, including installs, would weaken the offline-install guarantee; keeping installs on the ambient cache preserves that check while removing only the unrelated cache-write dependency.

Consequences:

- `scripts/lib/installVerification.mjs` owns the shared isolated-environment helper; `scripts/verify-package.mjs` and `scripts/verify-consumer.mjs` reuse it.
- `npm run verify:contents`, `make pack-check` and the CI package-content step replace the bare `npm pack --dry-run` preview while retaining its allowlist assertion.
- `test/packageScripts.test.ts` guards the new script entry; published `0.1.0` and its release dry-run evidence are unchanged.
- `npm run verify:release` still performs direct `npm pack --dry-run` and `npm publish --dry-run` comparisons under ADR-043 and is not part of `make verify-all`; a local damaged cache may still require operator cache remediation for that release-specific gate.

## ADR-056 — Bounded soak/lifecycle test

Status: accepted on 2026-11-27 for the unreleased `0.2.0` work. This decision implements the selected Phase 14 robustness task; it does not authorize a version bump, tag or publication.

Decision: add `test/soakLifecycle.test.ts`, exposed as `npm run test:soak` and `make test-soak` and run in CI. The suite performs three initialize/shutdown cycles. In each cycle it opens one document, sends 64 rapid full-document edits with a lower-version stale edit, flushes pending analysis with intermediate document-symbol requests at bounded intervals, then asserts that the final document symbol is the last valid edit, that the final published diagnostics are empty, that stdout remains framed with no partial bytes, that stderr is empty, and that shutdown exits with code 0. A shared `test/helpers/rawStdioClient.ts` harness is used by both this suite and the protocol robustness suite; no production code is changed for the test.

RSS is sampled from the child process with `ps -o rss= -p <pid>` on POSIX systems and reported through Node's test diagnostics. It is advisory: no pass/fail growth threshold is asserted because JIT, GC, operating-system caching and process sampling vary by environment. Windows cycles still run and report that RSS observation is unavailable. No timing hooks, memory reporting channel, production telemetry, new dependency or editor-specific client is introduced.

Evidence: `npm run test:soak` and the full `npm run check` passed on darwin-arm64 with Node `v26.8.2` and npm `11.19.1`. The final full run covered three cycles of 64 edits in 1,060 ms with no transport or lifecycle failures. RSS observations were 76,112 → 79,520 KiB, 75,808 → 79,088 KiB and 75,344 → 78,768 KiB across six samples per cycle. Growth was treated as JIT/GC warm-up evidence, not a leak threshold.

Rationale: ADR-051 selected a deterministic soak/lifecycle test for live-coding robustness. Process-level cycles test the full stdio lifecycle and release of server state, while interleaved requests prove that rapid edits do not leave stale document state or transport corruption. Hard RSS assertions would turn host-specific memory behaviour into a flaky correctness gate, so the structural lifecycle assertions are blocking and the memory trend is recorded as advisory evidence.

Consequences:

- `test:soak` is part of the full suite and has a focused Makefile and CI entry; the package contents and runtime dependencies are unchanged.
- Memory observations are documented but are not benchmark percentiles and do not alter the Phase 8 baseline or advisory latency thresholds.
- Published `0.1.0` remains unchanged; these changes are unreleased until separately authorized.

## ADR-057 — Separate advisory installed-binary benchmark

Status: accepted on 2026-11-27 for the unreleased `0.2.0` work. This decision implements the selected Phase 14 end-to-end measurement task; it does not authorize a version bump, tag or publication.

Decision: add `scripts/benchmark-e2e.mjs` as a second, advisory benchmark harness. It packs the built server with an isolated npm cache, installs that tarball offline from the pinned lockfile into a temporary project, verifies the native parser prebuild, and launches the installed `node_modules/.bin/strudel-lsp-server` shim. One workload, `jsonrpc-installed-document-symbol`, drives five independent server processes. Each process completes five warm-up and twenty measured cycles of `textDocument/didChange` followed by a `textDocument/documentSymbol` request. Timing covers JSON-RPC framing, IPC, parsing, semantic analysis and response serialisation. Percentiles use the same nearest-rank-within-batch and median-across-batches method as the layer harness. `npm run benchmark:e2e` prints the result; `npm run benchmark:e2e:write` refreshes the machine-readable `benchmarks/end-to-end.json` report. Makefile targets and an advisory CI step are provided.

The report has `advisory: true`, p50/p95/p99, sample counts and environment metadata, but no thresholds and no entry in `benchmarks/baseline.json`. `npm run benchmark:check` therefore remains an 18-workload layer-level check, and CI runs the installed-binary harness with `continue-on-error: true`. This resolves the phase-exit wording that mentioned a baseline and advisory check in favour of ADR-051's explicit requirement to report the JSON-RPC path separately and keep it non-blocking; the roadmap records that clarification.

Evidence: on darwin-arm64 with Node `v26.8.2`, npm `11.19.1` and an Apple M4 Pro, `npm run benchmark:e2e:write` completed 100 samples in five batches with p50/p95/p99 of 0.337/0.575/0.735 ms. `npm run benchmark:check` still passed all 18 layer-level workloads, and `npm run check` passed 84/84 tests including a new contract test that asserts the report is advisory, has positive percentiles and is absent from the layer baseline. No registry package, published version or npm credential was involved.

Rationale: ADR-051 selected one end-to-end JSON-RPC/installed-binary workload with separate, advisory reporting. Process startup would dominate a per-sample spawn and would not represent editor latency, so each batch reuses one installed server while still exercising the real bin shim. Adding this workload to the committed baseline would create host-dependent warning thresholds and imply a blocking editor-latency gate that the project does not have. Keeping the report separate preserves honest layer-level targets while recording the slower full path.

Consequences:

- `scripts/lib/benchmarkStats.mjs` now owns constants and percentile helpers shared by both benchmark harnesses; layer-level behaviour and its 18 thresholds are unchanged.
- The installed-binary harness adds no production timing hook, telemetry, editor dependency or npm dependency, and the published package allowlist is unchanged.
- Published `0.1.0` remains unchanged; these changes are unreleased until separately authorized.

## ADR-058 — Independent local LSP-client smoke evidence

Status: accepted on 2026-11-27 for the unreleased `0.2.0` work. This decision implements the selected Phase 14 two-client smoke task; it does not authorize a version bump, tag or publication.

Decision: add a local-only `smoke/` tree with two independent LSP clients. VS Code `1.148.0` drives the server through `vscode-languageclient@9.0.1` from the existing prototype client dependencies; Neovim `0.12.6` drives it through its built-in LSP client. Both launch the compiled `dist/src/server.js` over stdio with their own client-side configuration outside `src/`, `test/` and the npm `files` allowlist. `scripts/smoke-clients.mjs` runs the two clients sequentially, checks structured per-client results, and refreshes `validation/client-smoke.json` only when both pass. Makefile targets and local npm scripts wrap the same commands. The CI workflow is unchanged because hosted runners do not guarantee installed editors.

Each client exercised six observable behaviours: initialize/capabilities, `didOpen` diagnostics for an unresolved call, position-aware completion for a local declaration, document symbols, `didChange` synchronization reflected in updated symbols, and clean shutdown/client stop. The committed report records both clients passing all six behaviours on darwin-arm64 with Node `v26.8.2`.

Rationale: ADR-051 requires two independent client implementations and forbids editor dependencies in the published server. Using an installed VS Code application plus Neovim's built-in client tests different configuration and request paths without installing a new root dependency or downloading an editor at validation time. Keeping the harness out of CI avoids false failures from missing editors while preserving repeatable local evidence. The VS Code extension directory links to the already-present prototype `client/node_modules` instead of copying or installing a language client into the server.

Consequences:

- No production code, default behaviour, published dependency, package allowlist, registry state or release metadata was changed by this task.
- The smoke harness is local evidence, not a blocking correctness gate or a substitute for the existing raw protocol and stdio integration suites.
- The evidence file records editor versions and behaviours rather than editor-specific implementation details in the server.
- Published `0.1.0` remains unchanged; these changes are unreleased until separately authorized.

## ADR-059 — v0.2.0 release-preparation authorization

Status: accepted on 2026-11-27 for release preparation only. The user explicitly authorized preparing `strudel-lsp-server@0.2.0` with `pedrozappa` as the named release operator. This authorization permits the version bump, versioned `CHANGELOG.md` section, GitHub release notes, exact release-candidate commit and validation of that commit. It does not authorize a Git tag, `npm publish`, deprecation, dist-tag change, GitHub release or any registry mutation; those remain separate explicit Phase 15 actions.

Decision: prepare `0.2.0` as the consolidation release selected in ADR-051. The Phase 14 behaviour is treated as release-candidate behaviour rather than an open-ended development tree. The ADR-049 bootstrap exception applies only to `0.1.0`; any eventual `0.2.0` publication must use the controlled OIDC workflow with `npm-release` approval and verified provenance.

Evidence: the authorization was given in response to a direct question naming the exact package version `strudel-lsp-server@0.2.0` and the operator `pedrozappa`. No npm credential, token, password, OTP or recovery code was supplied or recorded.

Consequences:

- `package.json` and `package-lock.json` declare `0.2.0`; dependencies, engines, published file allowlist, parser pin and metadata pins are unchanged.
- `CHANGELOG.md` has a versioned `0.2.0` section and `.github/RELEASE_TEMPLATE.md` contained prepared GitHub release notes at preparation time. Both describe deferred work; the publication wording was reconciled after ADR-060 under ADR-061.
- The exact release-candidate commit is validated with the full local gate, focused suites, corpus validation, package and consumer-install verification, dependency audits, benchmarks and client smoke evidence; results are recorded in `docs/TESTING_STRATEGY.md`.
- Published `0.1.0` remains unchanged. Phase 15 tag, publication, provenance and post-publication smoke tasks were separately authorized in ADR-060 and executed as recorded in ADR-061.

## ADR-060 — Phase 15 controlled publication authorization

Status: accepted on 2026-11-27. The user explicitly authorized publishing exactly `strudel-lsp-server@0.2.0`, tagging exactly `v0.2.0`, and using `pedrozappa` as the named release operator. The user separately authorized adding an exact `v0.2.0` deployment policy to the `npm-release` GitHub environment so the controlled workflow could run from the tag. The existing reviewer `PedroZappa` and `can_admins_bypass: false` settings remain unchanged. This authorization permits the controlled OIDC workflow, provenance verification and the ADR-046 post-publication checks. It does not permit a local publish, the ADR-049 bootstrap exception, deprecation, dist-tag changes, unpublishing, retagging or any other registry mutation.

Decision: publish the exact validated release commit `7d611a8d61dae2ab2eea21a12ce2ebdec59e4488` only through `.github/workflows/release.yml` with `npm-release` approval. ADR-049 applies only to `0.1.0`; `0.2.0` must not be published locally. Provenance absence or mismatch is a blocker rather than an assumption.

Evidence: the authorization named the exact package version, tag and operator. The environment policy was added as id `68534334` with `name: v0.2.0` and `type: tag`; the pre-existing `v*` branch policy remained. No npm credential, token, password, OTP or recovery code was supplied, read or recorded.

Consequences:

- Tag `v0.2.0` was created on the verified release commit and pushed to `origin`.
- Workflow run `46038153400` was rerun after the tag policy change; its validation job passed and the controlled publish job published the version.
- No local publish, deprecation, dist-tag change, unpublish or retag was performed. Registry and smoke evidence are recorded in ADR-061.

## ADR-061 — Phase 15 publication and smoke evidence

Status: accepted on 2026-11-27. This decision records the completed `0.2.0` publication, its verification evidence and the transient workflow-verification limitation.

Decision: treat `strudel-lsp-server@0.2.0` as published only after the controlled workflow accepted the exact artifact, registry metadata and tarball identity matched, signatures and SLSA provenance verified, and the ADR-046 smoke plan passed. The failed final step in the original workflow run is recorded honestly as a registry-visibility race; it is not treated as authorization to repeat an immutable publish.

Evidence:

- Release identity: `HEAD`, `refs/tags/v0.2.0^{commit}` and remote tag all resolved to `7d611a8d61dae2ab2eea21a12ce2ebdec59e4488`; the tracked worktree was clean.
- Controlled workflow: run `46038153400` validation job `140640438479` passed. Publish job `140640920093` ran `npm publish --access public` with OIDC and logged `+ strudel-lsp-server@0.2.0`; no local publish occurred. The immediate verification step failed with `ETARGET` because the registry was still processing the new version. The version became visible after about 40 seconds; no republish was attempted.
- Registry and tarball: `npm view` matched the release manifest and licence, `dist-tags.latest` was `0.2.0`, no deprecation was present, `gitHead` matched the release commit, `fileCount` was 138, and the downloaded tarball reproduced `dist.shasum` `17dd046d8d682216fd8dd6e56df6277f78eab2f2` and `dist.integrity` `sha512-r/jcuM8KkGJH+6EIYWaqH1dmydgMNCJvp2lgSVr96nd9EgpKBoSeJhCEmpS2ExhX+Db4vtMeBrkkNx9F39bzQw==`.
- Signatures and provenance: `npm audit signatures --json --include-attestations` on the clean public-registry install reported `invalid: []` and `missing: []`, with `strudel-lsp-server` verified. The registry attestation endpoint returned two attestations including SLSA v1; the subject name and digest, `refs/tags/v0.2.0`, repository, `.github/workflows/release.yml` and resolved commit `7d611a8d61dae2ab2eea21a12ce2ebdec59e4488` all matched the release.
- Smoke checks: isolated local and global installs used fresh caches outside the repository. Both installed manifests, `LICENSE`, documented PATH launch and installed stdio `initialize`/`initialized`/`shutdown`/`exit` handshake passed. Environment was darwin-arm64 with Node `v26.8.2`, npm `11.19.1`, registry `https://registry.npmjs.org/`, `legacy-peer-deps=false` and empty `omit`; no secrets were recorded.
- Release record: GitHub release `v0.2.0` was published from the tag with no assets, using `.github/RELEASE_TEMPLATE.md` and linking to the versioned changelog section. A validation-only workflow dispatch on the same tag, run `46040246152`, failed at `npm publish --dry-run` parity after publication because npm rejects dry-runs for an existing immutable version; no publish was attempted in that run.

Consequences:

- `0.2.0` is the latest published release and `0.1.0` remains available.
- The workflow-verification race and post-publication dispatch limitation are documented rather than hidden; neither invalidates the independently verified published artifact.
- Documentation and release notes were reconciled from prepared-candidate wording to published-release wording.
- No deprecation, dist-tag change, unpublish or retag occurred, and no credential, token, password, OTP or recovery code was exposed.

## ADR-062 — Publication-state-aware release verification

Status: accepted on 2026-11-27 after the `0.2.0` publication was complete. This decision hardens the release verifier for repeat runs. It does not alter the published artifact, registry state, Git tag or GitHub release, and it does not authorize another publication.

Problem: `scripts/verify-release.mjs` used `npm publish --dry-run` as a repeatable content-parity gate. npm applies immutable-version rules to dry-runs too, so every rerun after `0.2.0` existed failed with `You cannot publish over the previously published versions: 0.2.0`. Run `46038153400` attempt 3 and validation-only dispatch `46040246152` failed at that step even though attempt 2 had published and independently verified the artifact. The same error was reproduced from a clean temporary copy.

Decision: make verification publication-state aware. The verifier first calls `npm view <package>@<version> --json` and treats an `E404` response as an unpublished candidate. For unpublished candidates, the existing `npm pack --dry-run` versus `npm publish --dry-run` comparison is unchanged. For versions already on the registry, the verifier skips the publish dry-run and instead compares the locally packed artifact with registry `name`, `version`, `license`, `gitHead`, `dist.shasum`, `dist.integrity` and `dist.fileCount`. File allowlist, local file-size, licence-text and executable checks run in both paths. Published-version verification must run from the immutable release commit so its README and compiled sources reproduce the immutable tarball. The workflow-dispatch input now states this requirement and accepts an optional `ref`, letting a dispatch from `main` use the updated verifier while checking out `v0.2.0`; the push-tag publish path is unchanged and workflow dispatch still cannot publish.

Rationale: dry-run parity is a pre-publication gate, not a repeatable post-publication gate. Registry identity comparison is deterministic, needs no credentials and performs no registry mutation. Keeping the pre-publication path unchanged preserves the original release gate; rejecting a mismatched `gitHead` or tarball digest prevents a later commit from being mistaken for the published release.

Consequences:

- A workflow dispatch from the updated `main` with `ref: v0.2.0` can validate the published artifact instead of failing on npm immutability; push-tag reruns of the historical tag still use that tag's old workflow until a new tag is created.
- `npm run verify:release` still passes on an unpublished candidate version; a simulated `0.2.1` candidate reproduces the unchanged 138-file pack/publish parity path.
- The published `0.2.0` tarball, provenance, tag, release notes and registry metadata remain unchanged.
- No deprecation, dist-tag change, unpublish, retag, local publish or credential handling was introduced.

## ADR-063 — Initial v1 stability charter

Status: accepted on 2026-11-27 for the proposed feature-expanded route, with a Phase 26 frozen-baseline amendment recorded at the end of this ADR. The amendment supersedes the initial capability and configuration bullets below while retaining them as historical charter context. It does not authorize feature implementation, a version bump, a tag or publication.

Problem: ADR-033 reserves `1.0.0` for a separate stability decision. ADR-034 requires its first-release configuration exception to be revisited before a stability commitment. The feature-expanded roadmap adds semantic depth, mini-notation structure, editor ergonomics and scale work before `1.0.0`, so the contract must state what is already stable, what is a known limitation, what is an additive candidate and what is a standing non-goal.

Decision: define the initial v1 public contract as follows.

- **Package and transport:** the package remains the unscoped npm package `strudel-lsp-server`, with the `strudel-lsp-server` executable launching `dist/src/server.js` over standard LSP stdio. The server remains editor-agnostic, ESM and AGPL-3.0-or-later. ADR-064 retains the npm `files` allowlist of compiled `dist/src` outputs and `LICENSE`; every v1 artifact must include the executable and licence and must remain installable offline after installation.
- **Runtime and platforms:** Node.js `^24.0.0 || ^26.0.0` with npm `>=11 <12`, declared through `engines`. The supported matrix is Linux x64 with glibc, macOS arm64 and Windows x64 across both Node majors. Linux arm64, macOS x64 and Windows arm64 remain best-effort parser prebuild targets until explicitly validated.
- **Stable capability baseline:** incremental text synchronisation; diagnostics through `textDocument/publishDiagnostics`; completion with the `.` trigger; hover; signature help with `(` and `,` triggers; definition; references; document symbols; on-demand workspace symbols without resolve; document formatting for the whole document only; full-document semantic tokens with `range: false` and no delta support; rename with `prepareProvider`; and code actions limited to `quickfix` and `refactor.inline` with `resolveProvider: false`. Every advertised provider must be backed by passing feature, protocol and live-coding tests.
- **Deliberately unsupported at the charter baseline:** completion resolution, range or on-type formatting, semantic-token range and delta requests, `workspaceSymbol/resolve`, folding ranges, selection ranges, inlay hints, call hierarchy, implementation and type-definition requests, TCP transport, and editor-specific core dependencies. Capabilities added in Phases 20–24 become part of the v1 contract only when implemented, advertised and frozen in Phase 26; earlier blanket deferrals of folding, selection ranges, inlay hints and call hierarchy are superseded by proposed Phase 23 rather than treated as standing non-goals.
- **Configuration:** the only custom settings section is the standard LSP `strudelLsp` section delivered through `workspace/configuration` or `workspace/didChangeConfiguration`. `diagnostics.enabled` defaults to `true`; `diagnostics.severity` is an optional map to `error`, `warning`, `information`, `hint` or `off`; omitted or invalid values retain provider defaults. This surface is stable-additive for v1: its existing keys, defaults and semantics are stable, while new optional sections or diagnostic codes may be added in a MINOR release. Renaming or removing a key or code, changing a default that alters diagnostics, or exposing internal engine settings is breaking. Formatting preferences continue to come from standard LSP `tabSize` and `insertSpaces`; no editor-specific configuration file is introduced.
- **Diagnostic codes:** `syntax-error`, `unknown-global`, `unknown-pattern-method`, `empty-group`, `unmatched-close`, `mismatched-close` and `empty-step` are stable identifiers with stable suppression semantics. Adding a code is additive; removing or renaming one, or changing when a code is reported in clean versus incomplete input, is breaking unless required by a correctness fix recorded in the changelog.
- **Language and dependency pins:** the supported Strudel snapshot is `1.2.6` for core, mini and transpiler semantics with `@strudel/reference@1.2.2` JSDoc records. Runtime pins are `tree-sitter@0.25.1`, `tree-sitter-strudel@2.0.2`, `vscode-languageserver@11.0.1` and `vscode-languageserver-textdocument@1.0.16`, reproduced by the committed lockfile. The grammar is consumed as an npm dependency and is never vendored. ADR-065 records the detailed update policy and makes these pins the accepted compatibility boundary; any parser, metadata or Node pin change requires corpus validation, compatibility reruns and an explicit SemVer assessment.
- **Known limitations:** unresolved references are conservatively not reported, signature fidelity is limited, mini-notation analysis is lexical rather than a full language AST, no persistent workspace index or file watcher exists, and the two upstream grammar gaps for `%` modulo in JavaScript expressions and `//` inside strings are formally accepted for the pinned parser by ADR-065. Performance evidence reports p50/p95/p99 from advisory harnesses; `1.0.0` makes no editor-perceived latency SLA unless Phase 26 accepts blocking thresholds.
- **Standing non-goals:** a complete JavaScript or TypeScript compiler/type checker, standalone binary distribution instead of the npm package, editor-specific dependencies in the server core, production telemetry, copying the grammar or generated parser into this repository, and a persistent workspace index or file watcher as a prerequisite for navigation. Bounded on-demand cross-file navigation may be added under Phase 23 without overturning this non-goal.
- **Amendment and SemVer:** pre-`1.0.0` development follows ADR-033. From `1.0.0`, a PATCH is a backward-compatible correction, a MINOR is a backward-compatible contract extension such as a new capability, optional setting or diagnostic code, and a MAJOR is any removal or incompatible change to the capability matrix, configuration keys and defaults, diagnostic-code identity, supported runtime/platform floor, or Strudel language interpretation. Deprecated contract elements must remain functional through at least one MINOR before removal in a MAJOR. Phase 26 records the final frozen matrix and any deviations from this charter.

Rationale: the current implementation already has substantial evidence, but a stability claim requires an explicit boundary rather than a feature count. The focused diagnostics settings introduced in ADR-052 answer ADR-034's configuration question without exposing engine internals. Treating the existing keys and codes as stable-additive lets editors rely on them while preserving room for the feature-expanded phases. Classifying parser gaps, unresolved references and advisory performance as known limitations keeps `1.0.0` honest, and classifying compiler work, binary distribution and editor coupling as non-goals preserves the architecture in `AGENTS.md` and `docs/PROJECT_SPEC.md`.

Consequences:

- ADR-063 is the authoritative baseline for the v1 contract; Phase 26 freezes the published `0.5.0` baseline, while the final `v1.0.0` matrix remains pending the ADR-077 gate. This decision does not make `1.0.0` available for publication.
- ADR-034's configuration exception is resolved for the v1 route: diagnostics settings are stable-additive, while Strudel version selection remains deferred and is not advertised.
- `docs/LSP_FEATURES.md` classifies implemented capabilities, known limitations, additive candidates and standing non-goals; `docs/TESTING_STRATEGY.md` records the contract-test plan.
- Phases 20–24 must add or update contract tests when they change the advertised capability surface or configuration schema.
- No source behaviour, package version, tag, release or registry state changes are made by this decision.

## ADR-063 Phase 26 amendment — frozen `0.5.0` baseline

Status: accepted on 2026-11-27. The user explicitly selected “Freeze baseline only” when asked how to handle the unimplemented ADR-077 additions. This amendment freezes the capability and configuration surface published in `strudel-lsp-server@0.5.0`. It does not freeze the final `v1.0.0` matrix, implement the ADR-077 additions, authorize `1.0.0`, or change a tag, publication or registry state.

Problem: the initial charter deliberately predated Phases 20–24. Phases 20, 21 and 24 added semantic depth, a recovery AST, real-corpus benchmarks, incremental reuse and opt-in timing without changing advertised capabilities or diagnostic codes. Phases 23 and 25 added and published several editor capabilities. ADR-077 later added further v1 goals that are still unimplemented. The contract therefore needs a precise frozen baseline without pretending that planned additions are already stable.

Decision:

- **Frozen capability surface:** incremental text synchronisation; diagnostics through `textDocument/publishDiagnostics` with the seven stable codes from the initial charter; completion with the `.` trigger and `completionItem/resolve`; hover; signature help with `(` and `,` triggers, including pinned curated and inferred user signatures; definition and references, including explicit relative `.strudel` imports under the bounded workspace scan; document symbols; on-demand workspace symbols with client-gated `workspaceSymbol/resolve`; whole-document and range formatting; full-document semantic tokens with `range: false`, `full: true` and no delta support; rename with `prepareProvider`; folding ranges; selection ranges; opt-in inlay hints; call hierarchy; and code actions with exactly `quickfix`, `refactor.inline` and `refactor.extract`, with `resolveProvider: false`.
- **Frozen configuration surface:** the standard `strudelLsp` LSP section carries `diagnostics.enabled`, the existing `diagnostics.severity` map and `inlayHints.enabled`. Diagnostic defaults and suppression semantics remain unchanged; `inlayHints.enabled` defaults to `false`. Strudel version selection and internal engine settings remain unexposed. New optional keys may be additive under the ADR-063 SemVer rule, but removing or renaming a key or changing a default that alters behavior is breaking.
- **Frozen unsupported surface:** declaration, type definition, implementation, document highlight, document link, color, code lens, on-type formatting, linked editing, inline value and moniker providers remain unadvertised; pull diagnostics, semantic-token range and delta requests, persistent workspace indexing, file watching and TCP transport remain outside the contract. Negative capability assertions for these providers remain authoritative until an explicitly authorized implementation updates them.
- **Phase mapping:** Phases 20, 21 and 24 contributed implementation and evidence but no new advertised capability or diagnostic code. Phase 23 contributed the additional advertised providers and resolve behavior listed above, published in `0.5.0` under ADR-076. No Phase 24 timing recorder is exposed as a setting or production telemetry.
- **Amendment control:** the frozen baseline is closed to removal or incompatible change. The only pre-`1.0.0` additions currently contemplated are the ADR-077 goals; each must pass its feature, protocol, live-coding and negative-capability gate and then be recorded in an explicit re-freeze before inclusion in the final matrix. Any other v1 addition requires a new decision. Post-v1 additions follow the ADR-063 MINOR rule. No planned provider is advertised by this amendment.

Rationale: freezing the published baseline gives editors a reliable contract for the capabilities already released, while keeping ADR-077 honest as pending work. Treating semantic and performance work as internal preserves the distinction between implementation depth and public protocol surface. Requiring an explicit re-freeze prevents a roadmap entry or an isolated passing test from silently changing the v1 contract.

Consequences:

- Phase 26's baseline-freeze task is complete; the final capability-matrix freeze remains blocked until every ADR-077 goal is implemented and verified or explicitly deferred under ADR-077.
- `docs/LSP_FEATURES.md` and `docs/TESTING_STRATEGY.md` describe the published surface as frozen and the ADR-077 additions as pending amendments.
- Existing `initialize` and negative-capability tests continue to reflect the frozen baseline. Contract tests for the frozen matrix remain a separate Phase 26 task.
- No source behaviour, package version, tag, publication, release note or registry state is changed by this amendment.

## ADR-064 — Release readiness: package contents, support guidance and SBOM

Status: accepted on 2026-11-27 for Phase 17 of the proposed feature-expanded route. This decision records the npm file-selection policy, user support contract and SBOM/attestation decision. It does not authorize a version bump, tag, publication or registry mutation.

Problem: Phase 17 requires explicit decisions on the npm `files` allowlist and on SBOM or additional release attestation generation, plus user-facing guidance about the diagnostic and log details needed to investigate a report. The published `0.2.0` tarball and its release notes are immutable evidence and must not be rewritten to describe later work.

Decision:

- **Package contents:** retain `package.json` `files` as exactly `['dist/src', 'LICENSE']`. npm always includes `package.json` and `README.md`. The published artifact therefore contains compiled JavaScript, TypeScript declarations and generated source maps under `dist/src`, plus the licence, package manifest and README. It does not contain `CHANGELOG.md`, TypeScript sources, tests, scripts, benchmarks, prototype clients or grammar sources. Generated maps and declarations are part of the compiled `dist/src` outputs; excluding them would be a separate packaging change requiring its own release and verification update.
- **Verification:** the existing `scripts/verify-package.mjs`, `scripts/verify-release.mjs`, `test/packageScripts.test.ts` and release-workflow contract remain authoritative for this allowlist. Phase 17 adds documentation-contract tests that connect the recorded decision, the manifest and the verifiers, rather than changing the tarball contract.
- **Support guidance:** `README.md` contains a stable `Reporting problems` section. Reports must identify the package and Node/npm versions, platform and architecture, editor or client and launch command, a minimal reproduction, expected and actual behaviour, and the diagnostic code, message and range. Clients should supply the relevant LSP trace or server stderr captured by the client, not raw server stdout, which is the LSP protocol stream and may contain full document contents. All reports must redact credentials, private keys, internal URLs, private workspace paths and composition text the reporter does not want disclosed.
- **SBOM and attestations:** do not generate an SBOM or add a new release attestation tool in Phase 17. The committed lockfile records dependency identity for source builds, while published releases continue to use npm signatures and OIDC-generated SLSA provenance verified by `npm audit signatures` in the controlled workflow. No CycloneDX, SPDX or other SBOM dependency is introduced, and no separate artifact is attached to GitHub releases. Phase 26 reviews this decision before the v1 freeze; changing it requires an explicit ADR and dependency-approval request if a tool is needed.
- **Historical evidence:** the `0.2.0` release body in `.github/RELEASE_TEMPLATE.md`, its 138-file tarball evidence and its point-in-time test counts remain historical records. They are not reused as current `v0.3.0` or v1 evidence.

Rationale: the minimal allowlist already passed clean-install, consumer-install and publication verification, and changing it would invalidate the comparability of future tarballs with the published release for no demonstrated user need. Source maps and declarations are already emitted under `dist/src`, so the decision states the existing artifact precisely rather than implying a new inclusion. A README support section keeps guidance with the package and avoids adding an editor-specific template. Existing npm provenance and signatures provide supply-chain evidence without an unapproved dependency; deferring SBOM generation keeps the release process simple until a concrete consumer or compliance requirement exists.

Consequences:

- `package.json`, the package scripts and the compiled artifact are unchanged by Phase 17.
- Documentation-contract tests detect drift between ADR-064, the manifest, the verifiers, the README support section and the historical `0.2.0` release body.
- Support requests have a documented, privacy-preserving evidence checklist.
- No SBOM file, attestation tool, dependency, release asset, tag or registry change is introduced.
- Phase 26 must revisit the SBOM decision as part of the final v1 readiness review; ADR-080 records that review and keeps the decision unchanged for the candidate tree.

## ADR-065 — Parser, metadata and platform compatibility closure

Status: accepted on 2026-11-27 for Phase 18 of the proposed feature-expanded route. This decision closes the compatibility boundary for the pinned Strudel snapshot, parser and platform matrix. It does not authorize a dependency upgrade, package version bump, tag, publication or registry mutation.

Problem: Phase 18 must resolve or formally accept the two known upstream grammar gaps, distinguish the supported Strudel language snapshot from the older JSDoc reference package used to generate metadata, define dependency-update triggers, and confirm the supported runtime/platform boundary. ADR-063 defers the detailed update policy to this phase and records SemVer rules that later upgrades must respect.

Decision:

- **Supported Strudel snapshot:** the supported language snapshot is Strudel `1.2.6`, represented by `@strudel/core@1.2.6`, `@strudel/mini@1.2.6` and `@strudel/transpiler@1.2.6`. `@strudel/reference@1.2.2` is the pinned generated JSDoc source for `576` committed catalog records; its version is metadata provenance, not an alternative or second supported Strudel language version. Per-workspace Strudel version selection remains unexposed.
- **Accepted upstream parser gaps:** the two gaps observed with `tree-sitter-strudel@2.0.2` are formally accepted for this pinned snapshot: `%` modulo in JavaScript expressions and `//` inside string literals such as sample URLs. Seven corpus examples expose them; semantic analysis still completes for all seven with in-bounds ranges. The grammar remains a versioned npm dependency and is not vendored, patched or replaced with a local workaround. A later parser upgrade may close either gap only after minimal-case checks, the separate parser suite, full corpus validation and a documented review of changed diagnostics.
- **Supported matrix:** Linux x64 with glibc, macOS arm64 and Windows x64, each on Node.js 24 and 26 with npm 11.x, remain the supported and CI-validated matrix. Linux arm64, macOS x64 and Windows arm64 have parser prebuilds but remain best-effort until separately validated and accepted by a later ADR.
- **Dependency-update policy:** any dependency pin change requires an explicit ADR, evidence and a SemVer assessment under ADR-033 before `1.0.0` and ADR-063 from `1.0.0`.

  | Change                                    | Required validation before acceptance                                                                                                                                                    | SemVer treatment from `1.0.0`                                                                                                                                                         |
  | ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | Strudel core, mini, transpiler, reference | Regenerate metadata when the authoritative source changes; run the metadata, parser-independent semantic and mini-notation suites; rerun the full corpus and review the committed report | PATCH for non-semantic provenance corrections with identical generated facts; MINOR for compatible metadata or syntax additions; MAJOR for changed language interpretation or removal |
  | `tree-sitter-strudel` or `tree-sitter`    | Run the separate parser suite, full corpus validation and clean-install matrix; reassess the accepted gap set and semantic-engine results                                                | PATCH without observable syntax-tree or semantic changes; MINOR for compatible additive syntax; MAJOR for incompatible syntax-tree or semantic behaviour                              |
  | Node.js or npm                            | Update `engines`, lockfile and compatibility CI; run the full matrix, package and consumer verification and installed stdio checks                                                       | MINOR may add a supported runtime; MAJOR raises the floor, drops a runtime or drops a supported platform                                                                              |

- **Regeneration and rerun triggers:** metadata is regenerated deliberately only after an authoritative Strudel source pin changes; a package version bump alone never triggers a new language snapshot. Corpus validation must be rerun for parser, metadata, semantic-engine, mini-notation or corpus-source changes, and an unchanged report still requires deliberate regeneration plus review. Compatibility validation must be rerun for runtime, native-parser or dependency changes; the exact release candidate repeats the full gate under the future `v0.3.0` release decision.
- **Accepted corpus baseline:** the refreshed report remains byte-identical with 484 examples, 477 clean parses, seven accepted parser-gap examples and zero invariant failures. The 1,308 unresolved references are an accepted conservative baseline because runtime globals and sample names are outside the pinned metadata; they are not speculative diagnostics. Phase 20 may reduce that baseline with evidence and an explicit report update.

Rationale: the pinned parser gaps affect a small, identified set of authoritative examples and do not prevent semantic analysis, while vendoring or patching an AGPL parser would weaken reproducibility and the external-parser architecture. The older reference package supplies generated JSDoc facts and must not be presented as a different Strudel target. Explicit triggers keep metadata regeneration, corpus reruns and compatibility reruns deliberate, and the ADR-063 SemVer rules prevent deprecating the two upstream gaps into silent contract changes.

Consequences:

- Phase 18 is complete. No parser, metadata, dependency, source behaviour, package version, tag or registry state is changed by this decision.
- `validation/real-corpus.json` was regenerated from the final pins and remained byte-identical; its accepted gap set and unresolved-reference baseline are documented rather than hidden.
- Documentation now distinguishes the Strudel `1.2.6` language snapshot from the `@strudel/reference@1.2.2` JSDoc source.
- Future dependency changes follow the table above and require new evidence; a parser upgrade may narrow the accepted limitations but is not authorized here.
- No `v0.3.0` publication is authorized by Phase 18; Phase 19 still requires an exact publication ADR naming the version, tag and operator.

## ADR-066 — Phase 19 controlled publication authorization

Status: accepted on 2026-11-27. The user explicitly authorized publishing exactly `strudel-lsp-server@0.3.0`, tagging exactly `v0.3.0`, and using `pedrozappa` as the named release operator through the controlled OIDC workflow with `npm-release` approval. This authorization permits the version bump, versioned changelog, version-specific release notes, exact release-candidate validation and commit, an exact `v0.3.0` deployment branch policy for the `npm-release` environment, creation and push of the exact tag, workflow publication, provenance and post-publication smoke checks, and a GitHub release generated from the exact candidate. It does not permit a local publish, the ADR-049 bootstrap exception, deprecation, dist-tag changes, unpublishing, retagging or any other registry mutation.

Problem: Phase 19 cannot begin from the roadmap alone; it requires an exact authorization record that binds the package version, Git tag and operator. The published `v0.2.0` release body in `.github/RELEASE_TEMPLATE.md` is immutable historical evidence and cannot be reused or rewritten as `v0.3.0` release notes.

Decision: publish the exact validated candidate only through `.github/workflows/release.yml` with `npm-release` approval. ADR-049 applies only to `0.1.0`; `0.3.0` must not be published locally. The `0.3.0` changelog section and user-facing notes are generated from the exact candidate in `.github/RELEASE_NOTES_v0.3.0.md`, while `.github/RELEASE_TEMPLATE.md` remains the published `0.2.0` record. The exact candidate commit and publication evidence are recorded later in ADR-067 rather than asserted before validation.

Evidence: the authorization was given through direct questions that named the exact npm version `strudel-lsp-server@0.3.0`, the exact tag `v0.3.0`, the operator `pedrozappa`, and confirmation to publish through the controlled OIDC workflow. No npm credential, token, password, OTP, recovery code or private key was supplied, read or recorded. A read-only registry check before preparation returned `E404` for `0.3.0`, confirming that the candidate version was unpublished.

Consequences:

- `package.json` and `package-lock.json` declare `0.3.0`; dependencies, engines, published file allowlist, parser pin and metadata pins are unchanged.
- A deterministic contract test records the exact version, tag and operator authorization and verifies that the historical `0.2.0` release body remains unchanged.
- The exact candidate must pass the full local gate, corpus validation, package and consumer verification, dependency audits, benchmarks and client smoke runs before the tag is created.
- The exact `v0.3.0` tag is created only after that gate and must point to the validated candidate commit; exact-tag CI must pass before workflow publication.
- Published `0.2.0` and `0.1.0` remain unchanged. No registry mutation other than the controlled `0.3.0` publish is authorized.

## ADR-067 — Phase 19 publication and smoke evidence

Status: accepted on 2026-11-27. This decision records the completed `strudel-lsp-server@0.3.0` publication from tag `v0.3.0` by operator `pedrozappa`, its verification evidence and the transient workflow-verification limitation. It does not authorize another publication or registry mutation.

Problem: ADR-066 authorized the exact release but required evidence to be recorded after the immutable candidate, tag and workflow run existed. A controlled publish that succeeds while its final verification step races registry propagation must not be mistaken for a failed publish or used to justify republishing.

Decision: treat `strudel-lsp-server@0.3.0` as published only after exact-tag validation and trusted publish completed, and after registry identity, tarball integrity, signatures, SLSA provenance and installed-package behaviour were independently verified from the published artifact. Record the final workflow-step `ETARGET` as a visibility race, not a reason to repeat the immutable publish.

Evidence:

- Release identity: at publication, `HEAD`, `refs/tags/v0.3.0^{commit}` and remote `refs/heads/main` resolved to `b3451e283986b576b526534136026adba0bf5217`; the tracked worktree was clean before tag creation. Remote `refs/tags/v0.3.0` pointed to annotated tag object `787fccb333e5c03bd6615f17167c252db440d5d9`, which peels to that commit. The exact `npm-release` tag policy was created with id `68542906`.
- Controlled workflow: run `46049593155` validation job `140677309030` passed. Publish job `140677717483` ran `npm publish --access public` with OIDC under the gated `npm-release` environment and logged `+ strudel-lsp-server@0.3.0`; no local publish occurred. The final `Verify published signatures and attestations` step failed with `ETARGET` because npm had not yet propagated the new version; the version became visible after roughly two to three minutes. No republish was attempted.
- Registry and tarball: `npm view strudel-lsp-server@0.3.0 --json` matched the release manifest, licence and `gitHead` `b3451e283986b576b526534136026adba0bf5217`; `dist-tags.latest` was `0.3.0` with no deprecation, `fileCount` was 138, `dist.shasum` was `8ad0ac52f1443648c38b372532d0f2d5306e72d7`, and `dist.integrity` was `sha512-qS3nmxxIKdJHGrSfqaiiL16epy9GYSamdqizZ9Bpb+Yu1EtRAqV/su3lm3tt4JHId9WtjJfTfcGJ2Rf0YbFCQQ==`. An independently downloaded tarball reproduced both digests. `RELEASE_TAG=v0.3.0 RELEASE_OPERATOR=pedrozappa npm run verify:release` passed on the immutable commit using the publication-state-aware registry comparison instead of a second publish dry-run.
- Signatures and provenance: fresh-registry `npm audit signatures --json --include-attestations` reported `invalid: []` and `missing: []`. The registry attestation endpoint returned two attestations, including SLSA v1; its subject digest matched the published integrity, and its workflow ref `refs/tags/v0.3.0`, repository, `.github/workflows/release.yml` path and resolved commit matched the release run.
- Smoke checks: isolated fresh-cache local and global installs produced the expected `0.3.0` manifests, executable mapping and AGPL notice. The documented PATH command completed an `initialize`/`initialized`/`shutdown`/`exit` handshake, and `npm ls --global` listed `strudel-lsp-server@0.3.0`. Environment was darwin-arm64 with Node `v26.8.2`, npm `11.19.1`, registry `https://registry.npmjs.org/`, `legacy-peer-deps=false` and empty `omit`; no secrets were recorded.
- Release record: GitHub release `v0.3.0` was published from the exact tag with no assets at <https://github.com/PedroZappa/strudel-lsp-server/releases/tag/v0.3.0>. Its 9,646-character body matched `.github/RELEASE_NOTES_v0.3.0.md` exactly; `.github/RELEASE_TEMPLATE.md` remains the immutable published `0.2.0` body.

Consequences:

- `0.3.0` is the latest published release; `0.2.0` and `0.1.0` remain available.
- Phase 19 is complete. Post-publication documentation reconciles the prepared-candidate wording with the published state and records the immutable tarball limitation and workflow-verification race rather than hiding them.
- The immutable `0.3.0` tarball contains the candidate README that names `0.2.0` as latest; the repository README is corrected after publication. Changing the package README requires a separately authorized new release.
- The workflow's final visibility-race failure does not invalidate the independently verified published artifact and is not authorization to rerun the publish. A later defect must be fixed in a new version through the same controlled workflow.
- No local publish, republish, manual dist-tag change, deprecation, unpublish, retag, credential handling or other registry mutation occurred.

## ADR-068 — Conservative semantic depth and additive signatures

Status: accepted on 2026-11-27 for Phase 20. This decision adds evidence-backed semantic resolution and additive signature data to the parser-independent engine. No package version bump, tag, publication, dependency change or registry mutation is authorized; Phase 22 still requires an exact publication ADR.

Problem: Phase 20 must reduce conservative unresolved references without guessing, infer common parameter types only from reliable syntax evidence, model richer callable signatures and record deliberate corpus drift. The semantic engine must remain independent of Tree-sitter APIs and live-coding fixtures must not gain speculative diagnostics.

Decision:

- **Unambiguous generated aliases:** generated synonym strings are indexed as global or Pattern-method alias records only when one generated record owns the alias and no conflicting record uses that name in the target namespace. An alias preserves the target's description, examples, parameters, mini-notation argument positions and curated signatures, and records `aliasOf`. Ambiguous synonyms (`delayt`, `dt`, `ir`) and aliases outside the global/Pattern-method boundary are skipped. The database `catalogVersion` now hashes generated identity, scope, `memberOf` and synonyms together with manual and runtime inputs so future alias drift requires deliberate review.
- **Sample names:** a string literal creates a sample symbol and reference only when it is an identifier-like, plain double-quoted value in a catalog-declared mini-notation argument and `SemanticCatalog.getSample` returns an explicit catalog entry. The reference range covers the unquoted name. No sample is inferred from JSDoc examples, mini-notation steps or completion labels, and the default catalog contains no sample records.
- **Usage-based parameter inference:** a parameter declared in a function or parenthesized arrow formal parameter list is inferred as `Pattern` only when the body uses it as the receiver of a known Pattern method that is not ambiguous with a common JavaScript method, nested function bodies are excluded and every collected observation agrees. Generic JS method names such as `slice` and `every`, unknown methods and mixed evidence are treated as counter-evidence so the parameter remains `Unknown`. Parameter declaration ranges always cover the identifier, including default and rest parameters, so rename and definition stay accurate. This is a bounded inference, not a JavaScript type checker.
- **Additive signatures:** `SemanticSignature` carries a label, optional documentation, parameter labels with `optional`/`rest` markers and a `catalog` or `user` source. Curated signatures with pinned Strudel source evidence are added for `s`, `cat`, `stack` and `Pattern.euclid`; generated JSDoc parameter lists remain the fallback. The curated `s` signature has one user-facing `sound` argument because `n` and `gain` are control names, and `euclid` has two user-facing arguments because its registered `pat` parameter is the injected method receiver. Equivalent signatures compare structurally rather than by object identity. User functions and arrow functions expose signatures derived from formal parameters and inferred parameter types. `SignatureHelpResult` exposes multiple signatures and an `activeSignature`, and the LSP layer maps them without editor-specific behaviour.
- **Signature-help hardening:** alias calls present the alias name in signature labels; catalog fallback is suppressed when a resolved binding is not a catalog symbol; rest signatures clamp `activeParameter` to a declared parameter index for LSP conformance; curated signatures inherit generated signature and parameter documentation when they do not supply their own; and empty curated signature arrays fall back to generated parameters. User rest parameters are read conservatively from the pinned grammar's `error`-node shape. Definition and rename ranges always use identifier nodes for default and rest parameters rather than the full initializer.
- **Deliberate corpus evidence:** the accepted report changed from catalog hash `b8eed909` to `0243e023`, symbols from 697 to 726, unresolved references from 1,308 to 1,277 and mini-notation arguments from 347 to 364. Parse, invariant, parser-gap and incremental counts are unchanged. The Phase 20 baseline of 1,277 unresolved references is documented rather than hidden.

Evidence: pinned generated metadata contained 172 distinct synonym strings, of which three were ambiguous; unambiguous aliases resolved 31 previously unresolved call-style references and exposed 17 additional mini-notation argument contexts. A one-off aggregate analysis of the 1,277 remaining references classified 913 method-style uses of catalog globals that are not registered Pattern methods, 252 other method uses outside the Pattern catalog, 100 unknown values and 12 unknown calls. Those categories remain unresolved rather than reported as diagnostics. Pinned Strudel source also corrected two curated arities that had mistaken internal registration parameters for user-facing arguments. The full gate passed 103/103 tests with focused semantic, metadata and feature suites of 11/6/33 tests, including regression coverage for shadowed builtins, ambiguous receiver inference, alias labels, rest active-parameter clamping, generated-documentation preservation, empty-signature fallback, user rest parameters and default-parameter rename ranges. `npm run validate:corpus` passed only after the report was deliberately regenerated and its diff reviewed. The complete gate and package evidence are recorded in `docs/TESTING_STRATEGY.md`.

Rationale: generated synonyms are authoritative when unique, while sample names and Pattern-method registrations are not present in the pinned metadata and must not be guessed. Receiver usage gives a narrow, explainable signal for common Strudel parameters without rebuilding JavaScript semantics. An additive signature model preserves the generated fallback, allows evidence-backed curation and makes overload selection possible without changing LSP capabilities.

Consequences:

- Completion, hover and reference resolution now see unambiguous aliases; ambiguous and out-of-scope synonyms stay unresolved.
- Sample-name resolution is a metadata-driven mechanism with negative-coverage tests, not a claim that the default catalog knows every sample.
- Signature help can present curated signatures, overload-capable multi-signature results and inferred user signatures; selection is arity-based rather than type-based, shadowed builtins no longer receive catalog fallback, and unknown callables still produce no signature help.
- Bare identifier arrow parameters remain outside the modeled formal-parameter shapes and are documented as a limitation rather than inferred speculatively.
- `validation/real-corpus.json`, compatibility documentation and contract tests record the new baseline; the historical Phase 18 baseline remains point-in-time evidence in ADR-065 and the immutable `0.3.0` release notes.
- No diagnostic code, LSP capability, dependency, package version, tag or registry state changes.

## ADR-069 — Additive mini-notation recovery AST

Status: accepted on 2026-11-27 for Phase 21. This decision adds a Strudel-owned structural view over the existing mini-notation lexer. No package version bump, tag, publication, dependency change or registry mutation is authorized; Phase 22 still requires an exact publication ADR.

Problem: the published lexical submodel reports only token boundaries and four structural faults. It cannot answer group-nesting, operator-target or recovery-state questions, but replacing it with a full Strudel compiler would violate the project boundary and turn incomplete live-coding input into cascading errors. Phase 21 must improve structure and recovery while preserving conservative diagnostics, incremental reuse and offline operation.

Decision:

- **Strudel-owned AST:** `src/miniNotation/ast.ts` builds a `MiniNotationAst` from the pinned lexical tokens. It is fed by `analyzeMiniNotation`, exposed additively as `MiniNotationAnalysis.ast`, and imports neither Tree-sitter nor `@strudel/mini` runtime/parser code. Node kinds are `sequence`, `subsequence`, `alternation`, `polymeter`, `euclid`, `step`, `rest`, `number`, `operator`, `unknown` and `error`; groups own their nested children, operator nodes retain the pinned lexical category and the range of the preceding node in the same group, and `empty`/`incomplete` flags describe recovery state.
- **Absolute ranges and reuse:** every node and operator target range is an absolute document range. `cloneStatementAnalysis` shifts AST ranges with tokens and issues during unchanged-statement reuse, so prepending, inserting and removing text before a mini argument preserves structure without reanalysis. Semantic AST tests read only the Strudel-owned contracts and never use Tree-sitter APIs.
- **Recovery without new diagnostics:** mismatched or unmatched closers become `error` nodes carrying the existing `mismatched-close` or `unmatched-close` code and the already-computed expected closer. Unclosed groups and trailing separators or operand-taking operators are marked `incomplete`; unsupported characters remain `unknown`. No new diagnostic code is introduced, and incomplete or unsupported mid-edit states still produce no diagnostic.
- **Conservative feature extension:** hover selects the smallest AST node or lexical token at the cursor, so operators get authoritative descriptions and delimiters report the exact delimiter text. Completion offers only pinned mini-notation operators when the cursor is on an operator token and replaces that exact range; it does not extend JavaScript identifier completion into strings. Signature help is deliberately unchanged: the pinned mini grammar has no call-signature construct, and the existing host-call signature continues to work inside a mini argument. No sample, pitch, velocity or random-outcome semantics are inferred.
- **Deliberate corpus evidence:** `scripts/validate-corpus.mjs` counts and range-checks AST nodes and operator target ranges. The regenerated report records 2,034 AST nodes across the same 364 mini-notation arguments, with unchanged catalog hash, parse counts, parser gaps and zero invariant failures. Incremental validation requires the AST-node count to be preserved after an appended-newline edit.

Evidence: `@strudel/mini@1.2.6` `krill.pegjs` defines the grouped, operator and Euclidean constructs modelled here, while `@strudel/core@1.2.6` JSDoc supplies the fast/slow, control-parameter and Euclidean descriptions. The AST suite covers nested structure, mismatched-closer recovery without cascading issues, unclosed/empty groups and operator coverage without pitch or sample claims. Feature regressions cover structured hover, exact mini-operator completion, unchanged host signature help and repeated incremental edits. `npm run validate:corpus` passed only after the report was deliberately regenerated and its single added count reviewed.

Rationale: a token-fed structural layer gives editor features and future semantics a stable seam without duplicating the grammar, bundling the mini parser or forcing valid syntax during live coding. Keeping diagnostics and capabilities unchanged makes the improvement additive and compatible with the published v1 charter.

Consequences:

- The mini-notation contract is a recovery-oriented syntax tree, not a claim of full 1.2.6 mini-notation compilation or pattern evaluation.
- Note pitch, sample identity, velocity, shuffle, random outcomes and the experimental haskellish statement layer remain outside this model and are recorded as limitations.
- Template literals and nested substitutions remain outside the lexical attachment seam; only plain double-quoted mini arguments receive an AST.
- Diagnostics configuration, quick fixes, semantic tokens and the LSP capability matrix are unchanged.
- `validation/real-corpus.json`, compatibility documentation and contract tests record the new coverage. The compiled AST module adds three files under the existing `dist/src/miniNotation/` allowlist, raising the verified tarball from 138 to 141 files; no dependency, runtime data file or publication state changes.

## ADR-070 — Bounded registry visibility wait after publish

Status: accepted on 2026-11-27 after diagnosing workflow run `46049593155`. This decision hardens `.github/workflows/release.yml` for future controlled releases. It does not alter the published `0.3.0` artifact, tag, registry state or release notes, and it does not authorize another publication.

Problem: npm reported `+ strudel-lsp-server@0.3.0` and warned that the package was being processed and might take a few minutes to become available, but the same job immediately ran `npm install strudel-lsp-server@0.3.0` and failed with `ETARGET`. The version became visible a few minutes later and independent smoke checks passed. A controlled publish must not be misreported as failed merely because post-publish verification starts before registry propagation.

Decision: after `npm publish`, the workflow polls `npm view strudel-lsp-server@<version> version --prefer-online` up to 12 times at 15-second intervals before the installed-package smoke check. The poll is bounded and fails with an explicit message if the version never becomes visible, so a genuine publication or registry problem still fails the job. The subsequent `npm install` uses `--prefer-online` so it consumes freshly revalidated registry metadata rather than a stale cached package record. No credentials, dependency, package content or registry mutation is introduced.

Rationale: npm's publish response explicitly warns that availability can lag. Waiting until the exact version is readable from the public registry is the narrowest reliable precondition for the install-based signature and attestation audit. A bounded retry preserves failure signalling for real errors while eliminating the transient race that made the `0.3.0` publish job red after a successful publish.

Consequences:

- The `0.3.0` publication remains valid and unchanged; ADR-067 continues to record its historical transient failure and independent verification.
- Future controlled releases, including Phase 22, use the hardened workflow from the tag being published; a rerun of an older tag still uses its historical workflow file.
- Contract tests assert that the visibility wait precedes installation, uses fresh metadata and is bounded.
- No version bump, tag, publish, deprecation, dist-tag change, unpublish or retag is authorized by this decision.

## ADR-071 — Phase 22 controlled publication authorization

Status: accepted on 2026-11-27. The user explicitly authorized publishing exactly `strudel-lsp-server@0.4.0`, tagging exactly `v0.4.0`, and using `pedrozappa` as the named release operator through the controlled OIDC workflow with `npm-release` approval. This authorization permits the version bump, versioned changelog, version-specific release notes, exact candidate gate, commit, exact `v0.4.0` deployment tag policy, creation and push of the exact tag, workflow publication, post-publication smoke checks and a GitHub release generated from the exact candidate. It does not permit a local publish, the ADR-049 bootstrap exception, deprecation, dist-tag changes, unpublishing, retagging or any other registry mutation.

Problem: Phase 22 cannot be derived from the roadmap alone; it requires an exact authorization record binding package version, Git tag and operator. Phases 20 and 21 are complete but unreleased, and the published `0.3.0` release body is immutable evidence that cannot be reused as `0.4.0` notes.

Decision: publish the exact validated candidate only through `.github/workflows/release.yml` with `npm-release` approval. ADR-049 applies only to `0.1.0`; `0.4.0` must not be published locally. The `0.4.0` changelog section and user-facing notes are generated from the exact candidate in `.github/RELEASE_NOTES_v0.4.0.md`, while `.github/RELEASE_TEMPLATE.md` remains the published `0.2.0` record. The exact candidate commit and publication evidence are recorded later in a separate evidence ADR rather than asserted before validation.

Evidence: the authorization was given through a direct question naming exact npm version `strudel-lsp-server@0.4.0`, exact tag `v0.4.0`, operator `pedrozappa`, and controlled OIDC workflow publication with `npm-release` approval; the selected response explicitly confirmed `pedrozappa`. No npm credential, token, password, OTP, recovery code or private key was supplied, read or recorded. A read-only registry check before preparation returned `E404` for `0.4.0`, confirming that the candidate version was unpublished.

Consequences:

- `package.json` and `package-lock.json` declare `0.4.0`; dependencies, engines, published file allowlist, parser pin and metadata pins are unchanged.
- A deterministic contract test records the exact version, tag and operator authorization.
- The exact candidate must pass the full local gate, focused suites, corpus validation, package and consumer verification, dependency audits, benchmarks and client smoke runs before the tag is created.
- The exact `v0.4.0` tag is created only after that gate and must point to the validated candidate commit; exact-tag CI must pass before workflow publication.
- The hardened post-publish registry visibility wait from ADR-070 is part of the exact tagged workflow.
- Published `0.3.0`, `0.2.0` and `0.1.0` remain unchanged. No registry mutation other than the controlled `0.4.0` publish is authorized.

## ADR-072 — Phase 22 publication and smoke evidence

Status: accepted on 2026-11-27. This decision records the completed `strudel-lsp-server@0.4.0` publication from tag `v0.4.0` by operator `pedrozappa` and its verification evidence. It does not authorize another publication, registry mutation, tag change or GitHub release rewrite.

Problem: ADR-071 required evidence that the exact immutable candidate, exact tag, controlled workflow and post-publication artifact all matched before Phase 22 could be called complete. The `0.3.0` release had shown that a successful publish can be followed by a transient registry-visibility failure, so the workflow result alone was insufficient.

Decision: treat `0.4.0` as published only after exact-tag validation and trusted publish succeeded and registry identity, signatures, SLSA provenance, tarball identity, clean installs and installed stdio behaviour were independently verified. Record the visibility wait as successful evidence of ADR-070 rather than another failure to explain away.

Evidence:

- Release identity: before tag creation, `HEAD` was `1d39c14cba2152116ce1c2c5d5b827bf6af5c144`; annotated tag object `91fc4325d16874898504240f7b5f61f96ab3d08d` peeled to that commit. The exact `npm-release` tag policy was created with id `68553457`, deployment `8118730835` was approved by `PedroZappa` for ref `v0.4.0`, and the tracked worktree was clean.
- Candidate gate: `make ci`, focused suites, corpus validation, package and clean-consumer verification, runtime and client audits, benchmarks and the Neovim editor smoke passed on linux-x64 with Node `v26.13.1` and npm `11.20.0`; the candidate tarball matched the published file count and digests. Details and the VS Code environment limitation are in `docs/TESTING_STRATEGY.md`.
- Controlled workflow: run `46063508701` validation job `140723175749` and publish job `140723461085` both completed with success. The publish job ran `npm publish --access public` through OIDC under the gated `npm-release` environment. Its new visibility step reported `not visible yet` on attempts 1–7 and `strudel-lsp-server@0.4.0 visible (attempt 8)`, then the install and `npm audit signatures` verification completed; there was no `ETARGET` failure, republish or local publish.
- Registry and tarball: `npm view strudel-lsp-server@0.4.0 --json` matched the release manifest, licence, source URLs, engines, bin and `gitHead` `1d39c14cba2152116ce1c2c5d5b827bf6af5c144`; `dist-tags.latest` was `0.4.0`, no deprecation field was present, `fileCount` was 141, `dist.shasum` was `cf6a8eff2b4dc1c3cbbb110b1605d6c871229173`, and `dist.integrity` was `sha512-vneHfd0M/nl1QdEP3F6nra4+BMODFiz0kAtUs6m78uNiYDzaY9xIwFCzmQlD6F3dXV0CWUhvvCyhkhABIWvtfA==`. An independent registry tarball download reproduced both digests, and its README correctly named `0.4.0` as the latest version.
- Signatures and provenance: fresh-registry `npm audit signatures --json --include-attestations` on a clean isolated install reported `invalid: []` and `missing: []` and verified `strudel-lsp-server`. The attestation endpoint returned two attestations, including SLSA v1; the subject was `pkg:npm/strudel-lsp-server@0.4.0` with digest matching the published integrity, and the workflow record was `refs/tags/v0.4.0`, `PedroZappa/strudel-lsp-server` and `.github/workflows/release.yml`.
- Smoke checks: isolated fresh-cache local and global installs produced the expected `0.4.0` manifest, AGPL notice, bin mapping and engines. `npm ls --global` listed `strudel-lsp-server@0.4.0`, the documented PATH command resolved to the isolated global shim, and that shim completed an `initialize`/`initialized`/`shutdown`/`exit` JSON-RPC handshake with exit code 0. Environment was linux-x64 with Node `v26.13.1`, npm `11.20.0`, registry `https://registry.npmjs.org/`, `legacy-peer-deps=false` and empty `omit`; no token, password, OTP, recovery code or private key was read or recorded.
- Release record: GitHub release `v0.4.0` was published from the exact tag with no assets at <https://github.com/PedroZappa/strudel-lsp-server/releases/tag/v0.4.0>. Its 10,129-character body matched `.github/RELEASE_NOTES_v0.4.0.md` exactly; `.github/RELEASE_TEMPLATE.md` remains the immutable published `0.2.0` body.

Consequences:

- `0.4.0` is the latest published release; `0.3.0`, `0.2.0`, `0.1.0` and `0.0.0-stage` remain available and unchanged.
- Phase 22 is complete. The bounded visibility wait is proven by the live publish job, not only by the contract test.
- Semantic and mini-notation limitations remain documented as conservative boundaries rather than resolved claims.
- No local publish, republish, manual dist-tag change, deprecation, unpublish, retag, credential handling or other registry mutation occurred during the smoke run.

## ADR-073 — Phase 23 editor ergonomics and navigation contract

Status: accepted on 2026-11-27 for Phase 23. This decision defines the capability contract for folding ranges, selection ranges, opt-in inlay hints, completion resolution, range formatting, call hierarchy, `workspaceSymbol/resolve`, bounded cross-file navigation and conservative refactoring. It does not authorize a version bump, tag, publication or registry mutation; Phase 25 owns the `v0.5.0` release.

Problem: the stable `0.4.0` capability matrix deliberately left several high-value editor features unimplemented. Adding them ad hoc could expose editor-specific assumptions, rely on client-controlled file access, infer types from unresolved syntax, or advertise capabilities without passing feature, protocol and live-coding regressions.

Decision:

1. Keep all new providers transport-independent in `src/features`. The stdio layer only maps provider results to LSP types and validates incoming tokens.
2. Derive folding ranges, selection ranges and inlay hints from verified structural nodes and resolved semantic symbols. Inlay hints are disabled by default under `strudelLsp.inlayHints.enabled`; unknown types, unresolved references and malformed documents produce no hints.
3. Use opaque, versioned data tokens for `completionItem/resolve` and `workspaceSymbol/resolve`. Tokens are created only from the current pinned metadata snapshot or trusted bounded query results. Mismatched, stale or malformed tokens produce no enrichment. Workspace-symbol resolution only resolves a withheld exact `location.range` for clients that advertise `workspace.symbol.resolveSupport`; it performs no file access.
4. Keep cross-file navigation on demand. Definition and references consult explicit relative `.strudel` import specifiers and declarations that are both exported and present in contexts supplied by the existing bounded workspace scan. Absolute, remote, non-Strudel and unscanned paths are rejected. No persistent workspace index, file watcher or editor-specific dependency is introduced.
5. Build call hierarchy only from resolved calls between verified user function declarations. Catalog-only symbols and unresolved calls never invent edges.
6. Range formatting reuses full-document edits and returns only edits starting inside the requested lines. Conservative extract refactoring applies only to a literal at an exact inlineable syntax node with a chosen name that is unused in the document. No JavaScript or TypeScript compiler enters the server core.
7. Advertise only capabilities backed by passing provider, protocol and live-coding/lifecycle tests. Preserve explicit negative assertions for capabilities that remain unsupported.

Consequences:

- Phase 23 adds editor ergonomics without changing the published `0.4.0` artifact or any registry state.
- Clients that do not opt in to inlay hints keep the previous behaviour. Clients without partial workspace-symbol support keep complete ranges in the initial response.
- Cross-file results remain bounded by the workspace-root scan and cannot be broadened by client-supplied resolve data.
- The exact test counts, validation commands and any limitations are recorded after implementation in `docs/TESTING_STRATEGY.md`; this ADR does not pre-claim that evidence.

Implementation evidence: Phase 23 is complete and committed as `46b2cd7 feat(lsp): add editor ergonomics and navigation`, with a 140/140 test gate, focused provider/protocol/soak suites, corpus validation, package and consumer verification, clean audits, and all 18 benchmark workloads within the then-current baseline thresholds. `docs/TESTING_STRATEGY.md` records the exact commands, results and limitations. No version bump, tag, publication or registry mutation was performed; Phase 25 owns the `v0.5.0` release.

## ADR-074 — Phase 24 scale, responsiveness and threshold policy

Status: accepted on 2026-11-27 for Phase 24. This decision defines the real-corpus benchmark source, the incremental semantic identity model, the opt-in local timing boundary and the performance threshold policy. It does not authorize a version bump, tag, publication or registry mutation; Phase 25 owns the `v0.5.0` release.

Problem: synthetic fixtures alone do not represent real Strudel examples, and the Phase 18 baseline recorded full semantic rebuilds during incremental edits. Adding production telemetry or promoting hardware-specific latency numbers to blocking CI checks would create privacy, reproducibility and false-failure risks. Naively keying reused semantic statements on source text also makes global symbol IDs unstable when a declaration initializer changes, so references in unchanged statements can resolve to a removed symbol.

Decision:

1. Supplement synthetic fixtures with two deterministic workloads derived from the pinned development dependency `@strudel/reference@1.2.2`. The runner verifies the recorded tarball integrity, repository, `AGPL-3.0-or-later` licence and corpus hash before selecting every 20th clean example. Example text is read from the installed package rather than copied into this repository; the project's `AGPL-3.0-or-later` licence matches the `or-later` grant.
2. Keep top-level semantic reuse statement-level. Global declaration IDs depend on declaration identity and order, not initializer text. A changed declaration is analysed in isolation before any reuse decision: unchanged statements are reused only when that declaration's inferred type and signature still match the previous document. Unchanged ranges share immutable statement analyses and shifted ranges receive explicit range updates. An inferred-type or signature change, multiple changed declarations, a declaration rename, insertion, removal, reorder or catalog-version change forces a conservative rebuild so reused statements cannot retain types derived from old declarations.
3. Add `src/performance/` as an opt-in `LocalTimingRecorder` boundary with a no-op default. Tests and benchmarks inject an in-memory recorder; the LSP server supplies none. No user-facing setting, environment variable, network call, stored log or production telemetry is introduced.
4. Keep performance thresholds advisory. The committed baseline is tied to one recorded linux-x64 environment; hosted CI uses different hardware and has no measured normalisation factor. `npm run benchmark:check` locally compares p50/p95/p99 against numeric warning targets, while CI continues to report layer and installed-binary results without blocking. Correctness remains gated by `npm run check` and `make ci`.
5. Record the 20-workload layer p50/p95/p99 baseline and the separate installed-binary JSON-RPC report with their methodology, provenance and environment. Do not treat advisory samples as editor-latency claims or convert a syntax-reparse bottleneck into an unsupported semantic speedup claim.

Alternatives considered:

- Copy Strudel examples into the repository: rejected because it creates redistribution and provenance obligations without improving reproducibility.
- Reuse unchanged statements after every declaration initializer edit: rejected because reused statements can retain types inferred from the old declaration. The isolated semantic comparison keeps reuse for type-preserving edits without that stale-type risk.
- Key global IDs on declaration text: rejected because it breaks reference resolution for unchanged statements after an initializer edit.
- Enable timing globally or read environment variables: rejected because production telemetry is out of scope and would affect editor sessions.
- Make CI latency a blocking gate: rejected because hardware variability would turn unrelated runner noise into a false correctness failure.

Consequences:

- Real example coverage is reproducible and offline after installation, while synthetic fixtures still cover malformed and partial live-coding input.
- Correct incremental reuse preserves resolved references and type-preserving declaration edits; conservative invalidation remains where declaration semantics or identity changed.
- Timing diagnosis does not change ordinary editor behaviour or the published package's user-facing configuration.
- Advisory CI results can reveal large regressions without claiming cross-hardware precision; local investigation uses the recorded environment and numeric targets.
- Exact commands, results, limitations and final measurements are recorded in `docs/TESTING_STRATEGY.md` and `docs/PERFORMANCE.md`; this ADR does not itself assert validation success.

Implementation evidence: Phase 24 is complete and committed as `0f30fe5 perf: add real corpus, reuse and timing` and pushed, with a 144/144 test gate, focused semantic and rapid-edit suites, a 20-workload layer baseline, an advisory installed-binary report, corpus validation, package and consumer verification and clean audits. `docs/TESTING_STRATEGY.md` records the exact commands and results. No version bump, tag, publication or registry mutation was performed; Phase 25 owns the `v0.5.0` release.

## ADR-075 — Phase 25 controlled publication authorization

Status: accepted on 2026-11-27. The user explicitly authorized: publish exactly `strudel-lsp-server@0.5.0`, tag exactly `v0.5.0`, and use `pedrozappa` as the named release operator through the controlled OIDC workflow with `npm-release` approval. This authorization permits the accepted ADR, exact candidate gate, commit of the authorization record, creation and push of the exact `v0.5.0` tag, workflow publication, post-publication smoke checks and a GitHub release generated from the exact candidate. It does not permit a local publish, the ADR-049 bootstrap exception, deprecation, dist-tag changes, unpublishing, retagging or any other registry mutation.

Problem: Phases 23 and 24 are committed and the `0.5.0` candidate is prepared, but the roadmap alone cannot authorize a controlled release. A release needs an exact validation gate, an exact tag, controlled OIDC publication with `npm-release` approval, and post-publication evidence. The `0.4.0` release body is immutable historical evidence and cannot be reused as `0.5.0` notes.

Decision: publish the exact validated candidate only through `.github/workflows/release.yml` with `npm-release` approval. ADR-049 applies only to `0.1.0`; `0.5.0` must not be published locally. The `0.5.0` changelog section and user-facing notes are generated from the exact candidate in `.github/RELEASE_NOTES_v0.5.0.md`, while `.github/RELEASE_TEMPLATE.md` remains the published `0.2.0` record. Exact candidate and publication evidence are recorded after validation, not asserted before it.

Evidence: the authorization was given through a direct question naming exact npm version `strudel-lsp-server@0.5.0`, exact tag `v0.5.0`, operator `pedrozappa`, and controlled OIDC workflow publication with `npm-release` approval; the selected response explicitly confirmed `pedrozappa`. No npm credential, token, password, OTP, recovery code or private key was supplied, read or recorded. A read-only registry check before preparation returned `E404` for `0.5.0`, confirming that the version was unpublished.

Consequences:

- `package.json` and `package-lock.json` declare `0.5.0`; dependencies, engines, the published file allowlist, parser pin and metadata pins are unchanged.
- A deterministic contract test records the exact version, tag and operator authorization.
- The exact candidate must pass the full local gate, focused suites, corpus validation, package and consumer verification, dependency audits, benchmarks and client smoke runs before the tag is created.
- The exact `v0.5.0` tag is created only after that gate and must point to the validated candidate commit; exact-tag CI must pass before workflow publication.
- Published `0.4.0`, `0.3.0`, `0.2.0` and `0.1.0` remain unchanged. No registry mutation other than the controlled `0.5.0` publish is authorized.

Implementation evidence is recorded after publication in a separate evidence ADR and in `docs/TESTING_STRATEGY.md`; this authorization ADR does not pre-claim that evidence.

## ADR-076 — Phase 25 `0.5.0` publication evidence

Status: accepted on 2026-11-27 as the final Phase 25 evidence record. It confirms that the `strudel-lsp-server@0.5.0` release authorized by ADR-075 was published from tag `v0.5.0` at commit `51f2aa511028a970a92c62e43efdabf141d0b0e9` by operator `pedrozappa`. This decision does not authorize another publication, registry mutation, tag change or GitHub release rewrite.

Candidate gate: the exact commit passed `npm run check` with 145/145 tests, `make ci`, the 6 parser, 13 semantic, 6 metadata, 6 configuration, 8 LSP, 51 feature, 9 mini-notation, 11 protocol and 1 soak suites, corpus validation over 484 examples with zero invariant failures, package and consumer verification, zero-vulnerability audits, the local Neovim smoke and all 20 advisory layer benchmarks. `RELEASE_VERSION=0.5.0 RELEASE_OPERATOR=pedrozappa npm run verify:release` passed pack/publish parity and reported no published package before tagging. The advisory installed-binary rerun reported 0.433/0.716/0.959 ms p50/p95/p99 over 100 samples; this is local evidence and not an editor-latency claim.

Controlled workflow: the exact `v0.5.0` tag was created locally, verified to resolve to the release commit and pushed. The first publish attempt in run `46074959599` was blocked because the `npm-release` environment had no exact `v0.5.0` tag policy. The exact policy was added without changing the existing reviewer or `can_admins_bypass: false`, and the failed publish job was rerun. Validation job `140760948012` and publish job `140760945648` then completed successfully. The publish job ran `npm publish --access public` with OIDC, logged `+ strudel-lsp-server@0.5.0`, reported `not visible yet` on attempts 1–6 and `visible (attempt 7)`, and passed its clean install and signature audit. The full run completed at 2026-11-27T22:14:28Z. No local publish, bootstrap credential, republish or ordinary-commit publish was used.

Registry identity: public metadata reported version `0.5.0`, licence `AGPL-3.0-only`, maintainer `pedrozappa`, `gitHead` `51f2aa511028a970a92c62e43efdabf141d0b0e9`, `dist-tags.latest` `0.5.0`, 165 files and publish time `2026-11-27T22:14:09.535Z`. `RELEASE_TAG=v0.5.0 RELEASE_OPERATOR=pedrozappa npm run verify:release` passed after publication: the locally packed artifact matched the immutable registry shasum `0ba52519d57315001e6bc723638f9f7eeba6b7db`, integrity `sha512-mxqJ4jM2P6uB0D3k/AwblQcKiXEj2zf3Ci/lW+c7Faz5vRiAxsX96EjiTakqyqzpGOMmrW9qn1bfSskUndS3yQ==`, file count, name, version, licence and commit. No package was published by the verifier.

Signatures and provenance: a clean isolated install used a blank npm userconfig, isolated cache, `--ignore-scripts` and the public registry. `npm audit signatures --json --include-attestations` reported `invalid: []` and `missing: []` and verified `strudel-lsp-server@0.5.0`. The registry attestation endpoint returned two attestations, including SLSA v1. The SLSA subject was `pkg:npm/strudel-lsp-server@0.5.0` with sha512 digest matching the published integrity; the workflow record was `refs/tags/v0.5.0`, `https://github.com/PedroZappa/strudel-lsp-server`, `.github/workflows/release.yml`, resolved commit `51f2aa511028a970a92c62e43efdabf141d0b0e9` and invocation `46074959599` attempt 2. Provenance was verified, not assumed.

Installed behaviour: the published executable completed initialize, initialized, didOpen, documentSymbol, shutdown and exit over stdio, advertised the expected provider set, exposed the declared pattern and exited with code 0. The GitHub release `v0.5.0` was published from the exact tag with no assets and a 9,005-character body matching `.github/RELEASE_NOTES_v0.5.0.md` exactly at <https://github.com/PedroZappa/strudel-lsp-server/releases/tag/v0.5.0>. VS Code was unavailable on this linux-x64 runner, so its historical `1.148.0` evidence remains authoritative. No deprecation, dist-tag change, unpublish, retag or other registry mutation was performed.

Consequences: Phase 25 is complete. The `0.5.0` artifact is immutable, the README, changelog and capability matrix identify it as the latest published release, and Phases 26–29 remain proposed and subject to phase-specific approval; ADR-077 records the expanded v1 and post-v1 roadmap. Per ADR-062, published-version verification was run from the exact release commit; the later evidence commit updates repository documentation, including README wording, but does not modify or replace the registry artifact. Any future published-version verification must use the immutable `v0.5.0` tag rather than the later documentation commit.

## ADR-077 — v1 scope amendment and post-v1 roadmap

Status: accepted on 2026-11-27 as roadmap planning only. It authorizes the documentation changes that record the approved v1 scope amendment and the post-v1 route. It does not authorize source implementation, a version bump, a tag, a publication, a registry mutation or a GitHub release. Each phase and any release still require separate explicit authorization.

Problem: ADR-063 established the initial v1 charter before Phases 20–25. `0.5.0` is published with the Phase 23 and 24 work, but Phase 26 has not yet frozen the final capability matrix. The post-`0.5.0` review identified a small set of high-frequency live-coding improvements with low architectural risk, together with ideas that need stronger evidence or belong after v1. Without an explicit decision, planned additions could be mistaken for already-stable `0.5.0` capabilities, and deferred research could be mistaken for standing non-goals.

Decision: amend the proposed v1 route with four additional goals and record all remaining suggestions as post-v1 candidates or explicit non-goals. Every v1 addition remains unimplemented and unadvertised until its phase passes the full gate.

V1 additions for Phase 26:

1. Context-aware mini-notation step completion and hover. For `s` and `sound`, derive candidates first from literal object keys in source-local `samples({...})` calls; add versioned catalog candidates only when metadata is authoritative and pinned. For `note`, add note-name candidates only where pinned metadata supports that context. Operator completion remains unchanged where no step context exists. No unknown-sample diagnostic is added in v1.
2. Relative `.strudel` import-path completion using the existing bounded workspace scan and its symlink, traversal, size, depth and unreadable-file guards. No file watcher or persistent workspace index is introduced.
3. Deprecation metadata surfaced in completion and hover from the pinned generated snapshot. No new diagnostic code is added solely for deprecation in v1.
4. `textDocument/documentHighlight` as a conditional v1 goal. It may enter the frozen matrix only if it passes the same feature, protocol, live-coding and negative-capability gate as the other additions. If it does not, the deferral to Phase 28 must be recorded explicitly in this ADR; it must not be silently dropped or advertised without evidence.

Post-v1 roadmap:

- Phase 28 covers `$:` active-pattern semantics, evidence-gated unknown-sample diagnostics, richer note/scale context completion and editor-agnostic eval/hush command research. Runtime playback state is not claimed without authoritative evidence, and code lens is not advertised until a command contract is accepted.
- Phase 29 covers pull diagnostics and diagnostic tags, semantic-token range and delta requests, bounded numeric constant folding research and a review of the remaining deferred providers. Any implemented change must be additive under the ADR-063 SemVer rules and backed by p50/p95/p99 evidence where protocol traffic changes.
- The post-v1 candidate backlog in `docs/ROADMAP.md` records every other suggestion from the roundup and the language-specification open questions. Standing non-goals are not scheduled candidates unless explicitly reopened by a later ADR.

Rationale: live coding spends most editing time inside pattern strings, so sample- and note-aware completion has more practical value than another generic provider. Local `samples({...})` keys are deterministic and authoritative from the source itself, while a global unknown-sample diagnostic would be unsafe until a complete versioned catalog exists. Import-path completion reuses the already-tested workspace boundary. Deprecation data is already generated from pinned metadata but was not surfaced. Document highlight is cheap but still must earn advertisement through tests. Active-pattern runtime semantics, eval/hush commands and full protocol optimisation need more evidence or client contracts and should not complicate the v1 freeze.

Consequences:

- `docs/ROADMAP.md` gains Phase 26 test tasks, Phase 28, Phase 29 and a post-v1 candidate backlog; `docs/LSP_FEATURES.md` marks the additions as planned rather than implemented; `docs/TESTING_STRATEGY.md` records the evidence required before advertisement.
- Phase 26 froze the published `0.5.0` baseline in ADR-063. Its closed capability list is amended only by the ADR-077 additions that actually pass their gate and are recorded in an explicit re-freeze. No `0.5.0` capability or diagnostic code is removed or renamed.
- Post-v1 implementations are MINOR candidates under ADR-063. Removing or changing a v1 contract element after freeze remains breaking.
- No new provider is advertised by this ADR. Current `initialize` capabilities and negative capability assertions remain unchanged until implementation is separately authorized and verified.
- No source behaviour, package version, tag, publication or registry state is changed by this decision.

Phase 26 implementation note: the user then explicitly authorized the next roadmap item. Context-aware step completion and hover were implemented in the working tree with source-local literal `samples({...})` keys first, pinned runtime catalog samples second and note names only from the pinned `note` metadata. Feature, live-coding, stdio protocol and negative-metadata evidence passed at 150/150 tests. The user then authorized the next roadmap item. Relative `.strudel` import-path completion was implemented as a pure feature-layer candidate step fed by transport-supplied URIs from the existing bounded on-demand workspace scan. The transport scans only when the cursor is inside an import string, retains no watcher or index, and rejects absolute, bare, URI-scheme, quoted, traversal and unsafe prefixes. Feature, guarded-filesystem, live-coding, stdio protocol and unchanged negative-capability evidence passed at 156/156 tests. The user then authorized the next roadmap item. Pinned deprecation metadata was propagated from the generated snapshot into language records and surfaced as the standard completion/resolve deprecated flag plus a Markdown note in completion, resolve and hover documentation. Feature, metadata, live-coding, stdio protocol and unchanged capability/diagnostic-code evidence passed at 160/160 tests; no generated metadata, schema hash, capability or diagnostic code was changed. The user then authorized the next roadmap item. Conditional `documentHighlight` was implemented in the transport-independent navigation layer and served by the stdio handler, using resolved declarations, reads and assignment writes with exact ranges. Feature, live-coding, unresolved-name, repeated-builtin and stdio protocol evidence passed at 163/163 tests. No Phase 28 deferral is needed because the gate passed, but the provider remains deliberately unadvertised and the negative capability assertion stays authoritative until an explicit re-freeze. The user then authorized the next roadmap item. A consolidated stdio contract test exercises all four additions in one bounded workspace document containing an incomplete live chain. It verifies import-path completion, step completion/hover, deprecation completion/resolve/hover and document highlights while preserving the frozen completion triggers, known diagnostic-code set and absent document-highlight, code-lens, inline-value and pull-diagnostic providers. The full working-tree gate is 164/164; no provider is advertised. These notes record implementation and test evidence only; no final `v1.0.0` capability matrix is re-frozen and no provider or trigger character is advertised beyond the existing completed capabilities. The user then authorized the next roadmap item. A dedicated frozen-baseline contract suite in `test/lsp/frozenBaselineContract.test.ts` compares the whole `initialize` result with the published `0.5.0` matrix, rejects twelve deliberately unsupported providers, fixes the documented configuration keys and value vocabulary, and freezes the seven diagnostic codes and five severities independently of the source constants. Unknown settings, invalid severities and the unapproved `unknown-sample` code cannot enter the contract. The full working-tree gate is 167/167; no provider, configuration key, diagnostic code, version, tag or registry state is changed. The user then authorized the next roadmap item. `.github/workflows/release.yml` was aligned with the full `.github/workflows/ci.yml` gate: configuration and LSP layer suites, soak, package-content and clean-consumer checks, prototype-client and full-dependency audits, and both advisory benchmark harnesses now run before publication. Benchmark and full-audit steps remain advisory under ADR-074 and CI policy; correctness and blocking audits remain release gates, and the validation timeout was raised to 45 minutes. The publish trigger, approval environment, tag condition, OIDC permissions and registry actions are unchanged. The full working-tree gate is 168/168.

## ADR-078 — Compatibility matrix consumer verification scope

Status: accepted on 2026-11-28 for Phase 26. It decides where clean-consumer verification belongs in CI. It does not authorize a workflow change, new dependency, version bump, tag, publication, registry mutation or GitHub release.

Problem: `.github/workflows/compatibility.yml` verifies the six supported OS/Node pairs with `npm run verify:package`, which covers both install-script modes, parser prebuild loading and the installed stdio handshake. `.github/workflows/ci.yml` separately runs `npm run verify:consumer` on Ubuntu with Node 24 and 26, using empty npm configuration, a fresh cache and `legacy-peer-deps=false`. Phase 26 asks whether every compatibility pair must also run `verify:consumer`. ADR-065's Node/npm update trigger mentions the full matrix plus package and consumer verification, which can be read as requiring both checks in each matrix job, while ADR-036 defines the matrix job as `verify:package` only. Adding `verify:consumer` everywhere would repeat the package-install matrix and lengthen every platform job, but removing it from the correctness and release gates would lose the npm-configuration isolation check.

Decision:

- **Keep `.github/workflows/compatibility.yml` unchanged.** The six-job matrix remains Linux x64, macOS arm64 and Windows x64 on Node 24 and 26, with `npm run build` and `npm run verify:package` per job. It does not add `verify:consumer`.
- **Keep `verify:consumer` as a required correctness and release gate.** It remains in `.github/workflows/ci.yml` for Node 24 and 26, in the controlled release validation job and in local `make ci`/`make verify-all`. It is not advisory.
- **Run `npm run verify:consumer` locally on every final release candidate** in addition to the CI and release-workflow runs.
- Revisit this decision only with observed platform-specific npm configuration or peer-resolution behaviour that `verify:package` does not cover. Any matrix expansion requires a new ADR before workflow changes.

Clarification: ADR-065's reference to the full matrix, package and consumer verification means the combined validation set required for a runtime change. It does not require `verify:consumer` inside each compatibility job.

Evidence: the compatibility workflow contains `os: ['ubuntu-latest', 'macos-15', 'windows-latest']`, `node-version: ['24', '26']` and `npm run verify:package`; the historical six-job run `45990023185` passed both install modes, native prebuild loading and installed handshakes on every pair. The CI correctness matrix contains the dedicated `verify:consumer` step, and the Phase 26 release-workflow alignment added the same verification before publication. Local `verify:consumer` evidence for the published `0.5.0` candidate is recorded in `docs/TESTING_STRATEGY.md`.

Rationale: npm configuration isolation and `legacy-peer-deps=false` are package-consumer concerns that are independent of the OS/Node pair. Cross-platform coverage is already provided by `verify:package`; duplicating the consumer check six times would add CI cost without a distinct signal. Keeping one required consumer check in each correctness Node major, in release validation and on the exact local candidate preserves the stronger guarantee at lower cost.

Consequences:

- The compatibility matrix scope and the `verify:consumer` CI matrix remain unchanged.
- No workflow, provider, capability, diagnostic code, generated metadata, dependency, version, tag, publication or registry state is changed by this decision.
- `test/compatibilityPolicy.test.ts` pins the two workflow scopes and this ADR so a later workflow edit cannot silently reverse the decision.
- A future platform-specific consumer-install failure must be documented with evidence and a new ADR before the compatibility matrix is expanded.

Phase 26 implementation note: `test/compatibilityPolicy.test.ts` now asserts that the compatibility workflow retains `verify:package` without `verify:consumer`, that both the CI correctness matrix and the controlled release validation job require `verify:consumer`, that ADR-078 records the decision and that the corresponding roadmap task is checked. No workflow file was changed. The full working-tree gate is 169/169.

## ADR-079 — Phase 26 candidate dependency, licence, provenance and secret audit

Status: accepted on 2026-11-28 for Phase 26. This is point-in-time evidence for the clean candidate tree at commit `5889ca9d00491421e68b89067b5e75aad28c6681` on darwin-arm64 with Node `v26.8.2` and npm `11.19.1`. It does not authorize a version bump, tag, publication, registry mutation or GitHub release. It is not a legal opinion.

Problem: ADR-040 and ADR-041 recorded release audits for the `0.1.0` candidate and explicitly required repetition on the exact release commit. Phase 26 asks for the dependency, licence, provenance and secret audits to be repeated before `v1.0.0`. No `1.0.0` version bump or tag exists yet; the manifest on the audited tree still declares `0.5.0`. Auditing this clean tree provides current evidence, but it cannot substitute for the exact tagged v1 candidate once the release identity is applied.

Evidence:

- Dependency audits: `npm audit --omit=dev --json`, `npm audit --json`, `npm audit --prefix client --json` and `npm audit --prefix server --json` each exited 0 with zero info, low, moderate, high and critical findings and zero advisories. The runtime audit remains the blocking gate; the full and prototype audits are supporting evidence.
- Package contents: `npm pack --dry-run --json` produced `strudel-lsp-server-0.5.0.tgz` with 171 files and a size of 189,605 bytes. The only top-level entries are `LICENSE`, `README.md`, `package.json` and `dist/**`; no file outside `LICENSE`, `README.md`, `package.json` and `dist/src/**` is present. A scan of the 171 tracked files found no `grammar.js`, `binding.gyp`, parser `build/` directory or C/C++ source, so the grammar and bindings remain external dependencies.
- Dependency licences and pins: all 15 declared runtime and development dependencies are exact-pinned, installed at the declared version and carry `resolved` and `integrity` entries in `package-lock.json`. Runtime licences are `tree-sitter@0.25.1` MIT, `tree-sitter-strudel@2.0.2` AGPL-3.0-only, `vscode-languageserver@11.0.1` MIT and `vscode-languageserver-textdocument@1.0.16` MIT. The four pinned Strudel dependencies are AGPL-3.0-or-later; remaining development tooling is MIT or Apache-2.0.
- Metadata provenance: `npm run generate:metadata` regenerated `src/languageDatabase/generated.ts` from 576 reference records with no diff. A scan of `dist/src` found no local `/Users/zedro` path. The existing manifest contract asserts the AGPL-3.0-only licence, executable entry point and GitHub source URLs.
- Package verification: `npm run verify:package` passed both install-script modes for the 171-file tarball, including native parser prebuild loading, installed AGPL metadata and the stdio initialize/shutdown handshake.
- Secrets: a tracked-file scan for npm/GitHub token prefixes, `_authToken` assignments and PEM private-key headers returned zero hits after excluding two known pattern references in `docs/DECISIONS.md` (the ADR-040/041 descriptions) and `test/releaseWorkflow.test.ts` (a negative workflow assertion). No matched value was recorded. The existing workflow contract also asserts that no npm or Node auth token name appears in the release workflow.
- Runtime network behaviour: a temporary `--require` preload patched `net.Socket.connect`, `http`/`https` `request` and `get`, `dns.lookup` and `resolve*`, `tls.connect`, `dgram.createSocket` and `globalThis.fetch`. The built server completed an `initialize`/`shutdown`/`exit` stdio handshake with exit code 0, both responses observed, empty stderr and zero probe hits. The harness was kept outside the repository and added no dependency.

Rationale: repeating the full ADR-040/041 audit set on the current candidate tree catches dependency, licence, provenance and secret regressions before a release identity is applied. Keeping the result point-in-time and commit-specific prevents it from being mistaken for post-tag evidence.

Consequences:

- The roadmap audit task remains open until the exact tagged `v1.0.0` candidate is audited. A changed manifest version, tag, lockfile, generated snapshot, tarball file list or server code invalidates this evidence.
- No dependency, licence, source, version, tag or registry state was changed by this audit.
- Nothing in this ADR advertises a capability or authorizes publication; Phase 26 re-freeze and Phase 27 exact authorization still apply.
- ADR-081 later applied the local `1.0.0` manifest bump without creating a tag; the audits must still be repeated on the exact tagged `v1.0.0` candidate.
- ADR-083 later completed that repetition on local tag `v1.0.0` at commit `447736d3d1664e34d17e9fe6b5394e64f4327518`; this ADR remains point-in-time evidence for the earlier `0.5.0` candidate tree.

## ADR-080 — Phase 26 readiness confirmation: package, support and performance policy

Status: accepted on 2026-11-28 for Phase 26. This is a point-in-time confirmation in the reviewed Phase 26 working tree based on commit `78518c0`; it is not a legal opinion. It does not authorize a version bump, tag, publication, registry mutation, GitHub release, capability re-freeze or SBOM dependency.

Problem: ADR-064 required Phase 26 to revisit the npm allowlist, support guidance and SBOM deferral, while ADR-074 keeps performance thresholds advisory because runner hardware cannot be converted into trustworthy correctness gates. The Phase 26 readiness task requires confirming that all four policies are still implemented and documented. No `1.0.0` manifest version or `v1.0.0` tag exists in the reviewed tree, so this confirmation cannot replace exact-tag evidence.

Decision:

- **Package allowlist:** retain `package.json` `files` exactly as `['dist/src', 'LICENSE']`. npm's mandatory `package.json` and `README.md` plus the compiled `dist/src` outputs produce the same 171-file tarball shape recorded by ADR-079. Generated declarations and source maps stay inside `dist/src`; no changelog, TypeScript source, test, script, benchmark, editor client, grammar or binding file is added.
- **SBOM and attestations:** do not generate an SBOM or add a CycloneDX or SPDX dependency. npm signatures and OIDC-generated SLSA provenance remain the release evidence, as verified in the controlled workflow. A future SBOM or separate attestation tool requires an explicit ADR and separate dependency approval.
- **Support guidance:** the `README.md` `Reporting problems` section remains the user-facing support contract. It continues to request package and runtime versions, platform, client, minimal reproduction, diagnostic details and client-captured LSP traces or server stderr, with credential and private-content redaction; raw server stdout remains excluded because it is the protocol stream.
- **Performance policy:** performance thresholds remain advisory. The 20-workload layer baseline records p50, p95 and p99; `npm run benchmark:check` and `npm run benchmark:e2e` stay advisory with `continue-on-error: true` in both CI and controlled release validation; no hardware-normalisation multiplier is invented; no performance target is a blocking correctness gate. Local runs on the recorded environment may use the numeric targets to investigate suspected regressions, and the exact tagged `v1.0.0` candidate must repeat the benchmark checks before publication.
- **Verification:** `test/releaseWorkflow.test.ts` pins this ADR together with the manifest allowlist, package and release verifiers, the README support marker, the performance-policy wording and both advisory workflow steps. Existing tests continue to pin ADR-064, the detailed README checklist, the 20-workload baseline and the advisory benchmark contract.

Rationale: no observed consumer or compliance requirement justifies changing the tarball, adding an SBOM tool, moving support guidance out of the distributed README, or turning hardware-dependent latency figures into blocking gates. Keeping the policies unchanged preserves tarball comparability with published releases and keeps the release process free of unapproved dependencies.

Consequences:

- The Phase 26 readiness task is documented as confirmed for the reviewed candidate tree. The exact tagged `v1.0.0` candidate must repeat package-content, dependency, consumer-install and benchmark verification if any manifest, lockfile, generated snapshot, tarball content or server code changes.
- No dependency, SBOM artifact, source, workflow, version, tag or registry state is changed by this confirmation.
- No capability is advertised and no diagnostic code or configuration key is added; the ADR-077 additions remain outside the final v1 matrix until an explicit re-freeze.
- Publication still requires the separate exact authorization ADR and the controlled OIDC workflow.

## ADR-081 — Phase 26 candidate changelog and release notes preparation

Status: accepted on 2026-11-28 for Phase 26. This decision authorizes only the local manifest and lockfile version bump to `1.0.0` and the candidate documentation prepared in the reviewed working tree based on commit `78518c0`. It is point-in-time evidence, not a publication authorization. No tag, registry mutation, capability re-freeze or GitHub release is performed.

Problem: the remaining Phase 26 documentation task requires versioned changelog and GitHub release notes from the exact candidate, without presenting the immutable `0.2.0` release body or its point-in-time evidence as v1 evidence. Before this decision the manifest declared `0.5.0` and no `v1.0.0` tag existed. The user authorized a local `1.0.0` version identity and explicitly chose to keep the ADR-077 additions unadvertised.

Decision:

- Bump `package.json` and the two root version fields in `package-lock.json` to `1.0.0`. No dependency pin, script, workflow or source behaviour changes with this bump.
- Add a versioned `## [1.0.0] - 2026-11-28` section to `CHANGELOG.md` and a candidate-only `.github/RELEASE_NOTES_v1.0.0.md`. Both state that the version is not published and not tagged.
- Keep the published `0.5.0` capability surface unchanged. No capability, diagnostic code, configuration key or transport behaviour is added or advertised by this documentation. The ADR-077 additions remain unadvertised pending an explicit re-freeze.
- Describe only evidence from the exact candidate tree: the full gate recorded in `docs/TESTING_STRATEGY.md`, ADR-079's candidate audits and ADR-080's policy confirmation. The `0.2.0` release template, 138-file and 86/86-test observations remain historical records and are not reused as v1 evidence.
- Publication still requires a separate exact authorization ADR naming `strudel-lsp-server@1.0.0`, tag `v1.0.0` and the operator, followed by the controlled OIDC workflow. No signature, provenance, public-registry install or installed stdio evidence is claimed before that workflow runs.

Rationale: versioned candidate notes give the future `v1.0.0` release a precise source while avoiding false publication claims. Keeping the capability surface unchanged avoids an implicit re-freeze of the ADR-077 additions, and separating historical `0.2.0` evidence from candidate evidence preserves the immutable release record.

Consequences:

- The Phase 26 changelog/release-notes task is complete for the candidate tree; the phase remains open until the exact tagged gate, re-freeze disposition and final contract criteria pass.
- No tag, publish, republish, deprecation, manual dist-tag change, unpublish or registry mutation is authorized by this decision.
- Contract tests pin the candidate manifest, versioned changelog section, candidate-only release notes, absence of publication claims and continued exclusion of unadvertised capabilities.
- `npm run verify:package` and `npm run verify:consumer` were rerun for the `1.0.0` tarball; both install modes and isolated consumer installs passed. This is pre-publication evidence only.
- A later tag or registration of publication evidence requires a new exact authorization and publication-evidence ADR under Phase 27.
- ADR-082 supersedes only the unadvertised disposition above: the candidate documentation remains point-in-time evidence for its preparation, but the final v1 matrix advertises all four ADR-077 additions. ADR-082 does not change this ADR's version bump, candidate-only publication status or historical evidence boundary.

## ADR-082 — Phase 26 final v1 capability re-freeze

Status: accepted on 2026-11-28 for Phase 26. The user explicitly chose to advertise all four ADR-077 additions because an implemented, tested capability has no user-visible benefit while hidden. This is the final v1 capability re-freeze. It supersedes only the pending or unadvertised disposition recorded in ADR-063's Phase 26 amendment, the ADR-077 implementation note, ADR-080 and ADR-081. It does not authorize version `1.0.0`, tag `v1.0.0`, publication, a GitHub release or registry mutation.

Problem: ADR-063's Phase 26 amendment froze the published `0.5.0` capability surface and required an explicit re-freeze before any ADR-077 addition entered the final v1 matrix. All four additions now have feature, live-coding, stdio protocol and negative-boundary evidence: source-local literal sample keys for mini-notation step completion and hover, bounded relative `.strudel` import-path completion, pinned deprecation metadata in completion/resolve/hover, and resolved-symbol `documentHighlight`. They have remained unadvertised only because the final re-freeze decision was outstanding. Phase 26 exit criteria require each addition to be advertised and verified or explicitly deferred; the user chose to advertise all four.

Decision:

- Re-freeze the `v1.0.0` advertised capability surface as the ADR-063 `0.5.0` list plus all four ADR-077 additions. Context-aware mini-notation step completion and hover, relative `.strudel` import-path completion and deprecation metadata continue through the existing completion and hover providers; `documentHighlight` is newly advertised with `documentHighlightProvider: true`.
- Keep every published `0.5.0` capability, configuration key, diagnostic code and severity unchanged. Step/import completion adds no trigger character, deprecation metadata adds no diagnostic code and no generated metadata change, and document highlight adds no persistent workspace index or file watcher.
- Keep the deliberately unsupported surface exact: declaration, type definition, implementation, document link, color, code lens, on-type formatting, linked editing, inline value, moniker and pull diagnostics remain unadvertised. Semantic-token range/delta requests, persistent workspace indexing, file watching, TCP transport, `$:` active-pattern semantics, unknown-sample diagnostics and code lens remain outside v1.
- Update the exact `initialize` contract to the re-frozen v1 matrix, remove `documentHighlight` from the negative provider list while retaining negative assertions for the other unsupported providers, and keep the consolidated ADR-077 stdio test as proof of step completion/hover, import-path completion, deprecation metadata and document highlight in an incomplete live-coding document.
- Update `docs/LSP_FEATURES.md`, `docs/ARCHITECTURE.md`, `docs/TESTING_STRATEGY.md`, `docs/ROADMAP.md`, `CHANGELOG.md` and `.github/RELEASE_NOTES_v1.0.0.md` so the candidate describes the re-frozen surface. ADR-063, ADR-077, ADR-080 and ADR-081 remain point-in-time records; their historical unadvertised statements are not rewritten.
- The candidate remains unpublished and subject to exact-tag verification and a separate Phase 27 publication authorization. This decision is a capability contract decision only.

Rationale: all four additions passed their required feature, protocol, live-coding and negative-boundary gates. Advertising them gives editors a reliable, documented contract and avoids maintaining hidden behavior that clients cannot request safely. `documentHighlight` is an additive provider backed by the existing resolved-reference scan; the other three additions enrich already advertised completion and hover providers without changing triggers, configuration or diagnostics. An explicit ADR keeps the final v1 matrix auditable instead of allowing a roadmap entry or passing test to change it silently.

Consequences:

- The Phase 26 re-freeze exit criteria are satisfied: every ADR-077 v1 addition is implemented, advertised and verified, and no planned v1 capability is advertised without implementation evidence.
- The final v1 capability contract is the `0.5.0` surface plus the four ADR-077 additions. Later removals or incompatible changes follow the ADR-063 SemVer rules; new providers beyond this matrix require a new decision.
- Contract tests pin the exact `initialize` result and the eleven remaining negative providers. A future capability addition or removal must update source, tests and documentation together.
- No dependency, generated metadata, diagnostic code, configuration key, version, tag, workflow, registry state or publication is changed by this re-freeze.
- ADR-083 later recorded the exact local-tag audit and final candidate gate; ADR-084 later recorded the exact Phase 27 publication authorization.

Implementation note: `src/server.ts` now advertises `documentHighlightProvider: true`. `test/lsp/frozenBaselineContract.test.ts` freezes the complete v1 matrix and the eleven remaining negative providers, and `test/server.test.ts` asserts the provider and exercises all four additions in one stdio session. The full working-tree gate after the re-freeze contract is 172/172.

## ADR-083 — Phase 26 exact `v1.0.0` candidate audit

Status: accepted on 2026-11-28 for Phase 26. This ADR records the exact-tag audit of the local annotated tag `v1.0.0` at commit `447736d3d1664e34d17e9fe6b5394e64f4327518` on darwin-arm64 with Node `v26.8.2` and npm `11.19.1`. It is not a publication authorization, a legal opinion or post-publication evidence. The tag was not pushed; `git ls-remote --tags origin refs/tags/v1.0.0` returned no matching remote tag. The local `main` branch was pushed to `447736d3d1664e34d17e9fe6b5394e64f4327518` under the standing branch-push authorization. This ADR was recorded after the tag was created, so it is not part of the tagged tree; the tag object and its commit content were not changed.

Problem: ADR-079's dependency, licence, provenance and secret audit predates the `1.0.0` manifest bump and the ADR-082 capability re-freeze. Phase 26 requires those audits on the exact candidate identified for `v1.0.0`, with a clean full gate before release authorization. The exact object must also remain distinct from a push trigger for the controlled OIDC publish workflow.

Evidence:

- Tag identity: `git rev-parse HEAD` and `git rev-parse v1.0.0^{commit}` both returned `447736d3d1664e34d17e9fe6b5394e64f4327518`; `git status --short --branch` showed a clean `main...origin/main` both before and after the audit. No remote `v1.0.0` tag exists.
- Dependency audits: `npm audit --omit=dev --json`, `npm audit --json`, `npm audit --prefix client --json` and `npm audit --prefix server --json` each exited 0 with zero info, low, moderate, high, critical and total findings and zero advisory entries. The runtime audit remains the blocking gate.
- Package contents: `npm pack --dry-run --json` produced `strudel-lsp-server-1.0.0.tgz` with 171 entries and 189,614 bytes. Every entry was under `LICENSE`, `README.md`, `package.json` or `dist/src/`; no forbidden entry was found.
- Dependency licences and pins: all 15 declared runtime and development dependencies are exact-pinned, installed at the declared version and carry lockfile `resolved` and `integrity` entries. Observed licence classes are AGPL-3.0-only, AGPL-3.0-or-later, Apache-2.0 and MIT.
- Metadata provenance: `npm run generate:metadata` left `src/languageDatabase/generated.ts` unchanged and the working tree clean; a scan of `dist/src` found no `/Users/zedro` path.
- Package and consumer verification: `npm run verify:contents` previewed 171 files and 189,614 bytes; `npm run verify:package` and `npm run verify:consumer` passed both install-script modes, native parser prebuild loading and installed stdio handshakes. `verify:consumer` used `legacy-peer-deps=false` and isolated npm configuration.
- Secrets: a scan of 170 tracked files, excluding the two known pattern-reference files `docs/DECISIONS.md` and `test/releaseWorkflow.test.ts`, returned zero npm/GitHub token prefixes, `_authToken` assignments and PEM private-key headers. No matched value was recorded.
- Runtime network behaviour: a temporary `--require` preload patched `net.Socket.connect`, net connection creation, HTTP(S) request/get, DNS lookup and resolution methods, `tls.connect`, `dgram.createSocket` and `globalThis.fetch`. The built server answered `initialize`, exited 0 after `shutdown`/`exit`, produced empty stderr, no stdout protocol violations and zero probe hits. The harness was kept outside the repository and added no dependency.
- Full gate: `npm run check` passed 172/172 tests with strict TypeScript, ESLint, Prettier and the full suite. Focused, corpus, package, consumer, runtime-audit and benchmark commands from the release workflow were rerun; `npm run benchmark:check` reported all 20 advisory workloads within thresholds and `npm run benchmark:e2e` reported p50/p95/p99 of 0.308/0.581/0.727 ms without stored thresholds. `git diff --check` passed.

Rationale: repeating the full ADR-079 audit set on the exact local tag catches regressions introduced by the release identity, ADR-082 re-freeze and generated artifacts. Keeping the tag unpushed prevents the audit object from becoming the immutable publish trigger before explicit Phase 27 authorization. Recording the evidence after tagging preserves the tagged content while making the result available for the release authorization decision.

Consequences:

- The Phase 26 exact-candidate audit task and all Phase 26 exit criteria are satisfied for commit `447736d3d1664e34d17e9fe6b5394e64f4327518`.
- No registry mutation, GitHub release, signature, provenance attestation, public-registry install or installed-package evidence exists for `1.0.0`.
- The local `v1.0.0` tag is not pushed. Pushing it would trigger the controlled OIDC publish workflow and requires separate exact publication authorization under Phase 27.
- Any later commit, changed lockfile, generated snapshot, tarball content or server source invalidates this exact-tag evidence and requires a new audit.
- Contract tests pin the audit identity and evidence so the exact-tag record cannot be confused with ADR-079's earlier point-in-time audit.
- Recording ADR-083 and its contract test after the tag leaves `v1.0.0` pointed at the audited candidate and raised the gate from 172/172 to 173/173 at the time of that audit. ADR-084's authorization contract raises the current working-tree gate to 174/174. The post-audit documentation is not part of the tag and does not change the package contents or publication state.

## ADR-084 — Phase 27 controlled publication authorization

Status: accepted on 2026-11-28. The user explicitly authorized publication of exactly `strudel-lsp-server@1.0.0` from exactly local tag `v1.0.0` at commit `447736d3d1664e34d17e9fe6b5394e64f4327518`, with `pedrozappa` as the named release operator, through `.github/workflows/release.yml` using the controlled OIDC workflow and `npm-release` approval. This authorization permits the subsequent tag push that triggers that workflow, controlled publication, post-publication smoke checks and a GitHub release generated from the exact candidate. It does not permit a local publish, the ADR-049 bootstrap exception, deprecation, dist-tag changes, unpublishing, retagging or any other registry mutation. Recording this ADR does not itself push the tag, start the workflow, publish a package or create a GitHub release.

Problem: Phase 26 completed the local `v1.0.0` candidate and ADR-083 audited the exact annotated tag, but the roadmap alone cannot trigger publication. The repository requires a direct authorization naming the package version, Git tag and operator before the immutable release action. The exact tag already exists locally and must remain pointed at the audited commit; ADR-083 and this authorization are post-tag records and are not part of that tagged tree.

Decision: publish only the audited artifact identified by `strudel-lsp-server@1.0.0`, `v1.0.0` and commit `447736d3d1664e34d17e9fe6b5394e64f4327518`. ADR-049 applies only to `0.1.0`; `1.0.0` must not be published locally. The controlled workflow must obtain `npm-release` approval, use OIDC without a long-lived npm token, validate the exact tag and candidate, publish with provenance, and complete its clean-install and signature checks. Versioned evidence belongs in `.github/RELEASE_NOTES_v1.0.0.md`, `CHANGELOG.md` and a separate post-publication evidence ADR after verification; this authorization does not preclaim workflow runs, registry metadata, signatures, provenance or installed-package evidence.

Evidence: the authorization was given through a direct question naming exact npm version `strudel-lsp-server@1.0.0`, exact tag `v1.0.0`, operator `pedrozappa` and the controlled OIDC workflow; the selected response was “Authorize exact release”. No npm credential, token, password, OTP, recovery code or private key was supplied, read or recorded. At the time of authorization, `git rev-parse HEAD` and `git rev-parse v1.0.0^{commit}` both returned `447736d3d1664e34d17e9fe6b5394e64f4327518`, and `git ls-remote --tags origin refs/tags/v1.0.0` returned no remote tag. ADR-083 records the exact local-tag audit with zero dependency findings, an allowlist-clean 171-file tarball, byte-identical metadata regeneration, clean package and consumer installs, zero secret or runtime-network hits, passing advisory benchmarks and a 172/172 full gate.

Consequences:

- A deterministic contract test records the exact version, tag, commit, operator and workflow authorization.
- The existing local `v1.0.0` tag is the only release ref authorized for `1.0.0`. Any retag, changed tag target, changed manifest or lockfile, changed generated metadata, changed tarball content or changed server source invalidates this authorization and requires a new audit and authorization.
- Pushing the tag is a publication trigger and remains a later Phase 27 action. Under `AGENTS.md` section 17 this ADR is authorization evidence, not approval of a specific `git push` command; that command requires its own explicit per-command approval before it is run.
- Published `0.5.0`, `0.4.0`, `0.3.0`, `0.2.0` and `0.1.0` remain unchanged. No registry mutation other than the controlled `1.0.0` publish is authorized.
- Post-publication evidence is recorded separately after the workflow and smoke checks complete; this authorization does not assert that publication succeeded.
- `test/releaseWorkflow.test.ts` pins the exact authorization values and the unexecuted publication state; adding that contract raises the current working-tree gate from 173/173 to 174/174. It is a post-tag record and does not change the audited package contents.

## ADR-085 — Phase 27 `1.0.0` publication evidence

Status: accepted on 2026-11-28 as the final Phase 27 evidence record. It records the completed publication and smoke evidence after ADR-084 authorization. It does not authorize another publication, a patch release, a deprecation, an unpublish, a dist-tag change, a retag or any other registry mutation.

Inputs: version `1.0.0`, tag `v1.0.0`, immutable release commit `447736d3d1664e34d17e9fe6b5394e64f4327518`, operator `pedrozappa`, workflow run <https://github.com/PedroZappa/strudel-lsp-server/actions/runs/46139316105>, and versioned release record <https://github.com/PedroZappa/strudel-lsp-server/releases/tag/v1.0.0>.

Evidence:

- Tag and workflow: pushing the existing local annotated tag published remote tag object `bdc983ab680d6a012f4eff397ae5ed4b9cf1ae25`, which peels to the exact audited commit. Run `46139316105` validated commit `447736d3` through the full workflow gate. The first publish job was blocked before npm mutation because the `npm-release` environment had no exact `v1.0.0` tag policy; the operator-approved policy id `68615060` was added and the failed job was rerun. Validation job `140962208074` and publish job `140962206772` then completed successfully. The publish job used OIDC under the protected `npm-release` environment and `npm publish --access public`; no local publish, republish or credential handling occurred.
- Registry visibility: the workflow polled `npm view strudel-lsp-server@1.0.0 version --prefer-online` and observed the new version on attempt 7 of 12 before running its post-publish install and signature checks. Independent registry checks were performed after full visibility.
- Registry and tarball identity: `npm view strudel-lsp-server@1.0.0 --json` matched the release manifest for name, version, description, AGPL-3.0-only licence, homepage, repository, bugs, engines, `bin` and maintainers. `dist-tags.latest` was `1.0.0`, no `deprecated` field was present, and `gitHead` was `447736d3d1664e34d17e9fe6b5394e64f4327518`. The published tarball had `fileCount` 171, `dist.shasum` `8ac2d097670c0df351c0be0f13f4176a27b3867f` and `dist.integrity` `sha512-iFie0YnRQA0MFSyu/9oMwEpz86Bg8Ts5fFJ4mVkQcUIF68vdEpcRMpxNVI37k2BKD8sHm+HzYg35tLSyMyFdhg==`. An independently downloaded registry tarball reproduced both digests and 171 entries; a local `npm pack --dry-run --json` from the audited tree reproduced the same 189,614-byte shasum and integrity. The registry publisher was `GitHub Actions <npm-oidc-no-reply@github.com>`.
- Signatures and provenance: `npm audit signatures --json --include-attestations` on the clean public-registry install reported `invalid: []` and `missing: []` and verified `strudel-lsp-server@1.0.0` with URL and provenance attestations. The registry attestation endpoint returned two attestations, including SLSA v1. The subject was `pkg:npm/strudel-lsp-server@1.0.0` with SHA-512 digest `88589ed189d1400d0c152caeffda0cc04a73f3a060f13b397c5278995910714205ebcbdd129711329c4d548dfb93604a0fcb079be1f3620df9b4b4b233215d86`, the decoded published integrity. The SLSA predicate named workflow ref `refs/tags/v1.0.0`, repository `https://github.com/PedroZappa/strudel-lsp-server`, path `.github/workflows/release.yml`, resolved dependency commit `447736d3d1664e34d17e9fe6b5394e64f4327518`, GitHub-hosted builder and invocation `https://github.com/PedroZappa/strudel-lsp-server/actions/runs/46139316105/attempts/2`.
- Clean installs: isolated installs outside the repository used a fresh npm cache with no repository `.npmrc`. The local prefix used `--ignore-scripts --prefer-online`; the global prefix used `--prefer-online`. Both installed manifests reported name `strudel-lsp-server`, version `1.0.0`, licence `AGPL-3.0-only`, executable `./dist/src/server.js` and engines Node `^24.0.0 || ^26.0.0` with npm `>=11 <12`; both installed `LICENSE` files contained the AGPL notice. `npm ls -g` in the isolated prefix reported `strudel-lsp-server@1.0.0`.
- Documented launch and stdio: `strudel-lsp-server` resolved from the isolated global `PATH`, and that installed shim completed `initialize`, `initialized`, `shutdown` and `exit` using the existing framing and capability assertions in `scripts/lib/installVerification.mjs`. The initialize result advertised completion, definition and workspace-symbol providers and the process exited successfully. No checkout server entry point was used for this check.
- Environment: darwin-arm64 with Node `v26.8.2` and npm `11.19.1`, registry `https://registry.npmjs.org/`, `legacy-peer-deps=false` and empty `omit`. No token, password, OTP, recovery code, private key or private configuration value was read or recorded by the agent.
- Release record: the GitHub release for `v1.0.0` is created from the exact tag only after these checks pass, with no binary assets and with `.github/RELEASE_NOTES_v1.0.0.md` as its body. `CHANGELOG.md`, `README.md`, `docs/ROADMAP.md` and `docs/TESTING_STRATEGY.md` were reconciled from prepared-candidate wording to published-release wording after the immutable artifact was verified.

Rationale: the published artifact, not the candidate gate, is what consumers install. Recording the exact workflow identities, immutable tarball digests, signature and provenance fields, public-install behaviour and environment distinguishes verified release evidence from the earlier local audit and keeps ADR-083 and ADR-084 as point-in-time records.

Consequences:

- Phase 27 is complete. `1.0.0` is the latest published release; `0.5.0`, `0.4.0`, `0.3.0`, `0.2.0` and `0.1.0` remain available and unchanged.
- The v1 stability contract takes effect with the ADR-082 capability matrix. Later changes follow the ADR-063 SemVer rules and require their own approval, gates and evidence.
- The initial environment-policy block and rerun are recorded as release-process evidence, not as a registry repair. No deprecation, manual dist-tag change, unpublish, retag, second publish or other registry mutation occurred.
- ADR-083, ADR-084 and their contract tests remain point-in-time records. The post-tag documentation commits changed repository docs and tests only; the tag, release commit and published tarball were not changed.
- The `test/releaseWorkflow.test.ts` evidence contract pins the workflow, tarball digests, provenance fields and absence of unapproved registry mutations, raising the current working-tree gate from 174/174 to 175/175 without changing the immutable release.
- Any later defect must be corrected in a new version through the same controlled workflow rather than replacing this immutable release.

## ADR-086 — TypeDoc API reference generation

Status: accepted on 2026-11-28 for local developer documentation; the advisory acceptance recorded below is superseded by ADR-089. This decision adds a development dependency and generated HTML reference only; it does not change the published package contents, runtime behaviour, LSP capabilities, version, tag or registry state.

Decision: integrate TypeDoc `0.28.20` as an exactly pinned dev dependency and configure `typedoc.json` with `entryPointStrategy: "expand"`, `entryPoints: ["src"]`, `out: "docs/api"`, `tsconfig: "tsconfig.json"`, `exclude: ["**/generated.ts"]`, `excludeExternals`, `excludeInternal` and `excludePrivate` enabled, `treatWarningsAsErrors` enabled, and the `bash`, `js`, `json` and `vim` comment languages used by existing source documentation. `npm run docs:api` writes the HTML reference; `npm run docs:api:check` runs TypeDoc with `--emit none` and is part of `npm run check`, `make check`, CI and the controlled release gate. Generated output is ignored by Git, Prettier and ESLint so the hand-authored documents under `docs/` remain authoritative.

Rationale: the project already documents public-facing TypeScript interfaces and internal architectural boundaries in source comments. TypeDoc is the established Doxygen-equivalent for TypeScript and reads the project's actual `tsconfig.json`, avoiding a second source of truth for API signatures. Keeping the generated reference local and uncommitted gives contributors browsable documentation without mixing generated pages into the specification and decision records. Warning-as-error validation keeps broken links and undocumented comment languages from silently degrading the reference. `typedoc-plugin-markdown`, API Extractor and dependency-cruiser remain deferred because no current requirement needs Markdown API output, rolled-up declaration bundles or import-graph analysis.

Licence and compatibility evidence: TypeDoc `0.28.20` is Apache-2.0 licensed and declares support for TypeScript `6.0.x`, matching the pinned `typescript@6.0.3`. Its transitive `minimatch@10.2.6` currently has the moderate advisory GHSA-g3hv-75wg-m249 / CVE-2026-118764, affecting `minimatch >=7.0.0 <11.0.1`. The vulnerable optimisation path requires `optimizationLevel >= 2`; installed `minimatch@10.2.6` defaults to level `1`, and TypeDoc does not set that option. Glob patterns come from the repository-controlled `typedoc.json`, and the dependency is dev-only, so this is accepted as a toolchain advisory rather than a runtime exposure. npm reports no compatible fix within the maintained TypeDoc line: overriding to patched `minimatch@11.0.1` is not API-compatible with TypeDoc `0.28.20` because TypeDoc calls the removed public `matchOne` method, and npm's suggested `typedoc@0.23.25` only supports TypeScript `4.6.x`–`4.9.x`. The advisory is recorded here rather than silently ignored; upgrading must be a deliberate compatibility review when TypeDoc publishes a supported release with patched `minimatch`.

Audit policy: CI and the controlled release workflow keep `npm audit --omit=dev` as a blocking runtime dependency gate and run full `npm audit` as an advisory step with `continue-on-error: true`. At ADR-086 acceptance, `npm audit --omit=dev --json` reported zero vulnerabilities while the full audit reported the two TypeDoc/minimatch entries. ADR-089 supersedes that accepted development-toolchain risk and records the scoped remediation. The policy distinguishes published-runtime risk from development-toolchain risk and keeps new production advisories blocking.

Consequences:

- `package.json` and `package-lock.json` gain one pinned dev dependency and two documentation scripts. Published `files`, `bin` and runtime dependencies are unchanged.
- `typedoc.json` is the single source of truth for API-reference generation. `docs/api/` is gitignored and excluded from Prettier and ESLint; `make clean` removes it with other generated output.
- API documentation is validated in the same local and CI gates as type checking, linting and formatting, so a comment or link regression fails before merge.
- `test/packageScripts.test.ts` pins the dependency, scripts, configuration, Makefile targets, ignore rules and CI wiring. `test/releaseWorkflow.test.ts` and the CI audit contract pin the blocking runtime audit and advisory full audit. No parser, semantic, protocol or published-artifact behaviour is changed.

## ADR-087 — Phase 28 `$:` active-pattern declarations

Status: accepted on 2026-11-28 for the authorized first Phase 28 task. This decision adds a bounded static syntax model and documentation hints. It does not add an LSP capability, diagnostic code, metadata record, runtime command, version, tag or publication.

Problem: Phase 28 requires a phase-specific ADR with authoritative evidence before `$:` active-pattern semantics may be modelled. The language server must expose useful editor context without claiming playback, scheduler, mute or solo state that cannot be known from source alone.

Evidence:

- The official Strudel FAQ (<https://strudel.cc/learn/faq/>) says “Using the $ operator, several patterns can be played at once” and its cheat sheet says “`$:` at the start of a line, defines a member of the stack”. The same guidance is present in the pinned `@strudel/core@1.2.6` website source at <https://codeberg.org/uzu/strudel/src/tag/@strudel%2Fcore%401.2.6/website/src/pages/learn/faq.mdx>.
- Installed `@strudel/transpiler@1.2.6` (`node_modules/@strudel/transpiler/transpiler.mjs:118-119`) rewrites every acorn `LabeledStatement`. Its `labelToP` helper comments “converts label expressions to p calls: \"x: y\" to \"y.p('x')\"” (`:468`), uses `node.body.expression` as the receiver (`:477`) and passes `node.label.name` as the string argument (`:486`). The rewrite is therefore source-level semantics for a label followed by an expression statement, not a declaration of a JavaScript value.
- ECMAScript labelled statements (§14.13, <https://tc39.es/ecma262/multipage/ecmascript-language-statements-and-declarations.html#sec-labelled-statements>) are only targets for labelled `break`/`continue`; the label does not create a binding. Strudel deliberately overloads this unused syntax, as recorded in the maintainer discussion at <https://codeberg.org/uzu/strudel/issues/990>.
- The pinned `tree-sitter-strudel@2.0.2` grammar already exposes `labeled_statement` and the syntax adapter normalizes it as `labeledStatement`, so no grammar change or copied parser code is needed.

Decision:

- Model only a top-level `$:` label followed by a non-error expression statement as a parser-independent internal `activePattern` symbol. Named labels, `_$`, `S$`, mute/solo behaviour and runtime registration state are out of scope.
- The symbol is a registration marker, not a binding: it is excluded from global bindings so an identifier `$` never resolves to it and it cannot enter completion, rename, inlay hints or semantic-token classification.
- Infer the symbol's Strudel type from the labelled body expression. A malformed or incomplete statement produces no `activePattern` symbol.
- Expose the marker through the existing document-symbol and hover surfaces only: an outline entry uses the already-advertised `variable` kind and the exact `$` token range, while hover calls it an “Active pattern marker” and states that `$:` transpiles to `.p('$')` on the following pattern expression with no playback or scheduler state inferred.
- No capability, diagnostic code, metadata snapshot, parser dependency, runtime evaluation or published package state changes.

Rationale: the official docs establish `$:` as user-facing syntax, and the pinned transpiler gives an exact, versioned rewrite that can be described safely from source. Reusing internal symbol plumbing keeps the feature parser-independent and incremental. Reusing existing document-symbol and hover capabilities provides useful context while the dedicated internal kind prevents accidental variable semantics. Runtime state, named-label variants and mute/solo conventions require separate evidence and an explicit later decision.

Consequences:

- `docs/LANGUAGE_SPECIFICATION.md`, `docs/SEMANTIC_ENGINE.md`, `docs/LSP_FEATURES.md` and `CHANGELOG.md` record the bounded behaviour. The active roadmap task remains a proposal checkbox until phase-level release planning accepts it.
- Parser, semantic, feature and live-coding/recovery tests cover the stable syntax node, inferred `Pattern` type, non-binding behaviour, outline entry, hover wording and incomplete input. No frozen capability or diagnostic-code contract changes.
- Any later extension to named labels, mute/solo markers, diagnostics or code lenses needs new authoritative evidence and a separate ADR under the Phase 28 gate.

Implementation note: parser, semantic and feature suites pass for the new cases; the focused gate covers `npm run typecheck`, `npm run test:parser`, `npm run test:semantic` and `npm run test:features`. Final validation ran `npm run check` with typecheck, lint, formatting, TypeDoc and 183/183 tests passing, plus `npm run benchmark:check` with all 20 workloads within existing p50/p95/p99 thresholds.

## ADR-088 — Phase 28 unknown-sample diagnostic catalog gate

Status: accepted on 2026-11-28 for the authorized Phase 28 unknown-sample task. This decision records that the required catalog gate fails for the pinned Strudel 1.2.6 target. It rejects a global unknown-sample diagnostic and changes no runtime behaviour, capability, diagnostic code, configuration key, metadata snapshot, version, tag or registry state.

Problem: Phase 28 permits unknown-sample diagnostics only with a complete, versioned and authoritative sample catalog whose source, version and coverage gate are recorded, with all speculative cases suppressed during incomplete edits. The decision must establish whether such a catalog exists before any diagnostic certainty is advertised.

Evidence:

- Pinned official documentation treats the sound inventory as mutable runtime state. `website/src/pages/learn/samples.mdx` describes a built-in “sample map” (`:19`) and names `bd`, `sd`, `hh` and `misc` only as defaults (`:23`); it directs users to the REPL `sounds` tab for available names (`:60`) and documents arbitrary `samples({...})` maps that can override defaults (`:119,136-137`) and remote `strudel.json` maps (`:153-162`). The pinned FAQ asks where to see “all the samples and synths” and answers that the tab lists what is “currently loaded” (`website/src/pages/learn/faq.mdx:90-92`). The technical manual documents open registration through `registerSound(name, ...)` (`website/src/pages/technical-manual/sounds.mdx:14,18,32`) and `soundAlias` (`samples.mdx:62-67`). These sources are tied to the `@strudel/core@1.2.6` tag commit `d198910a86fcaecd658ef528bfa6d7884e93490b`.
- `@strudel/reference` has versions through `1.2.2` and no `1.2.6`. Its README (`node_modules/@strudel/reference/README.md:3`) describes metadata for “all documented strudel functions”, not sample names. Inspection of its 577 records found no entries for `bd`, `sd`, `hh`, `misc`, `RolandTR909`, `RolandTR808_bd`, `white`, `pink`, `z_sine`, `gm_piano` or `bassdrum`; `sine` and `square` are signal constants, not samples. The generated `strudel-1.2.6` snapshot explicitly records `@strudel/reference@1.2.2` as its record source (`src/languageDatabase/generated.ts:5-16`), so it cannot establish 1.2.6 sample completeness.
- `@strudel/repl@1.2.6/prebake.mjs:23-41` loads sample-map URLs from mutable GitHub `main` branches (`felixroos/dough-samples`, `todepond/samples`), registers finite synth/ZZFX/soundfont names and applies bank aliases. `@strudel/repl@1.2.6/package.json:28-37` still depends on `@strudel/core@1.2.4`, `@strudel/mini@1.2.4`, `@strudel/webaudio@1.2.5` and `@strudel/soundfonts@1.2.5`. A point-in-time 2026-11-28 read of the mutable maps found drift from the documented defaults, including a missing `uzu-drumkit.json`. The published REPL package therefore does not define a reproducible all-1.2.6 catalog.
- Finite built-in subsets exist — waveform names in `superdough@1.2.6/synth.mjs:20-24`, noise names in `helpers.mjs:6`, `zzfx`/`z_*` names in `zzfx.mjs:80-82` and `gm_*` names from `@strudel/soundfonts@1.2.5` — but they do not close the set of valid names because sample maps, aliases, imports and runtime registrations remain open-ended.
- The server supplies no runtime inventory: `src/server.ts:137` constructs `createDefaultLanguageDatabase()` without runtime sample records. The seven-code frozen diagnostic vocabulary in `src/configuration/diagnostics.ts:5-13` and `test/lsp/frozenBaselineContract.test.ts:59-67,159-163` explicitly rejects `unknown-sample`. Semantic analysis creates a `sample` reference only for an explicit catalog entry (`src/semantic/statementAnalyzer.ts:801-849`), and the mini-notation AST deliberately excludes sample identity (`src/miniNotation/ast.ts:132-137`). Source-local literal `samples({...})` keys remain authoritative for completion and hover (`src/features/miniNotationCandidates.ts:79-114,153-214`).
- Third-party sample maps inspected for provenance carry mixed CC-BY, CC0 and CC-BY-SA attribution in `felixroos/dough-samples/README.md`. Any future derived catalog must pin source revisions and integrity and record attribution; audio redistribution is a separate question.

Decision:

- **Fail the completeness gate. Do not add a global `unknown-sample` diagnostic for Strudel 1.2.6.** Keep the seven frozen diagnostic codes and the configuration contract that ignores an `unknown-sample` severity entry.
- Keep source-local literal `samples({...})` keys and explicitly injected runtime sample records as the only authoritative sample-name facts. An unmatched name remains silent; it is not evidence of invalidity.
- Finite, pinned built-in sound names may be considered for completion or hover only with recorded provenance. They must not be used to assert that every other name is wrong.
- A future global diagnostic requires a new ADR proving: an immutable catalog pinned to the exact Strudel target and covering every default map, synth, soundfont and alias; recorded source revision, integrity, version and attribution; a closed-world contract addressing local maps, imports, aliases and runtime registration; exact source ranges; suppression for syntax errors, incomplete edits, dynamic/spread keys and unknown provenance; and an additive MINOR contract update under ADR-063.

Rationale: official sources make the valid-name set open-world and session-dependent. The bundled metadata is documented-function metadata one minor version behind the pinned language target, and the REPL uses mutable remote map URLs with mixed package versions. A global verdict would therefore produce false positives exactly during live coding, when maps are incomplete or user-defined. The current conservative model already provides useful completion and hover from authoritative document-local or injected facts without claiming completeness.

Consequences:

- No diagnostic, capability, configuration, metadata, parser, runtime, version, tag or publication change is made by this decision. The active roadmap task remains unchecked because active phases are proposal-only until a phase release gate accepts work.
- `docs/LANGUAGE_SPECIFICATION.md`, `docs/SEMANTIC_ENGINE.md` and `docs/LSP_FEATURES.md` record the gate result. The frozen baseline contract and its negative `unknown-sample` assertions remain authoritative.
- Any later attempt to add the diagnostic must reopen this gate with immutable catalog evidence and explicit acceptance of the diagnostic-code contract change; incomplete input and dynamic samples remain silent until then.

Implementation note: this is an evidence-only outcome. Final validation ran `npm run check` with typecheck, lint, formatting, TypeDoc and 184/184 tests passing. No benchmark run was required because runtime code did not change.

## ADR-089 — TypeDoc minimatch advisory remediation

Status: accepted on 2026-11-28 after explicit approval. This decision supersedes the accepted toolchain-advisory risk in ADR-086. It changes only development dependencies, documentation tooling and the root package manifest; runtime dependencies, published runtime code, LSP behaviour, version, tag and registry state are unchanged.

Problem: GHSA-g3hv-75wg-m249 / CVE-2026-118764 affects `minimatch >=7.0.0 <11.0.1`. TypeDoc `0.28.20` declares `minimatch ^10.2.5`, so the full audit reported two moderate findings. The roadmap requires a reviewed compatibility path rather than a downgrade or an override that breaks TypeDoc.

Evidence:

- The GitHub advisory records the patched version as `minimatch 11.0.1` and describes denial of service through glob-part amplification when `optimizationLevel >= 2` (<https://github.com/advisories/GHSA-g3hv-75wg-m249>).
- Registry inspection on 2026-11-28 found `typedoc@0.28.20` still latest. It declares `minimatch ^10.2.5` and supports TypeScript `6.0.x`, matching this project's pinned `typescript@6.0.3`. npm's suggested `typedoc@0.23.25` supports only TypeScript `4.6.x`–`4.9.x`; the published `1.0.0-dev.*` versions are old prereleases using `minimatch ^3`, so none is a forward fix.
- TypeStrong/typedoc#3150 confirms that forcing `minimatch@11` alone makes TypeDoc crash with `mini.matchOne is not a function` (<https://github.com/TypeStrong/typedoc/issues/3150>). The open upstream pull request TypeStrong/typedoc#3151 changes `minimatch` to `^11.0.1` and replaces the removed `matchOne` call with the public partial-match API using a `flipNegate` matcher (<https://github.com/TypeStrong/typedoc/pull/3151>). No fixed TypeDoc release exists yet.
- The project's installed TypeDoc `0.28.20` has the vulnerable `matchOne` call in `dist/node-utils.js`; the pinned source and package versions make a narrow backport reproducible.

Decision:

- Keep TypeDoc `0.28.20` pinned and add a scoped npm override for `typedoc > minimatch` to `^11.0.1`. Do not change runtime dependencies or the audit policy.
- Apply the exact API change from TypeDoc PR #3151 through `scripts/patch-typedoc.mjs`, invoked by `predocs:api` and `predocs:api:check`. The patch is idempotent, accepts an explicit target for tests, and fails loudly if the installed TypeDoc shape is unsupported instead of silently ignoring a future upgrade.
- Keep the patch local to the development toolchain. Remove the override, pre-scripts and patch once a released TypeDoc includes the upstream fix, then update this decision and the dependency pin deliberately.
- Add contract tests for the override, lockfile resolution, exact public-API rewrite, idempotency and unsupported-shape failure.

Rationale: a downgrade would break TypeScript 6 support, while an unpatched override would break documentation generation. The scoped override removes the vulnerable version from the lockfile; the small local backport preserves TypeDoc behaviour by using the public API that upstream selected. Keeping the patch script outside the package `files` allowlist avoids shipping it to consumers or changing runtime installs.

Consequences:

- `npm install` now resolves `typedoc > minimatch@11.0.9`, and the full `npm audit` reports zero vulnerabilities. `npm audit --omit=dev` remains a blocking gate; the advisory full audit remains advisory but now passes.
- `npm run docs:api` and `npm run docs:api:check` apply the patch before TypeDoc runs. A future TypeDoc upgrade must be reviewed against the patch script; an unsupported shape fails the documentation gate.
- `docs/TESTING_STRATEGY.md`, `docs/ROADMAP.md`, `CHANGELOG.md` and package-script contracts record the remediation. No capability, protocol, parser, metadata, metadata snapshot, version, tag or registry change is made.

Implementation note: final validation ran `npm run check` with typecheck, lint, formatting, TypeDoc and the full test suite passing. `npm audit --omit=dev --json` reports zero vulnerabilities, as does `npm audit --json`. Benchmarks were not rerun because runtime code did not change.

## ADR-090 — Phase 28 note/scale-aware mini-notation completion

Status: accepted on 2026-11-28 for the authorized next Phase 28 task. This decision adds feature-layer completion and hover enrichment for documented scale type names. It does not add an LSP capability, trigger character, diagnostic code, configuration key, metadata snapshot, runtime evaluation, version, tag or publication.

Problem: the v1 step context offers source-local sample keys, catalog samples and metadata-backed note names. Phase 28 permits richer note/scale-aware completion only with pinned language evidence. A naive scale-aware note filter would be unsound because `scale()` transforms or quantizes values after the pattern is written rather than defining the literal input vocabulary.

Evidence:

- The pinned `strudel-1.2.6` `note` record (`src/languageDatabase/generated.ts:8273-8292`, source `controls.mjs:367`) documents letters a–g/A–G, optional `b`/`#` accidentals, an optional possibly negative octave 0–9, default octave 3, and MIDI numbers. Its pinned examples include `c`, `bb`, `Bb`, `f#`, `c3`, `A4`, `Eb2`, `c#5` and `60 69 65 64`. Official Strudel documentation agrees at <https://strudel.cc/understand/pitch/> and <https://strudel.cc/workshop/first-notes/>.
- The pinned `scale` record (`src/languageDatabase/generated.ts:10203-10235`, source `tonal.mjs:231`) states that `scale` “Turns numbers into notes in the scale (zero indexed) or quantizes notes to a scale”, that negative numbers and accidentals may be used, and that a scale is a root note followed by `:` and a scale type. Its examples contain `C:major`, `C:<major minor>/2`, `C:ritusen`, `C:major:blues` and `Cb2 major` (<https://strudel.cc/workshop/first-notes/> documents the same form). The generated snapshot records its exact pinned provenance at `src/languageDatabase/generated.ts:3-45`.
- In `@strudel/tonal@1.2.6`, a note string passed through `scale()` is quantized to the nearest scale note while a number is interpreted as a zero-based scale degree; this is a runtime value transform, not a restriction on which note names or numbers a user may type (<https://unpkg.com/@strudel/tonal@1.2.6/tonal.mjs>). A scale-filter would therefore reject valid source such as `note("db3").scale("C:minor")`.
- The semantic catalog registers the global `scale` record but does not attach `miniNotationArguments` to the `.scale(...)` method form. The exact member-call string shape is available from the syntax layer, so a bounded feature-layer fallback can enrich method strings without changing semantic inference or the generated snapshot.

Decision:

- Add `scale type` completion candidates only inside a literal `.scale("...")` or `scale("...")` mini-notation step. Derive candidates deterministically from the pinned `scale` record: take string literals in examples, require a `:` separator, and collect alphabetic mini-notation step names after it. This yields `blues`, `major`, `minor` and `ritusen` from the pinned snapshot; no scale name is hardcoded and a record with stripped examples produces no candidates.
- Add matching hover for an exact completed scale type name. Replace only the pinned lexer's exact step-token range and preserve case-insensitive prefix matching.
- Do not filter, rank by validity, or suppress `note()` candidates based on an observed scale. A scale may quantize a note at runtime, but every documented note token remains valid source input.
- Recognize the exact `.scale(...)` string shape in the feature layer only when the callee is a member expression named `scale` and the first argument is a plain double-quoted literal. Do not infer the receiver type, evaluate the pattern, or add a new semantic mini-notation argument.
- Keep completion trigger characters, the advertised capability matrix, diagnostic codes, configuration keys, generated metadata and the AST unchanged.

Rationale: scale types are documented input to a value transform, while note names and degrees remain valid independently of that transform. Deriving candidates from the pinned record avoids inventing an incomplete scale catalog, and the narrow syntax fallback covers the documented method form without turning the language server into a pattern evaluator. This is an additive completion enrichment with a conservative fallback on dynamic, incomplete or unrecognized syntax.

Consequences:

- `docs/LANGUAGE_SPECIFICATION.md`, `docs/LSP_FEATURES.md`, `docs/TESTING_STRATEGY.md`, `CHANGELOG.md` and package contract tests record the bounded behavior. Frozen capability and diagnostic-code contracts remain authoritative.
- Feature tests cover pinned extraction from simple, alternation and colon-chain examples, exact replacement ranges, note-token preservation, stripping the pinned scale record, hover parity, and an incomplete live-coding chain. A stdio test covers the same method form without changing the capability matrix.
- Any future scale-degree or note-quantization diagnostic requires a separate ADR with an exact closed-world contract; this decision merely offers documented scale type names as completion candidates.

Implementation note: final validation ran `npm run check` with typecheck, ESLint, Prettier, TypeDoc and 189/189 tests passing. `npm run benchmark:check` reran all 20 advisory workloads within existing p50/p95/p99 thresholds after the completion/hover path changed; the directly affected workloads reported completion-medium 0.146/0.170/0.211 ms and hover-large 0.002/0.003/0.003 ms on darwin-arm64 with Node v26.8.2. `git diff --check` was clean. The earlier ADR-089 audit results (`npm audit --json` and `npm audit --omit=dev --json` both zero findings) remain preserved; no dependency or runtime code changed in this decision.

## ADR-091 — Phase 28 additional malformed mini-notation diagnostic gate

Status: accepted on 2026-11-28 as a research-only outcome for the authorized Phase 28 malformed-input task. This decision keeps the four mini-notation issue codes, the seven-code diagnostic vocabulary, the frozen capability and configuration contracts, the parser dependency and all runtime behaviour unchanged. No version, tag or publication change is involved.

Problem: Phase 28 permits additional malformed mini-notation diagnostics only with pinned lexer evidence, exact ranges and live-edit suppression before any diagnostic code is added. The decision must determine whether any form beyond `empty-group`, `unmatched-close`, `mismatched-close` and `empty-step` passes those gates, including whether an existing code could be reused without changing its established meaning.

Evidence:

- Pinned `@strudel/mini@1.2.6` (`node_modules/@strudel/mini/package.json:2-3`) defines a closed `step_char` set in `krill.pegjs:107-110`: a letter, digit, `~`, `-`, `#`, `.`, `^` or `_`. Group rules at `:113-128` require content and a closer; `polymeter_steps` at `:116-120` permits `%n` only after a polymeter `}`. Operator rules at `:132-163` allow optional numeric operands for `@`, `_`, `!` and `?`, and `slice_with_ops` at `:166` permits repeated operand-taking operators such as `a*2*3`. The quoted mini grammar is `mini = ws quote ws sc:stack_or_choose ws quote` at `:205-206`.
- Pinned `krill-parser.js:12-23` throws `peg$SyntaxError` with `expected`, `found` and `location`; `:455-477` records `start`/`end` offsets and `:2479-2485` builds the final error from `peg$maxFailPos`. Running `parse()` on quoted inputs confirmed one-character failures for `a%4` (`%`), `a**2` (second `*`), `a::b` (second `:`) and `[]` (`]`), but unclosed groups and trailing `,`/`*` fail at the injected closing quote. `mini.mjs:226-243` wraps user content in `"..."`, and `mini2ast` at `:193-201` discards structured `expected`/`found`/`location`, so EOF failures cannot yield a stable user-visible range.
- The pinned parser accepted `a@`, `a_`, `a!`, `a?`, `a.`, `a..`, `a.b`, `a@@2`, `a!!2`, `a??2`, `a?0.2?0.3`, `a*2*3`, `a...b` and `{a}%4`, and rejected `a%4`, `[a]%4`, `<a>%4`, `a**2`, `a//2`, `a::b`, `a,|b`, `a|,b`, `[]`, `<>`, `{}` and `()`. Pinned tests in `node_modules/@strudel/mini/test/mini.test.mjs:15-221` cover valid constructs only; they do not define a diagnostic contract for rejected input.
- Official documentation establishes that `~`/`-` are rests, `@`/`_` are weight, `!` is replication, `?` is probabilistic deletion, `%n` follows a polymeter group, `:` separates sample parameters, `.` is a foot and `^` marks the sequence start (<https://strudel.cc/learn/mini-notation/>, <https://strudel.cc/learn/faq/>). The REPL evaluates code on every update (<https://strudel.cc/technical-manual/repl/>), so source that resembles a parser failure is often an intentional intermediate edit.
- `src/miniNotation/analyzer.ts:68-76` already records that unterminated groups and trailing operators are suppressed because the pinned parser locates them at its injected quote. ADR-069 (`docs/DECISIONS.md:1367`) explicitly forbids new diagnostics for unclosed groups, trailing operators and unsupported characters. ADR-063 (`docs/DECISIONS.md:1191-1195`) treats a change to when a code is reported in clean versus incomplete input as breaking unless recorded as a correctness fix. Empty `()`, `<>` and `{}` are already covered by the existing `empty-group` code, so they are not new candidates.

Decision:

- **Fail the additional-diagnostic gate. Do not add a new diagnostic code and do not extend an existing code to a previously silent case.** Keep the four issue codes and their deterministic fixes unchanged.
- Keep unclosed groups, trailing separators and operators, unsupported characters, misplaced `%`, adjacent operators such as `**`/`::`/`,|`, and empty Euclid parentheses either silent or handled by their current `empty-group` classification. A text-only rule cannot distinguish a settled typo from a live edit without cursor/debounce and parse-failure precedence, so it cannot satisfy the suppression gate.
- Keep the seven frozen diagnostic codes, five severities, configuration schema, capability matrix, negative `diagnosticProvider` assertion, generated metadata and parser dependency unchanged. No quick fix is added.
- Record regression tests that pin the evaluated grammar-rejected forms as silent and that pin the exact lexer range of the misplaced `%` token without treating it as an error. This prevents a later change from silently reversing the gate.
- Re-evaluation requires a new ADR with: a mapping from raw `peg$SyntaxError.location` to source-content offsets that never points at the injected quote; cursor-aware or debounced suppression for incomplete edits; one issue per parse failure with explicit cascade precedence; exact ranges; and an additive MINOR contract update under ADR-063. Misplaced `%` is the first candidate to revisit, followed by adjacent operand-taking operators.

Rationale: the pinned grammar proves some forms invalid, but proof of invalidity alone is insufficient for editor diagnostics. The parser exposes only one failure position and broad expectations, several rejected forms are normal transient states during live coding, and many visually similar adjacent operators are valid. A diagnostic without edit context would produce false positives exactly when the editor is most active. The current conservative model already reports the four cases with stable, actionable ranges and leaves recovery states silent.

Consequences:

- No diagnostic, capability, configuration, quick-fix, metadata, parser, runtime, version, tag or publication change is made by this decision. The active roadmap checkbox remains unchecked until a Phase 28 release gate accepts the work.
- `docs/LANGUAGE_SPECIFICATION.md`, `docs/LSP_FEATURES.md`, `docs/SEMANTIC_ENGINE.md`, `docs/TESTING_STRATEGY.md`, `docs/ROADMAP.md` and focused lexer/feature regression tests record the gate result. Frozen baseline and ADR-069 suppression assertions remain authoritative.
- Any future attempt to add one of these diagnostics must reopen this gate with cursor-aware evidence and explicit acceptance of the diagnostic-code contract change.

Implementation note: focused suites passed with `npm run test:mini` (10/10), `npm run test:features` (70/70) and `node --test dist/test/releaseWorkflow.test.js` (31/31). The full `npm run check` then passed strict TypeScript, ESLint, Prettier, TypeDoc and 192/192 tests on darwin-arm64 with Node v26.8.2. `git diff --check` was clean. The expected error from the ADR-089 unsupported-shape negative test was printed but did not fail that test. No runtime code path changed, so `npm run benchmark:check` was not rerun; the ADR-090 latency evidence remains current.

## ADR-092 — Phase 28 template-literal mini-notation attachment gate

Status: accepted on 2026-11-28 as a research-only recommendation for the authorized Phase 28 template-literal task. This decision changes no source behaviour, capability, diagnostic code, configuration key, token kind, AST kind or parser dependency. It narrows ADR-021 and ADR-069 by recommending a future bounded lexical seam for substitution-free backticks, but does not implement it. No version, tag or publication change is involved.

Problem: determine whether template-literal and nested-substitution mini-notation attachment can be added as a bounded lexical extension without inferring pattern evaluation or altering the structured recovery AST.

Evidence:

- Official Strudel documentation states that the mini-notation example “is enclosed in backticks (`), which allows you to write multi-line strings”, that “You can also use regular double quotes (\") for single line mini-notation”, and that single quotes produce a regular string “not parsed as mini-notation” (<https://strudel.cc/learn/mini-notation/>). The REPL manual says “double quoted strings” create mini notation and shows `note(m('c3 [e3 g3]*2', 5))`, with the second argument carrying source location (<https://strudel.cc/technical-manual/repl/>).
- Pinned `@strudel/transpiler@1.2.6` converts both forms: `isStringWithDoubleQuotes` checks `node.raw[0] === '"'` (`transpiler.mjs:375-380`), `isBackTickString` checks `node.type === 'TemplateLiteral' && parent.type !== 'TaggedTemplateExpression'` (`:382-384`), and the branches call `miniWithLocation` for the double-quoted value and the template's first quasi `quasis[0].value.raw` (`:71-89`). `miniWithLocation` passes the original node start as the source offset (`:386-407`). Pinned tests confirm that both `"c3"` and `` `c3` `` become `m('c3', 0)` while a tagged template remains unchanged (`test/transpiler.test.mjs:13-22`).
- The pinned transpiler does not define substitution semantics. For templates with `${...}` it feeds only `quasis[0].value.raw` to mini notation and drops the expression and remaining quasis (`:71-80`). The only pinned mini-adjacent substitution example appears inside `/* mini-off */` as ``const drumPat = `${randPrefix}d`;`` (`test/transpiler.test.mjs:59-72`), and the linked upstream change describes an escape hatch for “format strings / nested quotes / multiline strings” (<https://codeberg.org/uzu/strudel/pulls/1786>). No authoritative pinned document defines template substitutions as mini syntax.
- The local grammar preserves substitution structure: `template_string` repeats template characters and `template_substitution`, and `template_substitution` wraps a named `expression` field (`node_modules/tree-sitter-strudel/grammar.js:370-376`). The adapter copies native start and end indexes into absolute ranges (`src/syntax/treeSitterSyntaxAdapter.ts:113-124`). The semantic engine already infers a substitution's expression as ordinary JavaScript (`src/semantic/statementAnalyzer.ts:619-627`, `:666-670`) while `miniNotationAnalysis` currently returns `undefined` for every template (`:851-864`).
- ADR-021 (`docs/DECISIONS.md:303,310`) and ADR-069 (`:1379`) define the current double-quoted-only seam and keep templates and nested substitutions outside the recovery AST. ADR-090 (`:1902-1906`) deliberately limits scale candidates to plain double-quoted `scale("…")` syntax. The frozen capability, severity, configuration and diagnostic-code contracts remain authoritative.

Decision:

- **Accept a bounded extension as a future recommendation, not as an implemented capability.** A later, separately authorized phase may analyze untagged `templateString` arguments that have no `templateSubstitution` child, using the existing catalog-declared mini argument positions and `analyzeMiniNotation`.
- The future content range must be the raw source between the backticks (`node.range.startOffset + 1` to `node.range.endOffset - 1`); tokens, issues and recovery AST nodes must retain absolute document ranges so incremental reuse continues to shift them. Token kinds, AST kinds, the four mini issue codes, fixes, capabilities, severities, configuration and parser dependency stay unchanged.
- Keep `${...}` substitution expressions, their contents and any later template quasis outside mini notation. Do not add a substitution token or AST kind, do not evaluate expressions, and do not infer whether a substituted value is a note, sample, number or pattern. Expressions inside substitutions continue through ordinary JavaScript inference, and string-literal arguments to nested calls attach only through the existing catalog mechanism.
- Keep sample-name inference limited to identifier-like plain double-quoted arguments under ADR-068 and ADR-088, and keep the ADR-090 scale-candidate fallback limited to plain double-quoted literals. The extension does not touch formatting, refactoring or code-action protection of template content.
- Do not analyze the first quasi of a substituted template. Although the pinned transpiler converts that quasi, it discards the expression and remaining text, has no documented substitution contract, and has an explicit mini-off escape hatch. Reopening this boundary requires versioned authoritative semantics, stable substitution ranges and a new ADR.
- Keep the current research-only behaviour: template mini arguments continue to carry `analysis: undefined`, and the Phase 28 checkbox stays unchecked until a release gate accepts implementation. Regression tests pin the substitution, tagged-template and single-quoted boundaries so a later implementation must update them deliberately.

Rationale: official documentation and the pinned transpiler give an exact, range-preserving rule for substitution-free backticks, so that subset is a sound lexical extension with no evaluation or AST change. Substituted templates have no such contract: the transpiler silently uses only the first quasi, upstream documentation treats substitutions as an escape-hatch case, and a text-only analysis would have to guess intent. Implementing only the evidenced subset avoids false diagnostics during live edits and preserves the conservative model.

Consequences:

- No diagnostic, capability, configuration, quick-fix, metadata, parser, token, AST, runtime, version, tag or publication change is made by this decision. The active roadmap checkbox remains unchecked.
- `docs/LANGUAGE_SPECIFICATION.md`, `docs/SEMANTIC_ENGINE.md`, `docs/LSP_FEATURES.md`, `docs/TESTING_STRATEGY.md`, `docs/ROADMAP.md` and focused provider tests record the recommendation and current boundary. Frozen baseline and ADR-069 suppression assertions remain authoritative.
- A later implementation ADR must test exact content ranges, incremental edits that insert or remove `${`, tagged templates, single-quoted strings, unchanged diagnostics and the untouched ADR-090 fallback before changing any source behaviour.

Implementation note: focused suites passed with `npm run test:features` (71/71) and `node --test dist/test/releaseWorkflow.test.js` (32/32). The full `npm run check` then passed strict TypeScript, ESLint, Prettier, TypeDoc and 194/194 tests on darwin-arm64 with Node v26.8.2. `git diff --check` was clean. The expected error from the ADR-089 unsupported-shape negative test was printed but did not fail that test. No runtime code path changed, so `npm run benchmark:check` was not rerun; the ADR-090 latency evidence remains current.

## ADR-093 — Phase 28 bounded template-literal mini-notation attachment

Status: accepted on 2026-11-28 as the implementation decision for ADR-092's bounded recommendation. This decision deliberately supersedes the double-quoted-only lexical seam in ADR-021 and ADR-069 for untagged templates without substitutions. It changes semantic analysis behaviour but adds no capability, trigger, configuration key, diagnostic code, token kind, AST kind, metadata snapshot, parser dependency, version, tag or publication.

Problem: the language server already attached untagged template literals to a catalog-declared mini argument, but `MiniNotationArgument.analysis` stayed undefined. Official Strudel examples and the pinned transpiler show that substitution-free backticks are mini notation, while substituted templates lack a stable source-level contract. The implementation must close only the evidenced gap without inferring pattern evaluation.

Evidence:

- ADR-092 records the authoritative evidence: official Strudel documentation describes backticks as multi-line mini notation and double quotes as single-line mini notation; `@strudel/transpiler@1.2.6` converts untagged backticks using `quasis[0].value.raw` while tagged templates are preserved (`transpiler.mjs:71-89`, `:375-384`); and the local grammar exposes `templateSubstitution` as a named child (`node_modules/tree-sitter-strudel/grammar.js:370-376`).
- `src/semantic/statementAnalyzer.ts` already qualified `templateString` through `isMiniNotationString` but returned `undefined` from `miniNotationAnalysis` for every template. `analyzeMiniNotation` accepts absolute content offsets and already shifts tokens, issues, AST nodes and operator targets through `cloneStatementAnalysis`, so no new range model is needed.
- Probe of the committed `@strudel/reference@1.2.2` corpus found zero `templateString` and zero `templateSubstitution` nodes across its 484 examples. Implementing this seam cannot change the pinned `364` mini arguments or `2034` AST nodes in `validation/real-corpus.json`.
- Feature providers already consume `argument.analysis` through exact ranges, so populating that existing field does not require a new provider or protocol contract. The ADR-090 `.scale(...)` fallback remains a separate, plain-double-quoted feature-layer rule.

Decision:

- Analyze an argument when it is an untagged `templateString` with no direct `templateSubstitution` child and the catalog declares that argument position as mini notation. Use the existing analyzer over the raw source between backticks (`startOffset + 1` to `endOffset - 1`). Preserve absolute ranges for tokens, issues and every recovery AST node.
- Keep every substituted template outside mini analysis. Do not lex `${`, the substitution expression, the closing `}` or any later quasi; do not add a substitution token or AST kind; do not infer whether an interpolated value is a note, sample, number or pattern. Substitution expressions continue through ordinary JavaScript inference, and nested call arguments attach only through the existing catalog rule.
- Keep sample-name inference limited to identifier-like plain double-quoted arguments under ADR-068/ADR-088, keep ADR-090 scale candidates limited to double-quoted `scale("…")` strings, and leave formatting, refactoring and code-action protection of template content unchanged.
- Keep all frozen contracts authoritative: exact capabilities, five severities, seven diagnostic codes, configuration schema, four mini issue codes, diagnostic suppression rules and AST node kinds. This is an additive MINOR behaviour change under ADR-063, not a release gate acceptance.
- Replace the deliberately pinned ADR-092 assertions rather than weakening them. Tests now require exact template token/AST ranges, mini diagnostics, hover, completion and host-call signature help, while pinning the substitution, tagged-template, single-quoted and sample-inference boundaries. Incremental tests require range shifting, analysis removal when `${` is inserted and analysis restoration when it is removed.
- Leave every Phase 28 roadmap checkbox unchecked. No version bump, tag, release notes, publication or capability announcement is part of this decision.

Rationale: the pinned evidence gives an exact range-preserving rule for substitution-free backticks, and the existing analyzer/provider pipeline already expresses that rule. Analyzing only that subset closes a documented gap without guessing interpolation intent. Keeping substituted templates silent avoids false diagnostics in ordinary JavaScript and during live edits, while preserving the conservative ADR-069 recovery model.

Consequences:

- Untagged substitution-free templates now produce the same conservative structural diagnostics, hover, completion and semantic tokens as double-quoted mini arguments. Users can use the documented multi-line backtick form for mini notation.
- No new protocol surface or user setting is introduced. This decision does not change the corpus mini totals, but `npm run validate:corpus` currently fails on a pre-existing symbol/reference/unresolved drift that also reproduces from unmodified `HEAD`; deliberately regenerating that evidence is outside this decision.
- A future substitution-aware extension requires a versioned authoritative contract, stable source ranges for quasis and expressions, live-edit suppression evidence and a new ADR. It must not be introduced by broadening this lexical seam.

Implementation note: focused suites passed with `npm run test:semantic` (15/15), `npm run test:features` (73/73) and `node --test dist/test/releaseWorkflow.test.js` (33/33). The full `npm run check` then passed strict TypeScript, ESLint, Prettier, TypeDoc and 198/198 tests on darwin-arm64 with Node v26.8.2. The expected ADR-089 unsupported-shape error is now captured by the negative test's `spawnSync` assertion, so it is verified without polluting validation output. `npm run benchmark:check` reran all 20 advisory workloads within existing thresholds; the affected paths reported parse-analyze-medium 0.656/0.772/1.496 ms, completion-medium 0.152/0.178/0.224 ms and hover-large 0.002/0.002/0.003 ms for p50/p95/p99. Before ADR-093, `npm run validate:corpus` failed at `totals.symbols` because the committed report recorded 726 symbols/2044 references/1277 unresolved while a fresh run computed 747/2023/1256; the same drift reproduced from unmodified `HEAD` and the mini totals remained 364 arguments/2034 AST nodes. ADR-093 itself did not rewrite the corpus report; ADR-094 performed the deliberate evidence refresh below, after which `npm run validate:corpus` passes. `npm run format:check` and `git diff --check` were clean.

## ADR-094 — Phase 28 corpus evidence refresh for active-pattern symbols

Status: accepted on 2026-11-28 to correct the committed corpus evidence after ADR-087. This decision changes no source behaviour, capability, diagnostic code, configuration key, metadata snapshot, parser dependency, version, tag or publication. It refreshes a generated validation report and the current baseline assertions that consume it.

Problem: `npm run validate:corpus` failed at `totals.symbols` after ADR-087. The committed report still recorded the Phase 20/21 totals even though the semantic engine now models `$:` labels as internal `activePattern` symbols rather than ordinary `$` identifier references.

Evidence:

- Commit `6bff18e` (`feat(semantic): model dollar active patterns`) added the `activePattern` symbol kind and excluded `$` from global bindings under ADR-087. It did not regenerate `validation/real-corpus.json`.
- A deterministic probe of the pinned 484 `@strudel/reference@1.2.2` examples found 21 `activePattern` symbols across 13 examples and zero `$` value references. This exactly explains the shift from committed `726` symbols/`2044` references/`1277` unresolved to recomputed `747`/`2023`/`1256`.
- Parse totals, the seven accepted parser gaps, `364` mini-notation arguments, `2034` recovery AST nodes, zero structural mini issues, range invariants and incremental facts are unchanged.
- The same drift reproduced from unmodified `HEAD` before ADR-093, so the ADR-093 lexical template seam did not cause it.

Decision:

- Deliberately regenerate `validation/real-corpus.json` with `npm run validate:corpus:write` and accept `747` symbols, `2023` references and `1256` unresolved references as the current corpus baseline.
- Update the current compatibility-policy assertions to those values while retaining the historical Phase 18/20/21 records and documentation as historical evidence. Phase 21 mini totals remain `364` arguments and `2034` AST nodes.
- Leave source analysis, parser, metadata, capabilities, severities, diagnostic codes and frozen protocol contracts unchanged. This is an evidence correction, not a language-semantics or SemVer behaviour change.
- Keep `npm run validate:corpus` as a blocking local and CI gate; future generated-report changes require the same review and deliberate regeneration.

Rationale: ADR-087 intentionally converted a source-level Strudel marker from a misleading identifier reference into an internal symbol. The committed evidence must describe the current engine or the corpus gate will keep failing. Regenerating only the affected totals preserves auditability and avoids hiding the earlier baseline.

Consequences:

- `npm run validate:corpus` passes against the refreshed report. Historical numbers in `ROADMAP_ARCHIVE.md`, earlier ADRs, `docs/PARSER_INTEGRATION.md` historical paragraphs and `CHANGELOG.md` release entries remain unchanged as records of their phases.
- `test/compatibilityPolicy.test.ts` distinguishes the current report from historical documentation; `docs/TESTING_STRATEGY.md`, `validation/README.md` and `docs/PARSER_INTEGRATION.md` record the Phase 28 refresh.
- No new ADR behaviour, diagnostic or protocol contract is introduced. Later semantic changes still require fresh corpus validation and explicit review of any report drift.

Implementation note: focused release-workflow tests passed 34/34 after the documentation contract was added, including the new ADR-094 assertion. The full `npm run check` then passed strict TypeScript, ESLint, Prettier, TypeDoc and 199/199 tests on darwin-arm64 with Node v26.8.2; the expected TypeDoc negative-test error is asserted without printed stack output. `npm run validate:corpus` passed with 484 examples, 477 clean parses, seven parser gaps and zero invariant failures. `npm run benchmark:check` passed all 20 advisory workloads within existing thresholds; parse-analyze-medium was 0.672/0.878/1.406 ms, completion-medium 0.157/0.202/0.221 ms, hover-large 0.002/0.002/0.003 ms, parse-analyze-real-corpus 2.191/3.077/4.350 ms and incremental-edit-real-corpus 2.284/2.485/3.181 ms for p50/p95/p99. `npm run format:check` and `git diff --check` were clean.

## ADR-095 — Phase 28 eval/hush code lens research gate

Status: accepted on 2026-11-28 as a research-only recommendation for the authorized Phase 28 eval/hush task. This decision changes no capability, command, configuration key, runtime path, diagnostic, metadata snapshot, dependency, version, tag or publication. Runtime execution remains a standing non-goal.

Problem: determine whether editor-agnostic eval/hush code lens commands can be implemented or advertised without introducing editor-specific behaviour, runtime playback state or an unsupported command contract.

Evidence:

- LSP 3.17 defines `textDocument/codeLens` as a client-to-server request returning `CodeLens[]`; each lens has only a range and an optional `Command`, with optional `codeLens/resolve` (<https://microsoft.github.io/language-server-protocol/specifications/lsp/3.17/specification/#textDocument_codeLens>). `workspace/executeCommand` is a separate client-to-server request that triggers a named command, advertised through `executeCommandProvider.commands`, and code lenses are an example of where command arguments originate (<https://microsoft.github.io/language-server-protocol/specifications/lsp/3.17/specification/#workspace_executeCommand>). A useful lens therefore needs an explicit, versioned command identity, arguments, result and failure contract; the range alone is insufficient.
- The frozen v1 server capability object has neither `codeLensProvider` nor `executeCommandProvider`. `test/lsp/frozenBaselineContract.test.ts:45-57` retains `codeLensProvider` in the unsupported-provider list, and `test/server.test.ts:353` pins its absence in an `initialize` response. Changing either would reverse the ADR-063/ADR-082 contract rather than add an internal hint.
- Official Strudel documentation teaches whole-document evaluation with `ctrl+enter` and stopping with `ctrl+.` (<https://strudel.cc/workshop/first-sounds/>), defines `hush()` as silencing a pattern (<https://strudel.cc/learn/conditional-modifiers/#hush>), and shows browser button handlers calling `.play()` and `hush()` in an embedded project (<https://strudel.cc/technical-manual/project-start>). The official comparison page states that the Strudel REPL does not support block-based evaluation and recommends labelled statements with `_` muting instead (<https://strudel.cc/learn/strudel-vs-tidal/#evaluation>). No authoritative source-level rule defines what source range a code lens would evaluate or hush.
- Pinned `@strudel/codemirror@1.2.6` source at commit `cbe7aaacfbf8a51f5f5cf39bf79319f273214e24` maps `Ctrl-Enter`/`Alt-Enter` to `onEvaluate` and `Ctrl-.`/`Alt-.` to `onStop` (`packages/codemirror/codemirror.mjs:103-119`), wires those callbacks to `StrudelMirror.evaluate`/`stop` (`:225-226`), and implements them as `this.repl.evaluate(this.code)` and `this.repl.scheduler.stop()` (`:267-273`). These are CodeMirror/DOM callbacks bound to a browser REPL instance, not LSP commands.
- Pinned `@strudel/core@1.2.6` source at commit `d198910a86fcaecd658ef528bfa6d7884e93490b` defines `hush` as clearing `pPatterns` in the evaluation scope (`packages/core/repl.mjs:84-90`) and exposes it through `evalScope` (`:209-219`), while `stop` stops the scheduler (`:113`). `evaluate` transpiles the supplied code, hushes before evaluation and installs the resulting pattern (`:222-292`). The object returned at `:292` includes `evaluate`, `start`, `stop`, `pause`, `setPattern`, `setCode` and `toggle`, but not `hush`, so an external "hush" command would have to execute source or invent a new API.
- ADR-087 records `$:` as a static `activePattern` marker only and explicitly requires a separate ADR for code lenses. The Phase 28 task itself states that runtime execution remains a standing non-goal unless a command contract and explicit ADR are accepted (`docs/ROADMAP.md:46`).

Decision:

- **Fail the command-contract gate. Do not add a code lens provider, command provider, command identifier, `textDocument/codeLens` handler, `codeLens/resolve` handler, `workspace/executeCommand` handler, configuration key or runtime execution path.**
- Keep every lens away from source patterns, `$:` labels and call expressions. The whole-document REPL shortcut is not a per-range semantic rule, and the pinned 1.2.6 source gives no block-evaluation contract. Do not claim that a pattern is playing, stopped, muted or soloed.
- Leave `codeLensProvider` and `executeCommandProvider` absent from the frozen capability matrix. Keep the existing negative capability assertions authoritative and leave the diagnostic codes, severities, configuration schema, quick fixes, metadata snapshot, token kinds and AST kinds unchanged.
- Keep execution, browser/editor synchronization, audio scheduling and production telemetry outside the server core. Editor clients may continue to provide their own shortcuts because client configuration and commands are explicitly outside the server package.
- Keep the Phase 28 checkbox unchecked. This research outcome is not a phase release gate, version bump, tag or publication.
- Reopen the gate only with a new ADR that defines versioned command identifiers, arguments and results; an editor-agnostic command lifecycle including cancellation and errors; client capability negotiation; explicit user authorization semantics for executing code; proof that no runtime state is inferred from static source; and additive MINOR capability-contract updates under ADR-063 with stdio and protocol regression tests.

Rationale: the pinned Strudel source describes browser-local REPL callbacks, not a remote execution protocol. LSP code lenses require a command contract, and neither official Strudel evidence nor the pinned API supplies an editor-agnostic command for evaluating a chosen range or directly invoking `hush`. Inventing one would either require the server to execute arbitrary code or depend on editor-specific clients, both of which violate the standing non-goals. A research-only rejection preserves the useful server surface without advertising an action it cannot safely perform.

Consequences:

- No user-visible provider, command, setting, diagnostic or runtime behaviour changes. Users keep their existing editor-specific eval/stop shortcuts.
- `docs/LSP_FEATURES.md`, `docs/TESTING_STRATEGY.md`, `docs/ROADMAP.md`, `CHANGELOG.md` and the release-workflow documentation contract record this outcome. Frozen baseline tests continue to assert that code lens is unadvertised.
- A future implementation must first accept the command contract above in a new ADR; it must not be introduced by treating `$:` marks, pattern calls or file ranges as implicit executable units.

Implementation note: the focused release-workflow suite passed 35/35 with the new ADR-095 contract. The full `npm run check` then passed strict TypeScript, ESLint, Prettier, TypeDoc and 200/200 tests on darwin-arm64. `git diff --check` was clean. No runtime path, corpus report or generated artifact changed, so `npm run benchmark:check` and `npm run validate:corpus` were not rerun for this research-only gate.

## ADR-096 — Phase 29 capability-negotiated pull diagnostics

Status: accepted on 2026-11-28 for the authorized Phase 29 pull-diagnostics task. This is an additive MINOR candidate under ADR-063 and changes the working tree only. It does not accept Phase 29, bump the version, create a tag or authorize publication. Push diagnostics remain the default and unchanged for clients that do not advertise pull support.

Problem: determine whether `textDocument/diagnostic` and diagnostic tags offer a concrete editor-agnostic benefit without changing diagnostic semantics, duplicating provider state or reversing the published v1 fallback contract.

Evidence:

- LSP 3.17 defines pull diagnostics so the client can choose which documents to diagnose and when; a server advertises `diagnosticProvider`, responds to `textDocument/diagnostic` for the currently synced state, and may return a full report or an unchanged report backed by a result id (<https://microsoft.github.io/language-server-protocol/specifications/lsp/3.17/specification/#textDocument_pullDiagnostics>). The spec explicitly allows a diagnostic request to fail with `ServerCancelled` and `{ retriggerRequest: true }` when the server cannot compute the result now. This gives a concrete protocol-level benefit over inferring user focus from `didOpen`/`didChange` notifications.
- VS Code documents pull and push diagnostics as the two LSP models and maps document diagnostics to `vscode.languages.createDiagnosticCollection` (<https://code.visualstudio.com/api/language-extensions/programmatic-language-features#provide-diagnostics>). Neovim 0.12.4 documents first-class `textDocument/diagnostic`, dynamic registration, previous result ids, refresh and related-document support (<https://github.com/neovim/neovim/blob/v0.12.4/runtime/doc/news.txt>); its advertised client capabilities include `tagSupport.valueSet = [1, 2]` and `dataSupport`, while its LSP constants define `DiagnosticTag.Unnecessary = 1` and `DiagnosticTag.Deprecated = 2` (<https://github.com/neovim/neovim/blob/v0.12.4/runtime/lua/vim/lsp/protocol.lua>). At least two major editors therefore provide a real client-side benefit for negotiated pull diagnostics.
- The shipped server already computes diagnostics once in `provideDiagnostics` using the immutable `AnalyzedDocument` snapshot and maps them through `toLspDiagnostic` (`src/features/diagnostics.ts:86-134`, `src/server.ts:291-299`). It has no diagnostics result cache, result id or published version. Introducing `unchanged` reports would require a new identity and invalidation contract; full reports reuse the existing source of truth without inventing freshness claims.
- The seven diagnostic codes describe syntax errors, unresolved names and four mini-notation structural faults. None is defined as unused code or deprecated code. LSP defines `Unnecessary` and `Deprecated` as rendering metadata for those two cases; attaching either tag to the existing findings would add an unsupported semantic claim. Client tag support is therefore acknowledged but no tag is emitted.
- ADR-082 re-froze the published v1 capability matrix and recorded pull diagnostics as unadvertised. That historical record remains immutable for `1.0.0`. ADR-063 permits additive MINOR capability changes with tests, documentation and an ADR; ADR-077 and ADR-082 establish the precedent for expanding the matrix only with explicit authorization. The Phase 29 task authorizes this additive working-tree change and requires push as the fallback (`docs/ROADMAP.md:66`).

Decision:

- Advertise `diagnosticProvider: { interFileDependencies: false, workspaceDiagnostics: false }` only when `InitializeParams.capabilities.textDocument.diagnostic` is present. No identifier is registered, no dynamic registration is requested, and no workspace pull or refresh request is claimed.
- Register `textDocument/diagnostic` and return only `{ kind: 'full', items }` using the current `provideDiagnostics` result. Do not emit `resultId`, `unchanged` reports, related documents, partial results or diagnostic tags. Diagnostic tags are not emitted because no current finding means unnecessary or obsolete code. Unknown URIs and empty documents produce an empty full report.
- Await pending and then newly superseded analysis for the requested URI before reading the snapshot. Check `CancellationToken.isCancellationRequested` before, during and after that wait; on cancellation return `ServerCancelled` with `{ retriggerRequest: true }` instead of stale or empty diagnostics. Do not pass the request token into shared document analysis.
- Suppress `textDocument/publishDiagnostics` only for a session that advertised pull support. Clients without the capability keep the published v1 push behaviour, including the empty publication on `didClose` and all configuration refresh publications.
- Keep the diagnostic codes, severities, configuration schema, quick fixes, source ranges, mini-notation issue codes, metadata snapshot and tag set unchanged. Leave every Phase 29 checkbox unchecked because this is not a phase release gate.

Rationale: pull diagnostics solve a real client scheduling problem without changing what Strudel source is considered erroneous. Capability negotiation preserves the published fallback, full reports avoid inventing an invalidation protocol, and stable-version awaits keep the request aligned with the server's existing URI/version analysis. Diagnostic tags fail the semantic gate because no current finding means unnecessary or obsolete code.

Consequences:

- Pull-capable clients receive diagnostics only when they ask for them; other clients receive the unchanged push notifications. The two models are never advertised as simultaneous sources for the same session.
- The negative `diagnosticProvider` assertion in `test/lsp/frozenBaselineContract.test.ts` remains authoritative for empty-capability and published-v1 clients. New stdio tests cover capability advertisement, full reports, suppression of push in pull mode, latest-version waiting, unknown URIs, absent tags and cancellation.
- This is an additive MINOR candidate, not a release. A future `unchanged`/result-id cache, workspace diagnostics or diagnostic tags require separate evidence, contracts and ADRs.
- `docs/ARCHITECTURE.md`, `docs/LSP_FEATURES.md`, `docs/TESTING_STRATEGY.md`, `docs/PERFORMANCE.md`, `docs/ROADMAP.md`, `CHANGELOG.md` and the release-workflow documentation contract record the transport change and its evidence.

Implementation note: the focused LSP and release-workflow suites passed 42/42 after the disabled-configuration regression was added. The full `npm run check` then passed strict TypeScript, ESLint, Prettier, TypeDoc and 204/204 tests on darwin-arm64 with Node `v26.8.2`; `git diff --check` was clean. `npm run benchmark:check` stayed green across all 20 advisory workloads: `diagnostics-small` recorded 0.003/0.003/0.003 ms and `diagnostics-incomplete` 0.000/0.000/0.000 ms p50/p95/p99 over 100 samples, while `completion-medium` recorded 0.155/0.176/0.189 ms. `npm run benchmark:e2e` recorded 0.276/0.578/0.710 ms p50/p95/p99 over 100 samples for the unchanged non-pull JSON-RPC fallback path; no baseline, threshold or advisory report was rewritten. `npm run validate:corpus` was not rerun because no semantic analysis or generated corpus report changed. No version bump, tag, publication or Phase 29 acceptance was performed.

## ADR-097 — Phase 29 capability-negotiated semantic-token range and delta requests

Status: accepted on 2026-11-28 for the authorized Phase 29 semantic-token efficiency task. This is an additive MINOR candidate under ADR-063 and changes the working tree only. It does not accept Phase 29, bump the version, create a tag or authorize publication. Full-document tokens remain the fallback for clients that do not advertise range or delta support.

Problem: determine whether semantic-token range and delta requests provide a concrete benefit in real editor workloads without changing token semantics, the frozen legend or the published fallback contract.

Evidence:

- LSP 3.17 documents two visible-range use cases: faster rendering when a document opens and full-document follow-up for flicker-free scrolling and minimaps. A server may return a broader but complete range and should include partially overlapping boundary tokens. The full request returns `SemanticTokens` with an optional `resultId`; the delta request accepts a previous result id and may return either `SemanticTokensDelta` edits or a full `SemanticTokens` result when a delta cannot be expressed (<https://microsoft.github.io/language-server-protocol/specifications/lsp/3.17/language/semanticTokens/>).
- VS Code `1.148.0` with `vscode-languageclient@9.0.1` advertises `requests.range = true` and `requests.full.delta = true` in `SemanticTokensFeature.fillClientCapabilities` (`lib/common/semanticTokens.js:16-68`). Its provider registration guards `provideDocumentRangeSemanticTokens` on the server's `options.range === true` and `provideDocumentSemanticTokensEdits` on `options.full.delta === true`, then registers the corresponding VS Code providers (`:82-176`). It accepts a full `SemanticTokens` response from a delta request, so a protocol-valid fallback needs no client exception.
- Neovim `0.12.6` advertises `semanticTokens.requests.range = true`, `full.delta = true`, `formats = { 'relative' }`, overlapping and multiline token support, and client cancellation support in `runtime/lua/vim/lsp/protocol.lua`. Its `runtime/lua/vim/lsp/semantic_tokens.lua` sends a visible-range request before a full result exists, sends full or delta requests after edits with `previousResultId`, cancels stale requests and applies returned edits. Both editors therefore exercise a real need for the two modes.
- The pinned `vscode-languageserver@11.0.1` already provides `connection.languages.semanticTokens.onRange`/`.onDelta`, `SemanticTokensBuilder` and an equivalent single-edit diff algorithm in `SemanticTokensDiff`. No new dependency is needed.
- `src/features/semanticTokens.ts` already produces transport-independent tokens only from resolved semantic facts and the pinned mini-notation lexer. Range selection can filter those exact ranges; delta computation can encode the same unchanged provider output. No new token type, modifier, diagnostic or semantic claim is required.
- ADR-025, ADR-063 and ADR-082 froze the published v1 capability matrix with `range: false`, `full: true` and no delta support. Those historical records remain authoritative for `1.0.0`; ADR-063 permits an additive working-tree capability change when backed by tests, documentation and an ADR.

Decision:

- Advertise `semanticTokensProvider.range` only when the client's `textDocument.semanticTokens.requests.range` is present and truthy. Advertise `full: { delta: true }` only when `requests.full.delta === true`; otherwise keep the exact published fallback `range: false, full: true`.
- Register `textDocument/semanticTokens/range` and `textDocument/semanticTokens/full/delta` while keeping `textDocument/semanticTokens/full` registered. All three handlers wait for stable document analysis, honour cancellation through the existing request guard and return an empty full result for an unknown document.
- Encode requested ranges by emitting only provider tokens whose source range intersects the requested LSP range. Range responses carry no `resultId` and never become delta bases. Full responses carry a `resultId` only for sessions that negotiated delta support, so the non-delta full payload remains exactly `{ data }` as in the published fallback.
- Keep a bounded, document-scoped result-id cache with at most sixteen entries per URI, cleared on `didClose`. Delta requests compute one protocol edit from the cached previous encoded data; a stale, foreign or unknown result id returns a fresh full response instead of claiming an invalid edit. A future cached version field is not exposed as a freshness contract.
- Leave the legend, token modifiers, semantic classifier, mini-notation issue codes, metadata snapshot, diagnostics, configuration schema, dependencies and published capability contract unchanged. Leave every Phase 29 checkbox unchecked because this is not a phase release gate.

Rationale: both real clients request range support and one or both of them use deltas after edits. Serving those requests avoids re-encoding and retransmitting the whole document in the common visible-range and incremental-edit cases while still using the same conservative token provider. Negotiation and the unchanged full response payload keep the published v1 behaviour intact for clients that never ask for the new modes. A bounded cache with full fallback handles stale or foreign result ids without inventing a new invalidation protocol.

Consequences:

- Range-capable clients can request visible ranges; delta-capable clients can chain full and delta responses. Clients without those capabilities keep the unchanged full-document tokens and capabilities.
- Result-id storage is transport state only. It is never interpreted as document version, semantic freshness or a cross-document identity, and it is discarded when the document closes.
- The frozen-baseline contract continues to pin `range: false` and `full: true` for empty-capability clients. New raw stdio tests cover negotiation, exact token ranges, delta reconstruction, stale result ids, unknown documents and the unchanged fallback payload.
- This is an additive MINOR candidate, not a release. A future range result id, cached range base, persistent token cache or legend change requires separate evidence and an ADR.
- `docs/ARCHITECTURE.md`, `docs/LSP_FEATURES.md`, `docs/TESTING_STRATEGY.md`, `docs/PERFORMANCE.md`, `docs/ROADMAP.md`, `CHANGELOG.md`, `Makefile`, `package.json` and the release-workflow documentation contract record the transport change and its advisory benchmark.

Implementation note: focused LSP, package-script and frozen-baseline suites passed 27/27 after the unchanged-fallback assertion was added. The full `npm run check` then passed strict TypeScript, ESLint, Prettier, TypeDoc and 212/212 tests on darwin-arm64 with Node `v26.8.2`; `git diff --check` was clean. The new advisory `npm run benchmark:semantic-tokens` workload uses the repository's five-batch, 100-sample methodology and recorded 0.264/0.318/0.608 ms for full, 0.274/0.467/0.527 ms for range and 0.264/0.369/0.592 ms for delta p50/p95/p99. `npm run benchmark:check` stayed green across all 20 advisory workloads, with provider-level `semantic-tokens-large` at 0.020/0.024/0.029 ms p50/p95/p99 over 100 samples; `npm run benchmark:e2e` reported 0.279/0.623/0.727 ms p50/p95/p99 over 100 samples for the separate installed-binary JSON-RPC workload. Neither command changed a baseline, threshold or committed report, and the semantic-token benchmark stores no report. `npm run validate:corpus` was not rerun because no semantic provider or generated corpus report changed. No version bump, tag, publication or Phase 29 acceptance was performed.

## ADR-098 — Phase 29 deferred-provider review (research only)

Status: accepted on 2026-11-28 for the authorized Phase 29 deferred-provider review. This is a research-and-documentation decision only. It adds no provider, capability, trigger character, command, setting, dependency, protocol handler or version change, does not accept Phase 29 and does not authorize a release.

Problem: decide whether declaration, type-definition, implementation, document links, colour providers, linked editing, inline values, monikers, on-type formatting, expression reflow or new completion triggers should be implemented under the roadmap's concrete usefulness and safety gate.

Evidence:

- Official Strudel coding-syntax documentation describes functions, chained calls, comments, strings and user-defined `register` chains, and states that this covers most JavaScript syntax needed for Strudel (<https://strudel.cc/learn/code/>). It defines no separate declaration/definition site, no navigable type declarations and no interface/implementation relationship. `docs/LANGUAGE_SPECIFICATION.md` and `docs/SEMANTIC_ENGINE.md` model local bindings, parameters, imports, calls and coarse inferred types; catalog builtins have no source declaration. The existing `definitionProvider` already resolves the declaration ranges that exist. Generic editor or JavaScript capability support cannot supply the missing Strudel semantics for declaration, type-definition or implementation requests.
- Official samples documentation shows concrete URL-bearing strings in `samples({...}, 'https://...')`, `samples('https://.../strudel.json')`, `samples('github:<user>/<repo>')`, `samples('shabda:...')` and `samples('http://localhost:5432/')` (<https://strudel.cc/learn/samples/>). These are ordinary runtime string arguments with several schemes, pattern-dependent maps and lazy loading, not a dedicated link syntax. The pinned `@strudel/transpiler@1.2.6` parses snippets with acorn in script mode and `@strudel/core@1.2.6` evaluates them through `Function`, so static `import` declarations are not authoritative REPL runtime syntax; the previously published bounded `.strudel` import conventions remain frozen but do not justify a general link provider. VS Code and other LSP clients do send `textDocument/documentLink`, but a safe Strudel provider would first need literal-only extraction, an explicit scheme allowlist, exact ranges, no network or filesystem side effects and tests covering dynamic, templated and incomplete strings.
- Official visual-feedback documentation shows that colours are pattern-valued and can contain multiple values, such as `.color("cyan magenta")`; visual options accept hex or CSS colour names (<https://strudel.cc/learn/visual-feedback/>). Pinned generated metadata records `color` as a member taking a string described as "Hexadecimal or CSS color name" from `controls.mjs:2548` (`src/languageDatabase/generated.ts:5204-5222`). LSP `textDocument/documentColor` expects a single representable RGB value per static range and safe presentation edits. Splitting patterned strings or rewriting them would change musical meaning, and option-object keys are not static colour literals.
- Mini notation uses paired delimiters for nesting, alternation and polymeter (<https://strudel.cc/learn/mini-notation/>), but linked editing requires semantically paired ranges such as the same renamed symbol at both ends. No authoritative Strudel rule maps those delimiters to coupled edits, and incomplete delimiters are normal during live coding.
- Inline values are debugger-adjacent in LSP 3.17 and mainstream clients use them primarily during debugging. Strudel's temporal pattern state is not a stable per-source-line value, and this server does not execute patterns. No deterministic local value model or ordinary live-coding client demand is evidenced.
- On-type formatting and expression reflow have no authoritative Strudel style contract. The existing formatter deliberately changes only leading indentation of syntax-verified statements and never edits strings, templates, comments or documents with syntax errors (`src/features/formatting.ts:114-210`). Automatic edits during typing would interleave with live performance and confuse undo, while compact one-line patterns are intentional in many examples.
- Completion already covers globals, locals, pattern methods, exact operator tokens, sample/note/scale contexts and relative import strings from request-time context (`src/features/completion.ts:36-264`). Adding trigger characters can increase popup noise and request volume in strings, comments and mini notation. No evidence shows a Strudel-specific trigger that request-time context cannot serve.
- Monikers target cross-index symbol identity. Strudel has only bounded explicit relative `.strudel` import edges and exported declarations (`src/lsp/workspaceNavigation.ts`). No stable Strudel moniker scheme, authoritative uniqueness rule or ordinary live-coding client demand is evidenced.

Decision:

- Keep every reviewed candidate unimplemented and unadvertised: declaration, type definition, implementation, document links, colour providers, linked editing range, inline values, monikers, on-type formatting, expression reflow and new completion triggers.
- Leave the `initialize` matrix, completion trigger characters, negative capability assertions, provider handlers, configuration schema, diagnostics, generated metadata, dependency pins and published v1 evidence unchanged. Code lens remains rejected by ADR-095.
- Do not treat client protocol support, generic JavaScript semantics or the bounded published `.strudel` import convention as sufficient evidence for a new provider.
- Keep the Phase 29 checkbox unchecked. Reopen each candidate only through a separate ADR that states its exact language semantics, concrete client workflow, safety guards, tests and p50/p95/p99 evidence if protocol traffic changes.
- ADR-025, ADR-063, ADR-073, ADR-077, ADR-082 and ADR-095 remain authoritative for their historical scope; this ADR adds a review record, not a new capability.

Rationale: the gate is language evidence plus editor usefulness plus live-coding safety, not provider count. Most candidates lack a distinct Strudel semantic target; document links and colours have plausible string evidence but no safe extraction or representation contract; editing-time candidates risk changing code while a performer is typing. Keeping the frozen negative assertions also prevents a client from inferring guarantees the server cannot meet.

Consequences:

- No editor gains a new provider from this decision. Existing definition, references, import-path completion, formatting, completion and inlay-hint behaviour remains exactly as published.
- No new JSON-RPC request, protocol payload, result cache or benchmark workload is introduced. Existing p50/p95/p99 evidence remains applicable; no editor-latency claim is made.
- `docs/ARCHITECTURE.md`, `docs/LANGUAGE_SPECIFICATION.md`, `docs/LSP_FEATURES.md`, `docs/TESTING_STRATEGY.md`, `docs/PERFORMANCE.md`, `docs/ROADMAP.md`, `CHANGELOG.md` and the release-workflow documentation contract record the review and its per-candidate reopening gates.
- This is not a phase release, version bump, tag, publication or removal of any published v1 feature.

Implementation note: focused build and release-workflow tests passed after the documentation contract was added, and Prettier was applied to the three files it flagged. Final `npm run check` passed strict TypeScript, ESLint, Prettier, TypeDoc and 213/213 tests on darwin-arm64 with Node `v26.8.2`; `git diff --check` was clean. No benchmark was rerun because this review adds no protocol traffic, provider, cache or workload. No version bump, tag, publication or Phase 29 acceptance was performed.

## ADR-099 — Phase 28 authorization

Status: accepted on 2026-11-28. The user explicitly authorized Phase 28 with the message “Authorize phase 28” after being told that phase-specific authorization is the first roadmap gate. This is phase-specific authorization for Phase 28 implementation, validation and release-preparation work only. It does not accept the phase, mark any roadmap checkbox complete, bump the version, create a tag, publish, mutate the registry, create a GitHub release or name a release operator. It does not authorize Phases 29–31.

Problem: `docs/ROADMAP.md` states that a proposed phase needs phase-specific authorization before implementation or release work begins, and that nothing below the active phase sequence is authorized without it. Phase 28 already has evidence-backed outcomes in ADR-087 through ADR-095 and committed working-tree behaviour, but there is no record that the phase itself was authorized. Work on the phase and any later release gate must not be inferred from the roadmap alone.

Evidence:

- The authorization was given directly by the user after a status report identified phase-specific authorization as the first remaining gate and listed the Phase 28 outcomes and the unauthorised Phases 29–31. No version number, Git tag, operator identity, credential, token, password, OTP, recovery code or registry action was named or supplied.
- At the time of authorization the working tree was clean at HEAD `d2fd2fdc633737c55db5638f72104672136ce25c`; the published baseline remains `strudel-lsp-server@1.0.0` from tag `v1.0.0` at commit `447736d3d1664e34d17e9fe6b5394e64f4327518`, recorded by ADR-084 and ADR-085.
- Phase 28 scope, dependencies and exit criteria are recorded in `docs/ROADMAP.md`. ADR-087 through ADR-095 record the pinned evidence and current outcomes for the six phase tasks. ADR-063 defines the SemVer impact of additive changes; ADR-082 froze the published v1 capability matrix.

Decision:

- Accept the user's message as satisfying the roadmap's phase-specific authorization gate for Phase 28 only.
- Authorize Phase 28 implementation, validation and release-preparation work bounded by the phase tasks, exit criteria and the existing ADR outcomes for `$:` active-pattern markers, the unknown-sample catalog gate, scale-type completion, malformed mini-notation diagnostics, substitution-free backtick attachment and the eval/hush code lens research gate. A rejected gate is not reopened by this authorization; changing one requires a new ADR with fresh evidence.
- Keep every roadmap evidence gate in force: authoritative Strudel documentation or source evidence, exact source ranges, live-edit suppression, cancellation and recovery fixtures, negative capability tests, additive MINOR classification under ADR-063 where applicable, and unchanged frozen capability, configuration and diagnostic-code contracts unless a separate ADR accepts a change. No capability may claim runtime execution, editor-specific behaviour or telemetry.
- Leave every Phase 28 checkbox unchecked until a distinct phase release gate accepts the work under ADR-063. The `v1.1.0` release intent in the roadmap remains provisional; research-only outcomes produce no release.
- Require a separate explicit authorization naming the exact npm version, Git tag and operator for any version bump, changelog release section, tag, controlled workflow publish, provenance and smoke evidence, GitHub release or other registry mutation, as in ADR-084 and ADR-085. This decision names none and performs none.
- Keep Phases 29 and 30 unauthorised; ADR-096, ADR-097 and ADR-098 remain current records for work under their own phase gate.

Rationale: the phase gate exists to prevent roadmap suggestions from being treated as approved work. A direct phase authorization removes that blocker without pre-claiming evidence that has not been gathered or an immutable release that requires its own named identity and operator. Recording the boundary also prevents the already-recorded research rejections from being silently converted into new capabilities.

Consequences:

- Phase 28 implementation and release-preparation work may proceed within the recorded scope. No existing source behaviour, capability, diagnostic code, setting, metadata snapshot or published release is changed by this decision.
- `docs/ROADMAP.md` labels Phase 28 as authorized and states that Phases 29–31 remain unauthorized. `test/releaseWorkflow.test.ts` pins the authorization record; ADR-100 supersedes the earlier checkbox-state assertion when it accepts the phase.
- A later Phase 28 acceptance or release decision must record SemVer classification under ADR-063, the exact validation gate and, for a publication, a separate authorization with exact version, tag and operator. Historical release evidence remains immutable.

Implementation note: final validation ran `npm run check` with strict TypeScript, ESLint, Prettier, TypeDoc and 214/214 tests passing on darwin-arm64 with Node `v26.8.2`; `git diff --check` was clean. No benchmark or corpus rerun was needed because this authorization changes documentation and its contract test only. No source behaviour, version, tag, publication or registry mutation was performed.

## ADR-100 — Phase 28 acceptance

Status: accepted on 2026-11-28. After ADR-099 authorized Phase 28, the user asked for the next roadmap task. Inspection of `docs/ROADMAP.md` shows that every Phase 28 task has an evidence-backed outcome but all checkboxes remain unchecked until a Phase 28 release gate accepts the work under ADR-063. This decision performs that acceptance. It does not bump the version, create a tag, publish, mutate the registry, create a GitHub release or authorize Phases 29–31.

Problem: Phase 28 produced implementation, additive behaviour and research-only decisions, but the roadmap still records it as merely authorized. A separate gate must classify the accumulated work under ADR-063, close the phase checkboxes and state what remains out of scope without treating phase acceptance as publication approval.

Evidence:

- ADR-087 implements static `$:` active-pattern markers in the existing document-symbol and hover surfaces, with pinned FAQ, cheat-sheet and transpiler evidence and no runtime state claim. ADR-094 refreshes the committed corpus report so this symbol model passes the blocking gate.
- ADR-088 fails the unknown-sample catalog gate and adds no diagnostic code. ADR-091 fails the additional malformed mini-notation gate and keeps the four structural issue codes and their established meaning. ADR-095 fails the eval/hush code lens command-contract gate and leaves code lens and command providers unadvertised. These rejections remain closed; acceptance does not reopen them.
- ADR-090 adds scale-type completion and hover candidates from the pinned Strudel 1.2.6 `scale` record without filtering documented note tokens or changing triggers, capabilities, configuration or metadata. ADR-092 records the substitution-free backtick recommendation and ADR-093 implements it with exact absolute ranges, leaving `${...}` substitutions, tagged templates and single-quoted strings outside mini analysis.
- ADR-063 defines a MINOR as a backward-compatible contract extension such as a new capability, optional setting or diagnostic code. The Phase 28 behaviour is additive within existing surfaces: no capability is advertised, no trigger character, diagnostic code, severity, configuration key, metadata snapshot, parser pin or frozen provider is changed.
- ADR-099 authorized implementation, validation and release-preparation work but explicitly withheld phase acceptance, version, tag and publication authority. The roadmap states that the provisional `v1.1.0` intent produces no release for research-only outcomes.
- Before this decision, `npm run check` passed strict TypeScript, ESLint, Prettier, TypeDoc and 214/214 tests on darwin-arm64 with Node `v26.8.2`. Phase 28 implementation notes record passing parser, semantic, feature, live-coding, stdio, frozen-baseline, corpus and advisory benchmark gates, including the refreshed 484-example corpus report and 20 workloads within their existing p50/p95/p99 thresholds.

Decision:

- Accept Phase 28 as complete under ADR-063. Classify the accumulated behaviour as an additive MINOR scope suitable for a future `v1.1.0` candidate; this decision does not create that release.
- Mark all six Phase 28 tasks and all five Phase 28 exit criteria complete in `docs/ROADMAP.md`. Leave every Phase 29–31 task and exit criterion unchecked.
- Keep the rejected gates from ADR-088, ADR-091 and ADR-095 closed. Code lens, execute-command, runtime execution, unknown-sample diagnostics and new malformed mini diagnostics are not accepted capabilities.
- Keep the frozen capability matrix, seven diagnostic codes, four mini issue codes, five severities, configuration schema, completion triggers, metadata snapshot, parser and runtime pins unchanged. Phase 28 additions enrich existing document-symbol, hover, completion and semantic-analysis surfaces only.
- Keep research-only outcomes accepted as decisions rather than advertised features. No telemetry, editor-specific behaviour or runtime playback state is inferred from static source.
- Do not authorize a version bump, changelog release section, Git tag, controlled publish, provenance or smoke evidence, GitHub release or other registry mutation. Any release still requires a separate explicit authorization naming the exact npm version, Git tag and operator under ADR-084 and ADR-085.
- `docs/ROADMAP.md` labels Phase 28 accepted and records the MINOR classification; `docs/LSP_FEATURES.md` records that acceptance without a release; `test/releaseWorkflow.test.ts` pins the accepted state and continues to reject completed Phase 29–31 checkboxes.

Rationale: the phase gate exists to separate evidence-backed implementation from publication. Every Phase 28 outcome has a recorded decision and validation gate, and the net contract change is additive under ADR-063. Accepting the phase now makes the roadmap truthful without inventing a release identity or overturning conservative research rejections.

Consequences:

- Phase 28 is complete in the active roadmap. The `v1.1.0` release intent remains provisional and no published artifact changes.
- Frozen-baseline, negative-capability, diagnostic-code and configuration contract tests remain authoritative. Phase 29 pull diagnostics, semantic-token range/delta and deferred-provider research remain additive candidates under their own unaccepted gate.
- A future release decision must still record SemVer classification, exact version, tag, operator and validation evidence. Historical release evidence and earlier phase records remain immutable.
- No source behaviour, parser, metadata, dependency, package version, tag, registry state or published release is changed by this decision.

Implementation note: final validation ran `npm run check` with strict TypeScript, ESLint, Prettier, TypeDoc and 215/215 tests passing on darwin-arm64 with Node `v26.8.2`; `npm run validate:corpus` passed with 484 examples, 477 clean parses, seven parser gaps and zero invariant failures; `npm run benchmark:check` kept all 20 advisory workloads within their stored p50/p95/p99 thresholds, with `parse-analyze-medium` at 0.692/0.737/1.368 ms, `completion-medium` at 0.163/0.185/0.198 ms, `hover-large` at 0.002/0.002/0.005 ms, `parse-analyze-real-corpus` at 2.211/2.317/4.336 ms and `incremental-edit-real-corpus` at 2.276/2.377/2.646 ms over 100 samples each. `git diff --check` was clean. No source behaviour, version, tag, publication or registry mutation was performed.

## ADR-101 — Phase 29 authorization

Status: accepted on 2026-11-28. The user explicitly authorized Phase 29 with the message “I authorize Phase 29” after Phase 28 was accepted. This is phase-specific authorization for Phase 29 implementation, validation and release-preparation work only. It does not accept the phase, mark any roadmap checkbox complete, bump the version, create a tag, publish, mutate the registry, create a GitHub release or name a release operator. It does not authorize Phases 30–31.

Problem: `docs/ROADMAP.md` requires phase-specific authorization before implementation or release work begins. Phase 29 already has evidence-backed work in ADR-096 and ADR-097 and a research-only rejection in ADR-098, but there is no record authorizing the phase itself. Work on the remaining Phase 29 tasks and any later release gate must not be inferred from the roadmap alone.

Evidence:

- The authorization was given directly by the user after a status report identified phase authorization as the roadmap gate and Phase 28 had been accepted under ADR-100. No version number, Git tag, operator identity, credential, token, password, OTP, recovery code or registry action was named or supplied.
- At the time of authorization the working tree was clean at HEAD `4b9aacf135af9c91d2583695aecd7a6869249e85`; the published baseline remains `strudel-lsp-server@1.0.0` from tag `v1.0.0` at commit `447736d3d1664e34d17e9fe6b5394e64f4327518`, recorded by ADR-084 and ADR-085.
- Phase 29 scope, dependencies, nine tasks and five exit criteria are recorded in `docs/ROADMAP.md`. ADR-096 records capability-negotiated pull diagnostics with unchanged push fallback and rejected diagnostic tags. ADR-097 records capability-negotiated semantic-token range and delta requests with a bounded cache and full-document fallback. ADR-098 records that all reviewed deferred providers and new triggers fail the usefulness-and-safety gate.
- ADR-063 defines MINOR as a backward-compatible contract extension and PATCH as a backward-compatible correction; ADR-082 froze the published v1 capability and configuration matrix. Release authority remains separate under ADR-084 and ADR-085.

Decision:

- Accept the user's message as satisfying the roadmap's phase-specific authorization gate for Phase 29 only.
- Authorize Phase 29 implementation, validation and release-preparation work bounded by the phase tasks, exit criteria and existing ADR outcomes: pull diagnostics and semantic-token range/delta as additive MINOR candidates, the deferred-provider rejections in ADR-098, signature-help `range` propagation, dynamic workspace folders, parser-dominant edit profiling, dedicated benchmarks, editor-client smoke refresh and current-state documentation reconciliation.
- Keep the ADR-098 rejections closed. Declaration, type definition, implementation, document links, colour, linked editing, inline values, monikers, on-type formatting, expression reflow and new completion triggers require a new ADR with exact language semantics, client workflow, safety guards, tests and p50/p95/p99 evidence before reopening.
- Keep every roadmap evidence gate in force: additive MINOR or PATCH classification under ADR-063, negative capability updates only when a provider is actually advertised, workspace-root initial/no-root/add/remove coverage with unreadable-path and cancellation tests, signature-help range protocol tests against the advertised matrix, no reversal of a standing non-goal without an ADR, and p50/p95/p99 evidence in `docs/PERFORMANCE.md` with no unmeasured editor-latency claim.
- Keep the frozen capability, configuration and diagnostic-code contracts authoritative unless a separate ADR accepts a change. No capability may claim runtime execution, editor-specific behaviour or telemetry.
- Leave every Phase 29 checkbox unchecked until a distinct phase release gate accepts the work under ADR-063. The provisional MINOR/PATCH release intent in the roadmap remains provisional and creates no release.
- Require a separate explicit authorization naming the exact npm version, Git tag and operator for any version bump, changelog release section, tag, controlled workflow publish, provenance and smoke evidence, GitHub release or other registry mutation, as in ADR-084 and ADR-085. This decision names none and performs none.
- Keep Phases 30 and 31 unauthorized; their roadmap entries remain proposals.

Rationale: the phase gate exists to prevent roadmap suggestions from being treated as approved work. A direct phase authorization removes that blocker for Phase 29 without pre-claiming evidence that has not been gathered or an immutable release that requires its own named identity and operator. Recording the boundary also prevents the research rejection in ADR-098 from being silently converted into a new capability.

Consequences:

- Phase 29 implementation and release-preparation work may proceed within the recorded scope. No existing source behaviour, capability, diagnostic code, setting, metadata snapshot or published release is changed by this decision.
- `docs/ROADMAP.md` labels Phase 29 as authorized while Phases 30–31 remain unauthorized. `test/releaseWorkflow.test.ts` pins the authorization record and the absence of completed Phase 29 checkboxes.
- A later Phase 29 acceptance or release decision must record SemVer classification under ADR-063, the exact validation gate and, for a publication, a separate authorization with exact version, tag and operator. Historical release evidence remains immutable.

Implementation note: final validation ran `npm run check` with strict TypeScript, ESLint, Prettier, TypeDoc and 216/216 tests passing on darwin-arm64 with Node `v26.8.2`; `git diff --check` was clean. Corpus and benchmark suites were not rerun because this decision changes authorization records and contract tests only, not source behaviour. No version, tag, publication or registry mutation was performed.

## ADR-102 — Phase 29 signature-help range propagation

Status: accepted on 2026-11-28 for the authorized Phase 29 signature-help task. This is an additive protocol-response candidate under ADR-063 and changes the working tree only. It does not accept Phase 29, bump the version, create a tag or authorize publication. The advertised capability matrix remains the re-frozen v1 matrix.

Problem: `provideSignatureHelp` already resolves the innermost call and returns an exact `SignatureHelpResult.range`, but the stdio handler discards it. Nested calls therefore cannot report which callable expression produced the response. The provider change is small, but the response shape is part of the LSP boundary and needs a pinned regression test and an explicit SemVer classification.

Evidence:

- `src/features/signatureHelp.ts` collects call expressions containing the request offset, selects the innermost call whose arguments contain it, and returns `range: call.range` for both catalog and user signatures. The transport mapping in `src/server.ts` omitted that field.
- LSP 3.17 and 3.18 define `SignatureHelp` with `signatures`, `activeSignature` and `activeParameter`, but no standard callable-range property (<https://microsoft.github.io/language-server-protocol/specifications/lsp/3.17/specification/>). An additional JSON object field is ignored by unaware clients; adding `range` does not change capabilities, triggers, settings or diagnostic codes.
- The pinned Tree-sitter adapter models chaining as one `callExpression` spanning `s("bd").fast(2)`. The propagated range is the provider's exact node range, not a re-derived or inferred substring.
- ADR-063 classifies a backward-compatible contract extension as MINOR. ADR-082 re-froze the v1 capability matrix; this change adds an optional response property to an already advertised provider.
- The Phase 29 roadmap task explicitly requires propagation through stdio and a nested-call protocol regression test; ADR-101 authorizes Phase 29 work.

Decision:

- Return `range` from `connection.onSignatureHelp` using `toLspRange(result.range)` for every non-null provider result.
- Keep the local `SignatureHelpWithRange` type isolated to the transport layer because the installed protocol types do not declare a standard field. Provider and semantic types are unchanged.
- Do not add a capability, trigger character, client capability negotiation, setting, diagnostic code, runtime execution or editor-specific behaviour.
- Pin the response with a stdio test covering an outer call, an inner global call and an inner chained method call, asserting exact UTF-16 ranges and unchanged `activeSignature`/`activeParameter`; assert that `signatureHelpProvider` remains `{ triggerCharacters: ['(', ','] }`.
- Classify this as an additive MINOR candidate under ADR-063, not a release. Every Phase 29 checkbox remains unchecked until the distinct phase release gate.

Rationale: the provider already computes the correct source-local callable range with no semantic guessing. Exposing it preserves that information across the stdio boundary while unaware clients continue to consume the unchanged standard fields. Classification and contract tests prevent the additive response field from being mistaken for a new capability or a release authorization.

Consequences:

- Clients that understand the extension can use the exact innermost call range; clients that do not are unaffected. No capability, trigger, configuration key, diagnostic code or metadata snapshot changes.
- `docs/ROADMAP.md`, `docs/LSP_FEATURES.md`, `docs/ARCHITECTURE.md`, `docs/TESTING_STRATEGY.md`, `docs/PERFORMANCE.md`, `CHANGELOG.md` and `test/releaseWorkflow.test.ts` record the working-tree change and its release boundary.
- A future standard LSP callable-range field or client negotiation would require a new ADR; this decision does not claim standardisation.
- No version, tag, changelog release section, publication or registry mutation is performed.

Implementation note: the new `test/lsp/signatureHelpProtocol.test.ts` regression failed before the source change because `range` was absent from the stdio result, then passed 1/1 after the change, including outer, inner global and inner chained method calls. Final validation ran `npm run check` with strict TypeScript, ESLint, Prettier, TypeDoc and 218/218 tests passing on darwin-arm64 with Node `v26.8.2`; `npm run benchmark:check` kept all 20 advisory workloads within stored p50/p95/p99 thresholds, with `parse-analyze-medium` at 0.712/0.841/1.499 ms and `completion-medium` at 0.157/0.164/0.184 ms over 100 samples; `git diff --check` was clean. `npm run validate:corpus` was not rerun because no parser, semantic, metadata or corpus behaviour changed. No version, tag, publication or registry mutation was performed.

## ADR-103 — Phase 29 dynamic workspace-folder updates

Status: accepted on 2026-11-29 for the authorized Phase 29 dynamic workspace-root task. This is a backward-compatible correctness candidate under ADR-063 and changes the working tree only. It does not accept Phase 29, bump the version, create a tag or authorize publication. The advertised v1 capability matrix remains frozen.

Problem: workspace roots were captured during `initialize` and never updated. A client that added or removed folders with `workspace/didChangeWorkspaceFolders` consequently kept scanning stale roots for workspace symbols, relative import-path completion and cross-file navigation until restart. The existing fallback also re-queried `workspace/workspaceFolders` whenever the root set was empty, so a remove-all event could resurrect stale roots.

Evidence:

- LSP 3.17 defines `workspace/didChangeWorkspaceFolders` with `added` and `removed` workspace folders. The installed `vscode-languageserver` `WorkspaceFoldersFeature` installs the notification handler when the client advertises `workspace.workspaceFolders` and can obtain change notifications through dynamic registration without changing the statically advertised capability matrix (<https://microsoft.github.io/language-server-protocol/specifications/lsp/3.17/specification/>).
- `src/server.ts` previously set `workspaceRootUris` once in `rememberWorkspaceRoots`. `workspaceRoots()` returned that array whenever non-empty and otherwise sent `workspace/workspaceFolders`, so neither add nor remove events could update an initialized root set.
- `workspaceContextsFor`, `workspaceFileUrisFor`, `provideWorkspaceSymbols`, relative import-path completion and `provideWorkspaceDefinition`/`provideWorkspaceReferences` all consume the same root list through bounded on-demand scans. Updating one root set keeps those consumers consistent without a persistent index or file watcher.
- ADR-082 froze the published `v1.0.0` capability matrix. This change uses dynamic registration only when the client advertises workspace-folder support; it adds no static capability, provider, trigger, setting or diagnostic code.
- A `workspace/workspaceFolders` reply can arrive after a folder-change notification. Without a generation check, that stale reply can overwrite the newly added root set, so the transport needs an explicit supersession rule.
- The Phase 29 roadmap task and ADR-101 require initial-root, no-root, add and remove coverage while preserving unreadable-path and cancellation behaviour. The existing guarded `readWorkspaceFiles` scan already ignores unreadable entries and honours cancellation tokens.

Decision:

- Track initialized roots plus a `workspaceRootsKnown` flag and generation counter. Query `workspace/workspaceFolders` at most once for clients that advertise workspace-folder support but supply no initial roots; after that query or any folder change, use the maintained set and never re-query stale roots. A reply from an older generation is ignored so it cannot overwrite a concurrent add or remove.
- Register `connection.workspace.onDidChangeWorkspaceFolders` only when the client advertised `workspace.workspaceFolders`. Apply `removed` URIs before `added` URIs so a replacement folder is not accidentally deleted; accept only exact `file:` URIs, deduplicate them and mark the root state known.
- Keep all consumers on the existing bounded `readWorkspaceFiles` path. Do not add a watcher, persistent index, cross-file module graph, arbitrary filesystem access or new capability.
- Pin initial-root, no-root, add, remove, unreadable-root, unsupported-client and stale-in-flight-query cases with real stdio tests covering workspace symbols, relative import-path completion and cross-file definition. Preserve the existing cancellation test.
- Classify this as a backward-compatible PATCH candidate under ADR-063 because it corrects existing workspace-root behaviour without adding a provider or changing the frozen capability matrix. Every Phase 29 checkbox remains unchecked until the distinct phase release gate.

Rationale: workspace-folder changes are normal LSP client events, and the existing architecture already has a single bounded scan boundary. Maintaining the root set at that boundary fixes all three consumers coherently without caching file contents or inventing broader workspace semantics. Dynamic registration avoids changing the frozen static capability object.

Consequences:

- Added roots become visible to workspace symbols, import-path completion and cross-file navigation without restart; removed roots stop contributing to those requests. Unreadable roots remain silent and cancellation remains authoritative.
- Clients without `workspace.workspaceFolders` support are unchanged: no registration request is sent and folder-change notifications are ignored.
- No capability, trigger, configuration key, diagnostic code, metadata snapshot, parser or generated artifact changes.
- `docs/ROADMAP.md`, `docs/LSP_FEATURES.md`, `docs/ARCHITECTURE.md`, `docs/TESTING_STRATEGY.md`, `docs/PERFORMANCE.md`, `CHANGELOG.md` and `test/releaseWorkflow.test.ts` record the working-tree change and its release boundary.
- No version, tag, changelog release section, publication or registry mutation is performed.

Implementation note: the new `test/lsp/workspaceFoldersProtocol.test.ts` cases timed out waiting for the absent dynamic registration before the source change, then passed 4/4 after it, covering initial-root, no-root, add, remove, unreadable-root, unsupported-client and stale-query behaviour for symbols, import completion and cross-file definition. Final validation ran `npm run check` with strict TypeScript, ESLint, Prettier, TypeDoc and 223/223 tests passing on darwin-arm64 with Node `v26.8.2`; `npm run benchmark:check` kept all 20 advisory workloads within stored p50/p95/p99 thresholds, with `parse-analyze-medium` at 0.629/0.883/1.300 ms, `completion-medium` at 0.150/0.173/0.195 ms and `workspace-symbols-scan` at 0.635/0.715/0.822 ms over 100 samples; `git diff --check` was clean. `npm run validate:corpus` was not rerun because no parser, semantic, metadata or corpus behaviour changed. No version, tag, publication or registry mutation was performed.

## ADR-104 — Phase 29 incremental-edit profiling and syntax position indexing

Status: accepted on 2026-11-29 for the authorized Phase 29 parser-dominant edit investigation. This is an internal performance correctness candidate under ADR-063 and changes the working tree only. It does not accept Phase 29, bump the version, create a tag, authorize publication or alter the frozen capability matrix.

Problem: `document.syntax` dominated incremental edits, and earlier diagnosis attributed that cost to Tree-sitter's incremental reparse. The roadmap requires profiling before any optimization and forbids vendoring, patching or replacing the grammar. A safe gain must preserve parser-independent syntax positions, UTF-16 ranges, cancellation behaviour and the advisory benchmark policy.

Evidence:

- `node scripts/benchmark.mjs --timing` on darwin-arm64 with Node `v26.8.2` recorded 1,469.3 ms of `document.syntax` against 1,635.6 ms of `document.analyze` across all 5,460 document-analysis events, while `semantic.analyze` recorded 274.9 ms across 8,505 events. This confirmed the syntax stage, not semantic reuse, as the dominant cost.
- A V8 CPU profile of 80 measured `incremental-edit-large` cycles after five warmups attributed 518.2 ms of 967.1 ms sampled time (53.6%) to `offsetToPosition`, but only 16.3 ms (1.7%) to the native `Parser.parse` binding and 18.5 ms (1.9%) to `Tree.edit`. The bottleneck was repeated prefix scanning while materializing one source position per syntax node, not native parsing.
- `TreeSitterSyntaxAdapter.createDocument` called `offsetsToRange` for every node, and `offsetsToRange` scanned the document text twice from offset zero. The same conversion was repeated for native edit points. A per-document newline-start table with binary search preserves the exact UTF-16 semantics of the existing direct scanner without using parser-specific point values or modifying the pinned grammar or binding.
- Parser tests pin non-ASCII offsets, CRLF text, trailing newlines, empty documents and malformed input. The adapter still uses true incremental native parsing through `previousTree.edit()` and `parser.parse(text, previousTree)` when a ranged edit is available.
- ADR-074 and ADR-080 keep p50/p95/p99 thresholds advisory and hardware-specific. The committed 20-workload baseline and stored thresholds are not rewritten by this optimization.

Decision:

- Add an internal parser-independent `TextLineIndex` built once per document snapshot. Use binary search to convert offsets to UTF-16 line/character positions for syntax-node ranges and native edit points.
- Retain the native tree in the existing `WeakMap` and store the line index in a second `WeakMap` keyed by `SyntaxDocument`. The index is ephemeral per live document snapshot; it is not a workspace index, file watcher, cached file content or cross-file module graph.
- Keep the existing direct `offsetToPosition` and `offsetsToRange` exports unchanged for all other callers, including semantic and feature-layer code. Do not adopt native point values, patch `tree-sitter`, vendor the grammar or replace the parser.
- Pin indexed-versus-direct equivalence across every offset of representative empty, CRLF, Unicode, trailing-newline and malformed texts, plus a CRLF/Unicode incremental adapter edit that asserts every node range against direct text-derived ranges.
- Classify this as a backward-compatible internal PATCH candidate under ADR-063 because it preserves observable LSP behaviour and the frozen capability matrix. Every Phase 29 checkbox remains unchecked until the separate phase release gate.

Rationale: the CPU profile identified a large, self-contained conversion cost with an exact-output alternative. A line-start index removes repeated linear scans while keeping position derivation in the parser-independent syntax layer. The change is safer than consuming native binding points and smaller than broader structural sharing of syntax nodes.

Consequences:

- Incremental and full syntax updates convert positions in logarithmic rather than linear time per node. The same optimization benefits full parses and workspace-file parses because they share the adapter.
- No capability, trigger, configuration key, diagnostic code, protocol payload, metadata snapshot, parser pin, dependency or generated artifact changes. Production telemetry remains absent because this is a local data structure, not a recorder.
- `docs/ROADMAP.md`, `docs/ARCHITECTURE.md`, `docs/LSP_FEATURES.md`, `docs/PERFORMANCE.md`, `docs/TESTING_STRATEGY.md`, `CHANGELOG.md`, `test/releaseWorkflow.test.ts` and parser tests record the working-tree change and its release boundary.
- No version, tag, changelog release section, publication or registry mutation is performed.

Implementation note: focused parser tests passed for indexed conversion equivalence, CRLF/Unicode incremental ranges, malformed-input recovery and existing syntax kinds. The faster analysis exposed an existing timing race in the pull-diagnostics cancellation test; `RawStdioClient.requestAndCancel` now sends the request and `$/cancelRequest` in one frame batch, and 20 focused reruns passed without weakening the `-32802` assertion. Final validation ran `npm run check` with strict TypeScript, ESLint, Prettier, TypeDoc and 227/227 tests passing on darwin-arm64 with Node `v26.8.2`; `npm run validate:corpus` passed with 484 examples, 477 clean parses, seven parser gaps and zero invariant failures; `npm run benchmark:check` kept all 20 advisory workloads within stored p50/p95/p99 thresholds, with `incremental-edit-large` at 2.584/2.900/6.031 ms and `incremental-edit-real-corpus` at 2.121/2.395/4.574 ms over 100 samples; `git diff --check` was clean. No baseline, threshold or editor-latency claim was introduced, and no version, tag, publication or registry mutation was performed.

## ADR-105 — Phase 29 dedicated layer benchmarks for import completion and document highlights

Status: accepted on 2026-11-29 for the authorized Phase 29 benchmark task. This is a measurement and documentation change under ADR-063 and ADR-080. It changes the working tree only; it does not accept Phase 29, bump the version, create a tag, authorize publication or alter the frozen capability matrix.

Problem: the committed layer harness had no workload for the shipped relative `.strudel` import-path completion path or for `textDocument/documentHighlight`, even though both are part of the re-frozen v1 surface. The committed 20-workload baseline is advisory historical evidence under ADR-074 and ADR-080 and must not be rewritten by adding new measurements.

Evidence:

- `provideCompletion` already serves guarded relative import-path candidates from transport-supplied workspace URIs, and `provideDocumentHighlights` resolves declarations, reads and assignment writes. Both are transport-independent feature-layer paths suitable for `scripts/benchmark.mjs`.
- `benchmarks/baseline.json` contains exactly 20 workloads and stored p50/p95/p99 thresholds generated on different hardware. The current machine is darwin-arm64 with an Apple M4 Pro, so new figures cannot become blocking gates or replace that baseline.
- An initial `npm run benchmark` run verified that the new contexts are meaningful: the import string produced a `file` candidate from the bounded workspace fixture, and the `v29` reference produced more than one highlight range.

Decision:

- Add `completion-import-path` and `document-highlight-large` to `scripts/benchmark.mjs` with `advisory: true`. Both use the existing 100-sample, five-batch methodology and report p50/p95/p99 alongside the other layer workloads.
- Keep `benchmarks/baseline.json` byte-for-byte unchanged. `checkBaseline` validates every non-advisory workload against its stored threshold and explicitly skips only workloads marked `advisory`, then reports the advisory count separately.
- Do not add thresholds, editor-latency claims, a new capability, a new provider, a trigger, a diagnostic code, a configuration key or a new benchmark report file.
- Keep file discovery outside the timed import-completion expression because the transport supplies workspace URIs; the existing `workspace-symbols-scan` workload continues to time bounded discovery separately.

Rationale: the two shipped paths need reproducible layer evidence, but their numbers were not present when the frozen baseline was generated. Explicit advisory status gives p50/p95/p99 visibility without weakening regression checks or pretending that current hardware produced the historical thresholds.

Consequences:

- `npm run benchmark`, `npm run benchmark:check` and `npm run benchmark:timing` print 22 workloads: 20 threshold-checked baseline workloads and two advisory workloads.
- No capability, protocol payload, parser, semantic, metadata, dependency or generated artifact changes. The baseline remains a historical record and is not a current-run gate for the two new workloads.
- `docs/PERFORMANCE.md`, `docs/TESTING_STRATEGY.md`, `docs/ROADMAP.md`, `CHANGELOG.md` and `test/releaseWorkflow.test.ts` record the advisory evidence and release boundary.
- No version, tag, changelog release section, publication or registry mutation is performed.

Implementation note: `npm run benchmark` confirmed that the new contexts were meaningful before sampling; `npm run benchmark:check` then reported all 20 baseline workloads within thresholds and two advisory workloads without thresholds, with `completion-import-path` at 0.018/0.024/0.027 ms and `document-highlight-large` at 0.004/0.005/0.008 ms p50/p95/p99 over 100 samples. Final validation ran `npm run check` with strict TypeScript, ESLint, Prettier, TypeDoc and 228/228 tests passing on darwin-arm64 with Node `v26.8.2`; `git diff --check` was clean. `npm run validate:corpus` was not rerun because parser, semantic, metadata and corpus behaviour were unchanged. No baseline, threshold, capability or editor-latency claim was introduced, and no version, tag, publication or registry mutation was performed.

## ADR-106 — Phase 29 published-v1 editor-client smoke refresh

Status: accepted on 2026-11-29 for the authorized Phase 29 editor-client smoke task. This is local validation and documentation under ADR-063, ADR-080 and ADR-101. It does not accept Phase 29, bump the version, create a tag, authorize publication or alter the frozen capability matrix.

Problem: `validation/client-smoke.json` recorded the historical Phase 14 six-behaviour run and did not exercise the four ADR-077 additions re-frozen into the published `1.0.0` capability matrix by ADR-082. Earlier Phase 29 work added consolidated stdio evidence, but no real VS Code or Neovim client had exercised those additions against the published artifact. The report also needed to distinguish the published package from the newer working-tree server, which now contains unadvertised Phase 29 protocol changes.

Evidence:

- The installed global package and public registry both report `strudel-lsp-server@1.0.0`; the installed executable resolves to the package's `dist/src/server.js`. Both editors are locally installed: VS Code `1.148.0` with the existing `vscode-languageclient@9.0.1`, and Neovim `0.12.6` with its built-in LSP client.
- `test/server.test.ts` supplies the authoritative consolidated fixture for source-local `samples({ bd: ... })` step completion and hover, bounded `./lib/kick.strudel` completion, pinned `cpm` deprecation metadata and exact `documentHighlight` ranges and kinds. The smoke clients reuse that bounded fixture and assert the same observable results through real editor LSP clients.
- The smoke harness is outside `src/`, `test/` and the npm `files` allowlist. Its VS Code client reuses the existing prototype language-client modules through a local symlink; no editor dependency is added to the published server.

Decision:

- Extend `scripts/smoke-clients.mjs`, `smoke/vscode/test/runner.js` and `smoke/nvim/init.lua` with the four ADR-077 additions plus assertions that the published v1 capability surface exposes `documentHighlight` and does not expose code lens, inline values or pull diagnostics.
- Add `STRUDEL_SMOKE_SERVER_MODULE` and `STRUDEL_SMOKE_SERVER_LABEL` overrides so the same client configurations can launch either the working-tree build or an installed package. Refresh `validation/client-smoke.json` against the installed public `1.0.0` package, with schema version 2 and the server version recorded explicitly.
- Keep all client configuration and the language-client dependency in `smoke/` and the existing prototype `client/` tree. Do not change package dependencies, the package allowlist, CI, the server source, generated metadata or the capability matrix.
- Keep historical release evidence immutable. This report is current working-tree evidence for the published surface; it does not claim a new release or redefine ADR-058.

Rationale: real editor clients verify capability negotiation, workspace-root delivery and request routing that the raw stdio suite cannot. Running the published artifact avoids mistaking unadvertised Phase 29 working-tree behaviour for the frozen v1 surface. Schema version 2 prevents the expanded report from being mistaken for the former six-behaviour evidence.

Consequences:

- Both local clients report eleven behaviours each when both editors are available: the six original behaviours and five ADR-077 assertions covering four additions. Partial runs still do not rewrite the committed report.
- `test/packageScripts.test.ts` pins the published server label, schema version 2, both clients and the required behaviour markers; client dependencies remain absent from every package dependency group.
- `docs/TESTING_STRATEGY.md`, `docs/LSP_FEATURES.md`, `docs/ROADMAP.md`, `validation/README.md`, `smoke/README.md`, `README.md`, `CHANGELOG.md` and `test/releaseWorkflow.test.ts` record the refreshed evidence and release boundary.
- No version, tag, changelog release section, publication, registry mutation or editor dependency is introduced.

Implementation note: `STRUDEL_SMOKE_SERVER_MODULE=/Users/zedro/.local/lib/node_modules/strudel-lsp-server/dist/src/server.js STRUDEL_SMOKE_SERVER_LABEL='installed strudel-lsp-server@1.0.0' node scripts/smoke-clients.mjs --write-report` ran both editors against the installed public package. VS Code `1.148.0` with `vscode-languageclient@9.0.1` and Neovim `0.12.6` with its built-in client each passed all 11 behaviours on darwin-arm64 with Node `v26.8.2`; `validation/client-smoke.json` records schema version 2, server version `1.0.0` and both pass results. The Neovim harness uses `vim.fn.resolve` for its macOS temporary document path so the document and workspace-folder URIs share the same canonical `/private/var` identity; no server code changed. Final `npm run check` passed strict TypeScript, ESLint, Prettier, TypeDoc and 229/229 tests, including the new ADR-106 release-workflow contract. `git diff --check` was clean. No corpus, parser, semantic, metadata, capability, version, tag, publication or registry change was made.

## ADR-107 — Phase 29 acceptance

Status: accepted on 2026-11-29. After ADR-101 authorized Phase 29, the user explicitly allowed its roadmap checkboxes to be accepted. This decision performs that phase gate. It does not select a version, bump the package version, create a tag, add a changelog release section, publish, mutate the registry, create a GitHub release or authorize Phases 30–31.

Problem: Phase 29 accumulated implementation, correctness, measurement and documentation evidence, but `docs/ROADMAP.md` still described the phase as merely authorized and left all nine tasks and five exit criteria open. A separate gate must classify that work under ADR-063, close the phase checkboxes and distinguish acceptance from a release decision.

Evidence:

- The user's message was “1. I allow its checkboxes to be accepted”. It authorizes only the Phase 29 acceptance gate; no npm version, Git tag, operator identity, credential, token, password, OTP, recovery code or registry action was named or supplied.
- Before this decision the working tree was clean at commit `bfe8c47` after ADR-106's reconciliation. The current validation gate was 229/229 with strict TypeScript, ESLint, Prettier, TypeDoc and the full test suite passing, and `git diff --check` was clean.
- ADR-096 adds capability-negotiated pull diagnostics with push fallback, ADR-097 adds capability-negotiated semantic-token range and delta with full-document fallback, and ADR-102 adds a signature-help response range. ADR-098 records that all reviewed additional providers and triggers fail the usefulness-and-safety gate.
- ADR-103 keeps workspace roots synchronized with bounded on-demand scans, ADR-104 profiles incremental edits and adds a parser-independent line index, ADR-105 adds advisory layer workloads without rewriting the committed baseline, ADR-106 refreshes editor-client smoke evidence against the installed public `1.0.0` package, and the reconciliation recorded in the roadmap current-state note aligns documentation and source comments with the published v1 surface.
- Phase 29 evidence records p50/p95/p99 results, corpus validation, protocol and negative-capability tests, workspace-root initial/no-root/add/remove coverage, nested-call signature-help ranges, live-edit recovery, cancellation and real-editor smoke results without an unmeasured editor-latency claim.
- ADR-063 defines backward-compatible contract extension as MINOR and backward-compatible correction as PATCH. The protocol additions are additive MINOR candidates; workspace-root correction and internal performance work are PATCH candidates; research-only and documentation outcomes produce no release. No exact release version is selected by this gate.

Decision:

- Accept Phase 29 as complete under ADR-063. Classify the accumulated scope as additive MINOR and backward-compatible PATCH candidates for a future `v1.x` release decision, with no registry action authorized here.
- Mark all nine Phase 29 tasks and all five Phase 29 exit criteria complete in `docs/ROADMAP.md`, label the phase accepted, and record this acceptance separately from ADR-101's authorization.
- Keep the ADR-098 rejections closed. Declaration, type-definition, implementation, document-link, colour, linked-editing, inline-value, moniker, on-type-formatting, expression-reflow and new completion-trigger candidates still require their own evidence and ADR.
- Keep the published `v1.0.0` capability matrix and historical release evidence authoritative. Working-tree pull diagnostics and semantic-token range/delta remain capability-negotiated additions with the unchanged v1 fallbacks; clients that do not request them retain the frozen behaviour and negative assertions.
- Keep all frozen baseline, configuration, diagnostic-code, mini-notation issue-code, parser and metadata contracts authoritative. No new provider, trigger, setting, diagnostic code, runtime execution, telemetry or editor-specific behaviour is accepted by this gate.
- Update `docs/LSP_FEATURES.md`, `docs/TESTING_STRATEGY.md`, `CHANGELOG.md` and `test/releaseWorkflow.test.ts` to reflect accepted current state while leaving point-in-time ADR and release evidence unchanged.
- Do not authorize a version bump, changelog release section, Git tag, controlled publish, provenance or smoke evidence, GitHub release or other registry mutation. Any release still requires separate explicit authorization naming the exact npm version, Git tag and operator under ADR-084 and ADR-085.
- Keep Phases 30 and 31 unauthorized; their roadmap entries remain proposals.

Rationale: the phase gate separates evidence-backed implementation from publication. Every Phase 29 task and exit criterion has a recorded decision and validation path, and the contract impact remains backward-compatible under ADR-063. Accepting the phase makes the roadmap truthful without inventing a release identity or reopening rejected candidates.

Consequences:

- Phase 29 is complete in the active roadmap. Its MINOR and PATCH classifications remain candidates until a separately authorized release selects an exact version.
- Frozen-baseline, negative-capability, diagnostic-code and configuration contract tests remain authoritative. The published baseline remains `strudel-lsp-server@1.0.0` from tag `v1.0.0` at commit `447736d3d1664e34d17e9fe6b5394e64f4327518`.
- Historical release evidence, earlier phase records and point-in-time ADR statements are immutable; current-state wording supersedes only those claims that describe the now-accepted roadmap gate.
- No source behaviour, parser, metadata, dependency, package version, tag, registry state or published release is changed by this decision.

Implementation note: final validation ran `npm run check` with strict TypeScript, ESLint, Prettier, TypeDoc and 230/230 tests passing on darwin-arm64 with Node `v26.8.2`; `git diff --check` was clean. Corpus and benchmark suites were not rerun because this decision changes acceptance records and contract tests only, not source behaviour. No version, tag, changelog release section, publication or registry mutation was performed.

## ADR-108 — Phase 30 and 31 authorization

Status: accepted on 2026-11-29. The user authorized and accepted Phases 30 and 31 for a `v1.1.0` roadmap release. Clarification selected the authorized-work scope: phases 30 and 31 are authorized for implementation, research, validation and roadmap preparation toward a `v1.1.0` target. They are not accepted as complete, and no release is authorized.

Problem: `docs/ROADMAP.md` listed Phases 30 and 31 as proposed and unauthorized. Their 20 tasks and 10 exit criteria are unchecked and have no evidence-backed outcomes, so they cannot be accepted under the project rule that a phase is complete only after its exit criteria are satisfied and verified. The user's instruction also names `v1.1.0` but supplies no exact Git tag or operator for publication.

Evidence:

- The user's authorization was given directly after ADR-107 accepted Phase 29. Follow-up clarification explicitly selected “Authorize work only”: mark Phases 30–31 authorized, record `v1.1.0` as the roadmap release target, leave every checkbox unchecked and perform no release actions.
- Phase 30 has 11 tasks and five exit criteria covering optional/rest/overloaded parameter semantics, curated signatures, bounded mini-notation and local-declaration research, cross-file rename and call hierarchy safety, workspace-symbol ranking, mini-notation tokens, inlay hints and causal diagnostic suppression. None has an accepted ADR or corresponding verification.
- Phase 31 has nine tasks and five exit criteria covering multi-snapshot metadata, upstream parser gaps, platform evidence, runtime fact extraction, release preflight, package evidence, the TypeDoc backport, prototype directory disposition and audit policy. None has an accepted ADR or corresponding verification.
- ADR-063 defines SemVer impact, ADR-082 froze the published v1 capability and configuration matrix, and ADR-084 and ADR-085 require separate explicit authorization naming the exact version, Git tag and operator for publication. This decision names `v1.1.0` only as a roadmap target and supplies no tag or operator.
- ADR-107 accepted Phase 29 without selecting a release. Phase 30 and 31 acceptance still requires verified exit criteria and separate phase gates.

Decision:

- Accept the user's instruction as satisfying the phase-specific authorization gate for Phases 30 and 31 only.
- Authorize Phase 30 implementation, research, validation and release-preparation work bounded by its tasks, exit criteria and existing frozen contracts. Research tasks must end with written recommendations and do not advertise capabilities by default.
- Authorize Phase 31 investigation, validation and release-preparation work bounded by its tasks and exit criteria. No workflow change, dependency adoption, package evidence change, registry mutation or publication follows from this authorization.
- Record `v1.1.0` as the roadmap release target for both phases. Research-only, documentation-only and preflight outcomes produce no release; exact version, tag, operator and release evidence still require separate explicit authorization under ADR-084 and ADR-085.
- Leave every Phase 30 and 31 task and exit-criterion checkbox unchecked. The phases remain unaccepted until their own evidence gates are satisfied and separately accepted.
- Keep all frozen capability, configuration, diagnostic-code, mini-notation issue-code, metadata, parser and package contracts authoritative unless a specific change is accepted by an ADR and pinned by tests.
- Keep cross-file work inside the existing bounded workspace-scan contexts; no persistent index, file watcher, arbitrary filesystem access or unverified multi-file edit is authorized.
- Keep dependency installation, licensing changes, workflow changes and registry actions outside this authorization unless separately approved.

Rationale: the phase gate separates permission to work from a claim that the work is complete, and a roadmap target from a release identity. Authorizing both phases unblocks the listed research and implementation while preserving verification, frozen contracts and publication boundaries.

Consequences:

- Phases 30 and 31 are authorized in the active roadmap and remain unaccepted with all checkboxes unchecked. No capability is advertised merely because its investigation is authorized.
- A future release decision must still record SemVer classification, exact version, Git tag, operator, validation evidence and package contents. Historical release evidence remains immutable.
- `docs/ROADMAP.md`, `docs/LSP_FEATURES.md`, `docs/TESTING_STRATEGY.md`, `CHANGELOG.md` and `test/releaseWorkflow.test.ts` record the authorization and its limits.
- No source behaviour, parser, metadata, dependency, package version, tag, registry state or published release is changed by this decision.

Implementation note: final validation ran `npm run check` with strict TypeScript, ESLint, Prettier, TypeDoc and 231/231 tests passing on darwin-arm64 with Node `v26.8.2`; `git diff --check` was clean. Corpus and benchmark suites were not rerun because this decision changes authorization records and contract tests only, not source behaviour. No version bump, tag, changelog release section, publication or registry mutation was performed.

## ADR-109 — Generated optional/rest and overload representation

Status: accepted on 2026-11-29 for the first Phase 30 task. This is an additive metadata and presentation decision under ADR-063 and ADR-108. It does not accept Phase 30, select `v1.1.0` as a released version, authorize a tag or publication, or change the frozen capability, configuration or diagnostic-code contracts.

Problem: Phase 30 asks for a semantic representation of optional, rest and overloaded parameters when authoritative metadata gains them, with tests for `activeSignature`, `activeParameter`, completion/resolve detail and generated-versus-curated precedence. The existing semantic model already had `SemanticSignature` and overload-aware signature help, but the metadata generator discarded authoritative JSDoc optional and variable-argument flags, generated records had no signature form, and completion resolution only exposed the first curated signature.

Evidence:

- The pinned `@strudel/reference@1.2.2` doclets already carry `optional: true` for the `lfo`, `env` and `bmod` config parameters and `variable: true` for rest parameters on `cat`, `choose`, `choose2`, `wchoose` and `slowcatPrime`. These are authoritative generated facts under the existing pinned-source and integrity checks; no new source, dependency or network access was introduced.
- The same reference data contains one duplicate `delayfeedback` longname with identical parameters and documentation. It is not evidence of an overload, so generated signatures must be deduplicated structurally rather than counted as two overloads.
- No current authoritative doclet set provides distinct overloads for one longname. The representation therefore supports future overloads without inventing current overload metadata.
- ADR-068 established curated signatures, generated JSDoc fallback, structural signature equality and arity-based overload selection. ADR-082 froze the published v1 capability and configuration surface; ADR-108 authorized Phase 30 work but withheld phase acceptance and release authority.

Decision:

- Extend generated metadata additively without changing `schemaVersion`: `MetadataParameter` may carry `optional` and `rest`, and `GeneratedSymbolMetadata` may carry one or more generated `SemanticSignature` values derived only from pinned JSDoc parameters. Generated labels use `?` for optional parameters and `...` for rest parameters; rest takes precedence when both markers are present.
- Group generated signatures by `longName` in the language database, preserving declaration order, deduplicating structurally identical signatures and exposing them as `generatedSignatures`. Generated signatures are never labelled as curated.
- Keep `LanguageMetadataRecord.signatures` as the curated field. Curated signatures take whole-field precedence in signature help; an explicitly empty curated array continues to mean fallback to the flat JSDoc parameter list, avoiding a silent behaviour change for existing records. Generated signatures are the intermediate fallback before that flat list.
- Keep completion detail as the first curated signature label or the record return type. Generated-only records therefore retain the published detail behaviour. Completion documentation enumerates all curated signatures so overloads are visible without changing the completion item shape or introducing active-signature state into resolve.
- Include generated parameters and signatures in the catalog version hash so regenerated metadata invalidates versioned completion tokens.
- Record the first Phase 30 task as complete in `docs/ROADMAP.md`; all other Phase 30 tasks, all Phase 31 tasks and every phase exit criterion remain unchecked. Phase 30 is not accepted.

Rationale: the pinned generator already had the facts needed for optional and rest markers, so discarding them was an unnecessary fidelity loss. Separating generated and curated signature fields preserves the frozen published behaviour while giving future authoritative overload data a deterministic path through the same signature-help and completion-resolve providers. Dedupe and explicit fallback prevent an incidental duplicate doclet from becoming a fabricated overload or silently changing curated behaviour.

Consequences:

- Generated snapshots contain additive parameter flags and signature objects, regenerated reproducibly from the same pinned sources; the pinned Strudel version, source integrity checks and symbol count are unchanged.
- Signature help can select and report `activeSignature`/`activeParameter` from generated overloads when authoritative metadata provides them, while curated signatures still win. Optional and rest flags reach parameter presentation through both generated signatures and the flat fallback.
- Completion resolution documents every curated overload but keeps `detail` stable for generated-only records.
- No LSP capability, trigger character, configuration key, diagnostic code, metadata source version, parser, dependency, package version, tag, registry state or published release changes.
- `docs/SEMANTIC_ENGINE.md`, `docs/LANGUAGE_SPECIFICATION.md`, `docs/LSP_FEATURES.md`, `docs/TESTING_STRATEGY.md`, `CHANGELOG.md`, `docs/ROADMAP.md` and the metadata, feature and release-workflow tests record this decision and its limits.

Implementation note: final validation ran `npm run check` with strict TypeScript, ESLint, Prettier, TypeDoc and 236/236 tests passing on darwin-arm64 with Node `v26.8.2`; `git diff --check` was clean. The reproducibility test regenerated the snapshot from the pinned installed sources; corpus and benchmark suites were not rerun because no parser, corpus fixture or performance-sensitive source path changed. No version bump, tag, changelog release section, publication or registry mutation was performed.

## ADR-110 — Provenance-backed curated signature expansion

Status: accepted on 2026-11-29 for the second Phase 30 task. This is an additive metadata and presentation decision under ADR-063 and ADR-108. It does not accept Phase 30, select `v1.1.0` as a released version, authorize a tag or publication, or change the frozen capability, configuration or diagnostic-code contracts.

Problem: ADR-068 curated only `s`, `cat`, `stack` and `Pattern.euclid`, while ADR-109 added generated signatures and authoritative optional/rest markers. Several high-frequency official examples still showed only flat JSDoc parameter lists or a bare return type in completion and signature help, and provenance for curated signatures was mixed with free-form `evidence` strings rather than attached to each signature. A declared zero-argument signature such as `Pattern.rev` was also suppressed by the signature-help fallback filter.

Evidence:

- `@strudel/core@1.2.6` is an installed, pinned integrity-checked source. Its JSDoc authorises `Pattern.fast` and `Pattern.slow` (`pattern.mjs:1913-1963`), `Pattern.echo` (`pattern.mjs:2402-2415`), `Pattern.sometimes` (`signal.mjs:789-802`) and `Pattern.rev` (`pattern.mjs:2250-2261`); the registered functions confirm that `pat` is the injected method receiver.
- The same pinned core source authorises one-argument controls `speed` (`controls.mjs:2374-2385`), `gain` (`controls.mjs:412-421`), `lpf` (`controls.mjs:1190-1204`), `hpf` (`controls.mjs:1436-1449`), `bpf` (`controls.mjs:761-772`), `pan` (`controls.mjs:2074-2085`), `delay` (`controls.mjs:1718-1733`) and `room` (`controls.mjs:2183-2196`). Mini-notation modifiers such as `lpq`, `hpq`, `bpq`, `delaytime`, `delayfeedback` and `size` are control names, not extra positional arguments.
- `scale` is documented in the pinned `@strudel/reference@1.2.2` doclet with source `tonal.mjs:231`, parameter `scale: string` and an explicit `Pattern` return. The source package is not installed, so the recorded doclet location is the authority.
- Call-frequency ranking used the 484 examples in `validation/real-corpus.json`, all drawn from pinned official documentation. `note`, `range` and arithmetic methods occur frequently but lack a documented parameter contract; their parameter names, types or rest behaviour are implementation-inferred, so they are deliberately not curated.
- ADR-068 keeps curated signatures authoritative and generated JSDoc lists as fallback; ADR-109 keeps whole-field curated precedence and enumerates curated signatures in completion resolve. ADR-082 froze the v1 capability and configuration surface; ADR-108 authorized Phase 30 work but withheld phase acceptance and release authority.

Decision:

- Extend `SemanticSignature` additively with optional `provenance` strings. Every curated signature now names at least one pinned source reference or documented example. Generated signatures keep package-level provenance through the existing generated source records and need no per-signature duplication.
- Add curated signatures for 14 previously uncurated longnames: globals `scale`, `speed`, `gain`, `lpf`, `hpf`, `bpf`, `pan`, `delay` and `room`; Pattern methods `fast`, `slow`, `echo`, `sometimes` and `rev`. Re-record provenance on the existing four curated signatures, making 18 curated signatures in total.
- Derive each label, parameter name, type and documentation only from the pinned source evidence above. Do not curate `note`, `range`, `add`, `sub`, `mul` or `div`, because their user-facing arity, types or rest shape are not fully documented; generated or flat fallback remains available for them.
- Preserve curated whole-field precedence, alias inheritance and the explicit empty-curated-array fallback from ADR-109. Completion detail now shows the first curated label for the expanded set, and completion documentation includes their curated parameter documentation. Provenance is recorded in metadata and tests, not injected into LSP presentation by default.
- Present declared zero-argument signatures in signature help; retain suppression only for a flat JSDoc fallback with no parameters, where there is no useful signature to show.
- Regenerate the corpus evidence catalog hash deliberately from `strudel-1.2.6:0243e023` to `strudel-1.2.6:a296462c`. Parser, corpus-selection and semantic totals remain unchanged; compatibility tests pin the new hash.
- Record the second Phase 30 task as complete. The remaining nine Phase 30 tasks, all Phase 31 tasks and every exit criterion remain unchecked. Phase 30 is not accepted.

Rationale: the pinned sources already contain exact user-facing contracts for the selected high-frequency calls, so leaving them at a bare return type or flat fallback discarded authoritative information. Per-signature provenance makes future review possible without mixing evidence into rendered documentation. Conservative rejection of implementation-inferred contracts avoids turning runtime details into language claims. Showing declared no-argument signatures makes `Pattern.rev` useful during live coding without adding a capability or changing any trigger.

Consequences:

- Signature help and completion resolution expose richer, evidence-backed labels and parameter documentation for the curated set. The completion item shape, capability matrix, triggers, configuration keys and diagnostic codes are unchanged.
- The catalog version changes because manual metadata participates in its hash; versioned completion tokens from an older catalog are rejected under the existing validation path. Corpus totals are unchanged and the report records the new catalog hash.
- Records without curated or generated signatures still fall back to flat JSDoc parameters; arity-based overload selection and conservative unresolved-reference handling remain unchanged.
- No metadata source version, parser, dependency, package version, tag, registry state or published release changes. Phase 30 remains unaccepted.
- `docs/ROADMAP.md`, `docs/SEMANTIC_ENGINE.md`, `docs/LANGUAGE_SPECIFICATION.md`, `docs/LSP_FEATURES.md`, `docs/ARCHITECTURE.md`, `docs/TESTING_STRATEGY.md`, `CHANGELOG.md`, `validation/real-corpus.json` and the metadata, feature, compatibility and release-workflow tests record this decision and its limits.

Implementation note: final validation ran `npm run check` with strict TypeScript, ESLint, Prettier, TypeDoc and 239/239 tests passing on darwin-arm64 with Node `v26.8.2`; `npm run validate:corpus` passed all 484 official examples with 477 clean parses, seven parser gaps and zero invariant failures; `git diff --check` was clean. No version bump, tag, changelog release section, publication or registry mutation was performed.

## ADR-111 — Phase 30 numeric folding and mini-evaluator gate

Status: accepted on 2026-11-29 as a research-only outcome for the third Phase 30 task. This decision adds no source behaviour and is not an implementation or release authorization. It does not accept Phase 30, select `v1.1.0` as a released version, authorize a tag or publication, or change the frozen capability, configuration or diagnostic-code contracts.

Problem: Phase 30 asks whether bounded numeric constant folding and an evaluable mini-notation AST should grow from the language-specification open questions, while explicitly forbidding a JavaScript or TypeScript type checker. The decision must determine whether pinned evidence defines a source-local value contract, whether an AST could evaluate music without becoming a pattern runtime, and what conservative fallback applies during incomplete edits.

Evidence:

- The evidence set is pinned: `@strudel/core@1.2.6`, `@strudel/mini@1.2.6` and `@strudel/transpiler@1.2.6` are installed integrity-checked sources; `src/languageDatabase/generated.ts:3-45` records the `@strudel/reference@1.2.2` metadata source. No dependency, source version or network-sourced metadata changed.
- The host grammar supports comparison, `+ -`, `* /`, unary `!`/`-`, parenthesized expressions and hex, decimal-point or integer numbers (`node_modules/tree-sitter-strudel/grammar.js:212-250`, `:336-338`, `:378`). It has no exponent numeric form and no `%` modulo operator in JavaScript expressions; the latter is an accepted upstream gap under ADR-065.
- Pinned JSDoc examples use arithmetic in musical calls such as `setcpm(140/4)` (`node_modules/@strudel/core/repl.mjs:122-135`), `s("bd sd").echo(3, 1/6, .8)` (`node_modules/@strudel/core/pattern.mjs:2402-2415`), `"c3 eb3 g3".off(1/8, x=>x.add(7)).note()` (`pattern.mjs:2226-2238`) and `focus(1/4, 3/4)` (`pattern.mjs:1883-1895`). These are documented call examples, not a promise that the editor may replace the source expression with a decimal value. The runtime can represent timing with `Fraction`, whose number handling is documented as less precise than string handling (`node_modules/@strudel/core/fraction.mjs:93-105`).
- Current inference is type-only: `number` yields `NUMBER_TYPE` and `binaryExpression` merely checks that operands are numeric (`src/semantic/statementAnalyzer.ts:617-618`, `:657-660`). There is no value domain, constant propagation, call-effect model or stale-value validation in the semantic engine.
- Mini-notation numbers permit a minus, fraction and exponent (`node_modules/@strudel/mini/krill.pegjs:61-94`). Operators include `@`/`_`, `!`, Euclidean `(...)`, `/`, `*`, `?`, `:` and `..` with optional or structured operands (`krill.pegjs:107-163`). Official tests confirm both scalar and patterned operands such as `a*3`, `[a*<3 5>]*2`, `[a a a]/3` and patterned Euclidean rhythms (`node_modules/@strudel/mini/test/mini.test.mjs:25-85`).
- The pinned mini runtime maps those syntax nodes to pattern operations, seeded degradation, range expansion and Euclidean placement (`node_modules/@strudel/mini/mini.mjs:13-178`). Outcomes therefore depend on pattern context, query time or runtime randomness; an editor-side numeric result would not be a stable language fact. Colon additionally has distinct tail, sample-parameter and scale-root roles, so it is not arithmetic.
- The existing `MiniNotationAst` is explicitly a syntax-shape and recovery view with `sequence`, `subsequence`, `alternation`, `polymeter`, `euclid`, `step`, `rest`, `number`, `operator`, `unknown` and `error` nodes (`src/miniNotation/ast.ts:11-39`, `:132-137`). Numeric tokens carry text and ranges but no parsed value, and operator nodes retain a lexical category plus the preceding sibling's target range without an operand tree, precedence or result field (`src/miniNotation/analyzer.ts:86`, `:157-162`; `src/miniNotation/ast.ts:82-90`, `:96-114`, `:232-259`). Any ranged evaluation fact would also have to survive incremental range shifting (`src/semantic/model.ts:100-159`). ADR-069 froze the syntax-only boundary without pitch, sample, velocity, shuffle or random-outcome evaluation (`docs/DECISIONS.md:1357-1381`). ADR-090 forbids receiver or pattern evaluation for scale hints, and ADR-091 rejects extra diagnostics without exact ranges and live-edit suppression (`docs/DECISIONS.md:1887-1938`).
- ADR-006 forbids building a JavaScript or TypeScript compiler; ADR-082 froze the v1 capability and configuration surface; ADR-093 limited template attachment to substitution-free literals; and ADR-095 rejected runtime execution commands (`docs/DECISIONS.md:54-58`, `:1983-2013`, `:2045-2069`).

Decision:

- **Defer bounded numeric constant folding.** No pinned source defines a static folding contract for host-language arithmetic, and official examples document musical calls rather than value replacement. Keep the existing numeric type inference unchanged and add no value lattice, constant propagation, value hint, hover substitution or quick fix.
- **Reject an evaluable mini-notation AST as this task's outcome.** Keep the Strudel-owned AST as a syntax-shape and recovery model. Do not add value-carrying node kinds, mini expression evaluation, pattern/runtime imports, sample or pitch evaluation, seeded random prediction or playback claims. A future bounded static evaluation view over the existing AST would need its own ADR with explicit operand grammar, associativity, defaults, ambiguity handling and incremental range validation; it must not become a JavaScript/TypeScript type checker or a Strudel pattern evaluator.
- Use a uniform conservative fallback: identifiers, calls, member expressions, strings, templates, comparisons, `!`, `%`, exponent notation, substituted templates, `error`/`missing` nodes, malformed input and patterned or runtime-dependent mini operands produce **no value and no diagnostic**; existing `Number` type inference and token/AST descriptions remain unchanged.
- Any later numeric value-hint proposal requires a separate ADR with a syntax-node-only allowlist (`number`, `parenthesizedExpression`, unary `-`, binary `+ - * /`), explicit node/depth/magnitude bounds, finite intermediate values, division-by-zero rejection, exact source ranges, stale-token validation, incomplete-edit and cancellation fixtures, and measured p50/p95/p99 evidence. It must not claim tempo in BPM, musical timing, pitch, sample identity or playback state, and it must not change the frozen capability, configuration or diagnostic-code contracts without explicit acceptance.
- Record the third Phase 30 task as complete with a written research recommendation. The remaining eight Phase 30 tasks, all Phase 31 tasks and every exit criterion remain unchecked. Phase 30 is not accepted.

Rationale: source-local arithmetic is syntactically simple, but the authoritative examples use it as an argument to runtime pattern operations. Folding `140/4` to `35` would discard the documented tempo expression and could disagree with Strudel's exact rational representation; mini operands can be patterns, and mini operators construct runtime patterns with seeded or query-dependent outcomes. A syntax-only model can still provide accurate ranges, hover and recovery structure without asserting values that depend on execution. Deferring folding and rejecting evaluation preserves the project's evidence hierarchy and live-coding safety while leaving a bounded future gate for a concrete editor need.

Consequences:

- No LSP capability, trigger, configuration key, diagnostic code, inlay-hint type, hover value, AST kind, semantic inference rule, metadata source version, parser, dependency, package version, tag, registry state or published release changes.
- Completion, hover, signature help, diagnostics, semantic tokens and mini-notation features continue to use only pinned lexical facts, validated metadata and source-local structural evidence.
- `docs/ROADMAP.md`, `docs/LANGUAGE_SPECIFICATION.md`, `docs/SEMANTIC_ENGINE.md`, `docs/LSP_FEATURES.md`, `docs/TESTING_STRATEGY.md`, `CHANGELOG.md` and `test/releaseWorkflow.test.ts` record the research outcome and its limits.

Implementation note: final validation ran `npm run check` with strict TypeScript, ESLint, Prettier, TypeDoc and 240/240 tests passing on darwin-arm64 with Node `v26.8.2`; `npm run validate:corpus` passed all 484 official examples with 477 clean parses, seven parser gaps and zero invariant failures; `git diff --check` was clean. No source behaviour, corpus data, metadata source version, dependency, package version, tag, changelog release section, publication or registry mutation was performed.

## ADR-112 — Phase 30 bounded local declaration gate

Status: accepted on 2026-11-29 as a research-only outcome for the fourth Phase 30 task. This decision adds no source behaviour and is not an implementation or release authorization. It does not accept Phase 30, select `v1.1.0` as a released version, authorize a tag or publication, or change the frozen capability, configuration or diagnostic-code contracts.

Problem: determine whether a bounded local-declaration mechanism can make an unresolved-value diagnostic sound without becoming a JavaScript or TypeScript type checker. The decision must establish a closed-world contract and false-positive regression evidence before any new diagnostic is advertised.

Evidence:

- The evidence set is pinned: `@strudel/core@1.2.6`, `@strudel/mini@1.2.6`, `@strudel/transpiler@1.2.6` and `@strudel/reference@1.2.2` are installed integrity-checked sources, and `tree-sitter-strudel@2.0.2` supplies the host grammar. No dependency, source version or network-sourced metadata changed.
- The pinned grammar recognizes `var`/`let`/`const` declarators, named functions, named imports with aliases, exports, array binding patterns, default parameters and assignment expressions (`node_modules/tree-sitter-strudel/grammar.js:95-167`, `:187-198`, `:283-293`). Its README records gaps for object shorthand, object destructuring, rest and spread arguments and default imports (`node_modules/tree-sitter-strudel/README.md:36-38`). Local declarations therefore have a bounded syntax surface, not a complete JavaScript binding model.
- The semantic engine already uses that surface. Top-level plans accept direct identifier declarators, named functions and `importSpecifier` descendants; destructuring is not turned into bindings (`src/semantic/analyzer.ts:101-131`). Local scopes declare direct identifier variables and recognized function and parameter forms (`src/semantic/statementAnalyzer.ts:145-198`, `:324-378`, `:447-485`). `resolveName()` searches scopes, global bindings and then the pinned catalog (`src/semantic/statementAnalyzer.ts:536-555`). A bare identifier becomes a `value` reference, an identifier callee a `call`, a member property a `method` and an assignment target an `assignment` (`:612-616`, `:682-691`, `:745-754`, `:768-788`). `unknownDiagnostic()` returns no finding for unresolved `value` or `assignment` references (`src/features/diagnostics.ts:27-53`).
- The engine already provides the identity and range invariants such a diagnostic would need: exact declaration and reference ranges, parser-independent symbol/reference records, stable global symbol ids, incremental range shifting, syntax-error checks and cancellation boundaries (`src/semantic/types.ts:4-10`, `:49-106`; `src/semantic/model.ts:16-42`, `:94-161`; `src/semantic/analyzer.ts:82-99`, `:279`, `:326`, `:387`, `:409`; `src/features/diagnostics.ts:104-109`). Those mechanics do not establish that an unresolved name is invalid.
- Strudel's identifier world is open at runtime. `evalScope()` assigns arbitrary module exports to both `globalThis` and `strudelScope` (`node_modules/@strudel/core/evaluate.mjs:7-27`); the REPL injects globals through that seam (`node_modules/@strudel/core/repl.mjs:206-219`); `register()` mutates `Pattern.prototype` and `strudelScope` and accepts arrays of names (`node_modules/@strudel/core/pattern.mjs:1605-1612`, `:1661-1689`); control registration creates global aliases (`node_modules/@strudel/core/controls.mjs:63-94`, `:443-453`, `:725-736`); and the transpiler keeps mutable widget/language registries (`node_modules/@strudel/transpiler/transpiler.mjs:6-19`). Evaluation transpiles and calls `Function(body)()` (`evaluate.mjs:29-53`).
- Static `import` is not authoritative REPL runtime syntax: the pinned transpiler parses with acorn in script mode (`transpiler.mjs:25-30`), which rejects import declarations, and ADR-098 records that consequence (`docs/DECISIONS.md:2156`). The semantic engine recognizes only named `importSpecifier` bindings and ignores module specifiers (`src/semantic/analyzer.ts:122-131`, `src/semantic/statementAnalyzer.ts:306-322`).
- ADR-088 establishes that sample maps, aliases, imports and runtime registrations remain open-ended and session-dependent (`docs/DECISIONS.md:1833-1847`). ADR-006 forbids a general JavaScript or TypeScript compiler, ADR-082 froze the v1 capability and configuration surface, and the frozen baseline pins the seven diagnostic codes (`docs/DECISIONS.md:54-58`, `:1672-1710`; `src/configuration/diagnostics.ts:5-13`; `test/lsp/frozenBaselineContract.test.ts:59-79`, `:159-163`).
- The accepted corpus records 2,023 references with 1,256 unresolved across 484 official examples (`validation/real-corpus.json:35-48`). A one-off research classification with the current engine found 913 method-style catalog-global uses, 252 other unresolved methods, 79 unresolved values and 12 unresolved calls. The 79 values include bare arrow parameters, named labels and runtime-dependent names; no category proves invalidity. A pinned official example declares local `att` and `dec` names that also exist as catalog control aliases, and the engine correctly resolves those uses to the locals (`src/languageDatabase/generated.ts:13233-13240`; `node_modules/@strudel/core/controls.mjs:443-453`, `:725-736`; `test/features/providers.test.ts:331-334`).

Decision:

- **Fail the closed-world gate. Reject a bounded local-declaration diagnostic mode.** Do not add an unresolved-value diagnostic. A mechanism limited to lexical declarations can prove only that a name was not declared locally; it cannot prove that the name is absent from runtime globals, aliases, imports, injected modules or registered samples and methods.
- Keep local declarations as resolution facts for completion, definition, references, symbols, highlights, signature help and inlay hints. Do not add a strict-locals setting, declaration-source marker, diagnostic code, severity entry, quick fix or capability that treats those facts as global completeness.
- Preserve current diagnostic behaviour exactly: unresolved `value` and `assignment` references produce no diagnostic; unresolved `call` and `method` references keep the existing `unknown-global` and `unknown-pattern-method` informational findings only for syntax-clean documents; syntax errors, incomplete input and mini-notation recovery facts keep their established handling.
- Use a uniform conservative fallback for any future local-declaration work: unsupported or malformed declarations, destructuring, bare arrow parameters, named labels, implicit assignments, `$:` markers, default/namespace/dynamic imports, unresolved module specifiers, dynamic, computed or spread keys, template substitutions, mini-notation steps, stale token text, syntax errors and cancellation produce no new diagnostic. Existing code continues to treat unresolved names as uncertainty rather than invalidity.
- Any later unresolved-value proposal requires a separate ADR with: an immutable, versioned inventory of every global, alias, registered method, sound and sample for the exact Strudel target; an explicit selection and fallback rule for REPL injection and runtime registration; a module contract for named, default, namespace and dynamic imports with authoritative source text; declaration coverage for all supported binding forms, hoisting/TDZ and assignment, or suppression of unsupported documents; exact source ranges and stale-token validation in incremental analysis; before/after false-positive evidence over the 484-example corpus and deterministic live-edit, rapid-edit, cancellation and recovery fixtures; and an additive MINOR contract update under ADR-063 with frozen capability, configuration and diagnostic-code tests.
- Record the fourth Phase 30 task as complete with a written research recommendation. The remaining seven Phase 30 tasks, all Phase 31 tasks and every exit criterion remain unchecked. Phase 30 is not accepted.

Rationale: the semantic engine already has the hard parts of a local declaration mechanism—scopes, identity, exact ranges, incremental invalidation and defensive recovery. What it lacks is a sound completeness rule. Strudel deliberately expands the available-name set at evaluation time, and the pinned REPL does so through arbitrary module exports, registration calls and aliases. A document-local check would therefore turn valid live-coding input into false positives exactly when the user is editing incomplete or runtime-dependent code. Keeping unresolved values silent preserves the live-coding policy while still supporting navigation and presentation from verified local facts.

Consequences:

- No LSP capability, trigger, configuration key, diagnostic code, severity, quick fix, semantic inference rule, metadata source version, parser, dependency, package version, tag, registry state or published release changes.
- Completion, hover, definition, references, document symbols, highlights, signature help, inlay hints and existing diagnostics continue to use the current verified-local and pinned-catalog facts without asserting global completeness.
- `docs/ROADMAP.md`, `docs/LANGUAGE_SPECIFICATION.md`, `docs/SEMANTIC_ENGINE.md`, `docs/LSP_FEATURES.md`, `docs/TESTING_STRATEGY.md`, `CHANGELOG.md` and `test/releaseWorkflow.test.ts` record the research outcome and its limits.

Implementation note: final validation ran `npm run check` with strict TypeScript, ESLint, Prettier, TypeDoc and 241/241 tests passing on darwin-arm64 with Node `v26.8.2`; `npm run validate:corpus` passed all 484 official examples with 477 clean parses, seven parser gaps and zero invariant failures; `git diff --check` was clean. No source behaviour, corpus data, metadata source version, dependency, package version, tag, changelog release section, publication or registry mutation was performed.

## ADR-113 — Phase 30 dynamic sample key gate

Status: accepted on 2026-11-29 as a research-only outcome for the fifth Phase 30 task. This decision adds no source behaviour and is not an implementation or release authorization. It does not accept Phase 30, select `v1.1.0` as a released version, authorize a tag or publication, or change the frozen capability, configuration or diagnostic-code contracts.

Problem: determine whether bounded inference for dynamic, computed, numeric or spread sample-map keys can safely extend sample-name completion, hover or diagnostics. The task requires unresolved, computed and incomplete keys to remain silent unless both a sound versioned catalog and a local inference rule exist.

Evidence:

- The pinned grammar supports object pairs and spread elements, and a property name may be an identifier, string, number or `computed_property_name` (`node_modules/tree-sitter-strudel/grammar.js:347-359`). The current feature layer deliberately accepts only identifier and string keys: `objectKeyName()` returns a name only for those two node kinds, `literalSampleKeys()` skips missing or non-`pair` children, and completion/hover use only those literal keys plus explicit catalog records (`src/features/miniNotationCandidates.ts:62-84`, `:86-121`, `:236-265`, `:308-334`). The semantic engine creates a `sample` reference only for a plain double-quoted identifier-like argument with an explicit catalog entry (`src/semantic/statementAnalyzer.ts:829-849`), and a deterministic test pins dynamic keys to no candidates and no diagnostics (`test/features/miniNotationContext.test.ts:248-270`).
- Pinned official documentation treats the sound inventory as mutable runtime state. `website/src/pages/learn/samples.mdx` names `bd`, `sd`, `hh` and `misc` only as defaults and directs users to the REPL `sounds` tab for available names (`:19,23,60`); it documents arbitrary `samples({...})` maps that can override defaults and states that chosen names are made available to `s` (`:119,136-137`), aliases through `soundAlias` (`:62-67`), remote `strudel.json` maps and GitHub or shabda shortcuts (`:153-162`), pitched nested maps, bank transformations and disk imports. The pinned technical manual documents open sound registration through `registerSound` (`website/src/pages/technical-manual/sounds.mdx:14,18,32`). These sources are tied to the `@strudel/core@1.2.6` tag commit `d198910a86fcaecd658ef528bfa6d7884e93490b` as recorded in ADR-088.
- The pinned samples documentation contains no computed or spread sample-map key examples. A one-off parse of the 484 `@strudel/reference@1.2.2` examples in `validation/real-corpus.json` found two `samples({...})` object literals, three identifier/string keys (`bd`, `sd` and `rave`), zero computed keys, zero numeric keys and zero spread elements. Those names occur in pinned generated examples (`src/languageDatabase/generated.ts:13820-13821`, `:2396`), but the generated and manual snapshots contain no `kind: 'sample'` records; `getSample()` can return only explicitly supplied catalog entries (`src/languageDatabase/semanticCatalog.ts:63-65`).
- ADR-088 fails the completeness gate for a global unknown-sample diagnostic because default maps, aliases, imports and runtime registrations remain open-ended and session-dependent (`docs/DECISIONS.md:1825-1855`). The default server builds its catalog from the generated and manual language database (`src/server.ts:158-161`), and that database contains no `kind: 'sample'` records; `getSample()` therefore has no complete 1.2.6 inventory to return. A diagnostic for an unresolved dynamic key would assert invalidity without a closed world.
- No local value model exists that could make dynamic keys sound. The semantic engine records lexical declarations, types, scopes and stable ranges, not constant string/object values; ADR-111 defers even bounded numeric folding, and ADR-112 rejects treating unresolved values as invalid (`docs/DECISIONS.md:2603-2621`, `:2623-2657`). A computed key may be an arbitrary expression, a call, a template substitution, a local variable, an import or a runtime alias. A spread element requires the object's runtime value, key enumeration order and override behaviour. Modelling those cases would approach the general JavaScript expression evaluator that ADR-006 excludes as a standing non-goal (`docs/DECISIONS.md:54-58`).

Decision:

- **Fail the dynamic/spread gate. Do not infer sample names from computed keys, spread elements, numeric keys, template substitutions, calls, imported or runtime objects, or incomplete or malformed object literals.** Keep literal identifier and quoted string keys in `samples({...})`, together with explicitly injected catalog records, as the only authoritative sample-name facts.
- Preserve current behaviour exactly: computed and spread keys produce no completion candidates, no semantic sample references, no hover claims and no diagnostics. Unresolved, computed and incomplete sample keys remain silent for all seven frozen diagnostic codes; no `unknown-sample` code is added.
- Use a uniform conservative fallback: any object child that is not a non-missing `pair` with an identifier or string key, any missing or malformed node, any syntax error, any stale token, any cancellation, any unknown alias or bank and any ambiguous source-generated sample key produces no sample-name claim. Existing literal-key completion and hover continue to use exact source ranges and deterministic line references.
- Any later dynamic-key proposal requires a separate ADR with: authoritative examples showing computed or spread sample keys in real Strudel compositions; an immutable, versioned and complete sample catalog under ADR-088; a bounded local value model covering accepted expression forms, shadowing, object enumeration order and overrides; exact source ranges with stale-token and incremental invalidation rules; explicit suppression for syntax errors, incomplete edits, imports, aliases, runtime registration and unknown provenance; before/after false-positive evidence over the 484-example corpus plus deterministic live-edit, rapid-edit and cancellation fixtures; and an additive MINOR contract update under ADR-063 with frozen capability, configuration and diagnostic-code tests.
- Record the fifth Phase 30 task as complete with a written research recommendation. The remaining six Phase 30 tasks, all Phase 31 tasks and every exit criterion remain unchecked. Phase 30 is not accepted.

Rationale: the current literal-key rule is useful because it reports only syntax that is present in the document. Dynamic and spread keys would require answering what an expression evaluates to at runtime, while Strudel deliberately allows users to construct sound names through aliases, banks, remote maps and registration. The pinned authoritative corpus offers no evidence that this extension solves a real composition problem. Keeping these cases silent avoids false completion, false hover claims and invalid diagnostics during live coding without reducing the verified literal-key behaviour.

Consequences:

- No LSP capability, trigger, configuration key, diagnostic code, severity, quick fix, semantic inference rule, metadata source version, parser, dependency, package version, tag, registry state or published release changes.
- Completion, hover, semantic tokens and diagnostics continue to use only exact source-local literal keys and explicitly injected catalog records; unresolved or dynamically constructed sample names remain uncertainty facts.
- `docs/ROADMAP.md`, `docs/LANGUAGE_SPECIFICATION.md`, `docs/SEMANTIC_ENGINE.md`, `docs/LSP_FEATURES.md`, `docs/TESTING_STRATEGY.md`, `CHANGELOG.md` and `test/releaseWorkflow.test.ts` record the research outcome and its limits.

## ADR-114 — Phase 30 bounded cross-file rename gate

Status: accepted on 2026-11-29 as a research-only outcome for the sixth Phase 30 task. This decision adds no source behaviour and is not an implementation or release authorization. It does not accept Phase 30, select `v1.1.0` as a released version, authorize a tag or publication, or change the frozen capability, configuration or diagnostic-code contracts.

Problem: determine whether bounded cross-file rename over explicit relative `.strudel` imports can be implemented safely. The task requires a multi-file safety contract covering exactly verified ranges, exported declarations, cancellation and stale edits. Read-only navigation may tolerate incomplete workspace results; a workspace edit that mutates several files may not.

Evidence:

- The pinned grammar recognizes named imports with optional `as` aliases, declarations under `export` and default expression exports (`node_modules/tree-sitter-strudel/grammar.js:122-151`). It has no namespace import, dynamic import or re-export production. Current workspace navigation deliberately resolves only explicit relative `.strudel` specifiers, requires a target context and an exported variable or function, and checks that the declaration text still equals the imported name (`src/lsp/workspaceNavigation.ts:33-51`, `:103-132`, `:186-274`).
- The existing navigation facts do not form a rename contract. `importBindings()` derives the imported and local names from identifier order, records only the local identifier range, and exposes no verified range for the imported-name token needed by an alias-preserving edit (`src/lsp/workspaceNavigation.ts:53-93`). The dedicated navigation tests cover one simple `import { kick } from "./lib.strudel"` fixture and one exported declaration; they do not cover aliases, multiple importers, duplicate bindings, re-exports or edits (`test/lsp/workspaceNavigation.test.ts:9-115`, `test/server.test.ts:1231-1284`).
- Rename is currently single-document. `RenameResult` carries edits without a URI (`src/features/types.ts:148-150`); `provideRename()` validates replacement text only against the requesting context (`src/features/rename.ts:102-122`); `toWorkspaceEdit()` maps one URI into `changes` (`src/server.ts:364-373`); and the prepare/rename handlers await only the current document and do not accept or check a cancellation token (`src/server.ts:1256-1283`). Existing rename regressions pin document-local behavior and rejection of invalid names, no-ops and incomplete input (`test/features/rename.test.ts:9-106`).
- The bounded scan is intentionally incomplete. It silently drops symlinks, hidden and ignored directories, entries beyond depth/file-count/file-size limits, unsafe paths and unreadable files, and exposes no completeness or truncation signal (`src/lsp/workspaceFiles.ts:48-60`, `:117-168`, `:188-229`). `workspaceContextsFor()` merges open documents with that scan and parses scanned files at version 1 (`src/server.ts:610-634`). Without a closed-world rule, a rename could leave an unscanned importer broken.
- LSP permits multi-URI `changes`, but `documentChanges`, versioned identifiers, resource operations, failure handling and change annotations are optional client capabilities. A `WorkspaceEdit` may provide `changes` or `documentChanges`; version checks require `documentChanges`, and a missing capability means absence (`node_modules/vscode-languageserver-types/lib/esm/main.d.ts:901-933`, `:1121-1129`; `node_modules/vscode-languageserver-protocol/lib/common/protocol.d.ts:338-386`, `:3510-3565`). The server does not record `workspace.workspaceEdit` capabilities at initialize (`src/server.ts:762-777`), and the frozen matrix pins the existing rename provider (`test/lsp/frozenBaselineContract.test.ts:42`).
- A one-off scan of the 484 pinned `@strudel/reference@1.2.2` examples recorded in `validation/real-corpus.json:12-18` found no `import` or `export` occurrences. ADR-112 records that the pinned transpiler parses user code in script mode, so static imports are editor-oriented syntax rather than authoritative REPL runtime syntax (`docs/DECISIONS.md:2623-2657`). No pinned evidence establishes an alias or multi-importer rename workflow.
- ADR-023 froze document-scoped rename with exact current-document range validation (`docs/DECISIONS.md:340-352`). ADR-082 froze the published capability and configuration surface, ADR-108 permits bounded cross-file work but forbids unverified multi-file edits, and the roadmap still leaves the multi-file edit exit criteria unchecked (`docs/DECISIONS.md:2504`; `docs/ROADMAP.md:111`, `:121-122`).

Decision:

- **Fail the multi-file rename gate. Do not implement cross-file rename in this task.** Keep rename document-scoped under ADR-023 and keep cross-file definition and references read-only. Navigation facts that can locate a declaration do not authorize a write across files.
- Preserve current behaviour exactly: prepare and rename continue to resolve symbols in the requesting document only; invalid names, no-ops, unresolved names, builtins, pattern methods and syntax-error documents continue to be rejected; and no workspace edit with more than one URI is produced.
- Use a uniform conservative fallback for any future cross-file work: named imports with aliases, default or namespace imports, dynamic imports, re-exports, duplicate or conflicting bindings, unresolved or ambiguous declarations, non-relative or non-`.strudel` specifiers, scanned files not present in the supplied contexts, truncated or incomplete scans, unreadable or oversized files, cancellation, syntax errors, incomplete live input, stale range text and overlapping edits produce no multi-file edit.
- Any later cross-file rename proposal requires a separate ADR with: an explicit module-graph contract that records verified ranges for exported declarations, imported names and local aliases; a closed-world or explicit refusal rule for bounded workspace scans and open-document overrides; per-URI snapshot identity and current-source-text validation immediately before returning edits; deterministic URI grouping, ordering, deduplication and non-overlap checks; cancellation checks during scanning, analysis and edit assembly; an LSP `WorkspaceEdit` shape rule with client-capability gating for `changes`, `documentChanges`, versions and annotations; and deterministic tests for aliases, multiple importers, stale or changed documents, syntax errors, cancellation, repeated scans and no false edits. Performance claims require p50/p95/p99 measurements, and any public contract change requires an additive MINOR ADR under ADR-063.
- Record the sixth Phase 30 task as complete with a written research recommendation. The remaining five Phase 30 tasks, all Phase 31 tasks and every exit criterion remain unchecked. Phase 30 is not accepted.

Rationale: cross-file navigation answers a question from the contexts it happens to have; rename changes source that the client will apply as one workspace edit. The pinned grammar permits aliases that need two distinct token ranges, while the current import model records one local range and an imported-name string. The bounded scan silently omits files, so it cannot prove that every importer was considered. The current rename result, transport conversion and handlers are single-document and do not carry the URI, version and cancellation information a multi-file edit needs. Failing the gate preserves safe document-local rename and useful read-only cross-file navigation until an explicit multi-file contract and tests exist.

Consequences:

- No LSP capability, trigger, configuration key, diagnostic code, severity, quick fix, semantic inference rule, metadata source version, parser, dependency, package version, tag, registry state or published release changes.
- Prepare and rename remain document-scoped with exact current-document range validation. Cross-file definition and references continue to require explicit relative imports, scanned exported declarations and verified ranges, without creating a persistent index or file watcher.
- `docs/ROADMAP.md`, `docs/LSP_FEATURES.md`, `docs/LANGUAGE_SPECIFICATION.md`, `docs/SEMANTIC_ENGINE.md`, `docs/TESTING_STRATEGY.md`, `CHANGELOG.md` and `test/releaseWorkflow.test.ts` record the research outcome and its limits.

## ADR-115 — Phase 30 bounded cross-file call hierarchy gate

Status: accepted on 2026-11-29 as a research-only outcome for the seventh Phase 30 task. This decision adds no source behaviour and is not an implementation or release authorization. It does not accept Phase 30, select `v1.1.0` as a released version, authorize a tag or publication, or change the frozen capability, configuration or diagnostic-code contracts.

Problem: determine whether bounded cross-file call hierarchy can use the same explicit relative `.strudel` import edges as definition and references while keeping stale multi-document item tokens and repeated scan cost safe. A read-only graph is less destructive than an edit, but an incomplete or stale graph can still mislead navigation.

Evidence:

- The current call-hierarchy provider is document-local. `itemForFunction()` builds `CallHierarchyData` from one `FeatureContext` using `context.semantic.version`, `context.uri`, `symbol.id` and `symbol.name` (`src/features/callHierarchy.ts:60-87`). `provideCallHierarchyCalls()` validates that token against the same context, then derives incoming callers from resolved `call` references and their `scopeId` and outgoing callees from nested function scopes (`src/features/callHierarchy.ts:156-227`). Tests pin a single-document edge set and rejection of stale version, unknown symbol ID and mismatched name items (`test/features/callHierarchy.test.ts:9-67`).
- The transport layer cannot yet resolve a scanned, unopened document for a call-hierarchy item. `callHierarchyData()` requires `data.uri` to equal `item.uri` (`src/server.ts:673-694`); `callHierarchyContext()` awaits only `awaitDocumentAnalysis(data.uri)` and looks in `documents.get(data.uri)` (`src/server.ts:1046-1056`). The prepare, incoming and outgoing handlers do not accept a `CancellationToken` (`src/server.ts:1033-1084`), although `workspaceContextsFor(token)` already parses and analyzes bounded scanned files on demand (`src/server.ts:610-635`). Protocol tests cover one open document and a stale token, not multiple documents or cancellation (`test/server.test.ts:731-761`, `test/protocolRobustness.test.ts:224-240`).
- Workspace navigation supplies only location facts. It resolves explicit relative `.strudel` specifiers to exported variable or function declarations and merges references across verified import edges (`src/lsp/workspaceNavigation.ts:33-51`, `:103-132`, `:186-274`), but returns `WorkspaceLocationResult` values with a URI and range. It does not expose owner-function scopes, call-reference kinds, per-document versions or call-hierarchy item tokens. Aliased imports are separated into imported and local names but only the local identifier range is recorded (`src/lsp/workspaceNavigation.ts:53-93`), so there is no verified imported-name range for a target item.
- The bounded scan is intentionally incomplete. `workspaceContextsFor()` merges open documents with scanned files parsed at version 1, and `readWorkspaceFiles()` silently drops symlinks, hidden or ignored paths, unreadable files and depth/file-count/file-size overflow without a completeness signal. A cross-file call graph built from that set could appear complete when an importer or callee was omitted. ADR-108 permits only these on-demand contexts and forbids a persistent index or watcher (`docs/DECISIONS.md:2496-2505`).
- Repeated-scan cost is unmeasured for this workflow. The committed advisory `workspace-symbols-scan` baseline is 1.001/1.089/1.195 ms p50/p95/p99, with greater variance already recorded for filesystem-backed work (`docs/PERFORMANCE.md:108`, `:117`). There is no dedicated prepare/incoming/outgoing workload for a small module graph, no repeated-scan measurement across sequential call-hierarchy requests and no p50/p95/p99 evidence that would satisfy the roadmap task.
- ADR-114 found no `import` or `export` occurrence in the 484 pinned `@strudel/reference@1.2.2` examples, and ADR-112 records that the pinned transpiler parses user code in script mode. No pinned corpus evidence establishes an import-based cross-file call-hierarchy workflow. The capability itself is already frozen as `callHierarchyProvider: true` (`docs/LSP_FEATURES.md:245`, `test/lsp/frozenBaselineContract.test.ts:26`), so no new capability is needed, but behaviour changes still require an ADR and contract evidence under ADR-073 and ADR-108.

Decision:

- **Fail the bounded cross-file call hierarchy gate. Do not implement or advertise cross-file call hierarchy in this task.** Keep call hierarchy document-local under ADR-073.
- Preserve current behaviour exactly: prepare resolves only verified functions in the requesting document; incoming and outgoing calls use only that document's resolved references and scopes; item tokens carry that document's URI, semantic version, symbol ID and name; stale or malformed tokens are rejected; and no item or range from another URI is returned.
- Use a uniform conservative fallback for any future cross-file work: syntax errors, stale or malformed tokens, unresolved or catalog-only calls, aliases, default or namespace imports, dynamic imports, re-exports, duplicate or conflicting bindings, non-relative or non-`.strudel` specifiers, unopened or unscanned contexts, truncated or incomplete scans, unreadable or oversized files, cancellation, mixed document versions, per-document declaration text mismatch and duplicate or overlapping edges produce no cross-file edge.
- Any later cross-file call-hierarchy proposal requires a separate ADR with: an explicit module-graph contract over verified import edges and exported declarations; verified declaration and imported-name ranges plus owner-function scope identity for every returned item; a distinct URI/version/symbol-ID/name token for each document that supplies an item; resolution through `workspaceContextsFor(token)` for unopened scanned files; cancellation checks during scanning, analysis and assembly; deterministic ordering, deduplication and overlap checks; LSP item-token consistency validation; stale multi-document token, alias, multi-importer, unopened-file, cancellation and repeated-scan tests; p50/p95/p99 evidence for prepare plus incoming/outgoing requests over a representative module graph; and an additive MINOR ADR under ADR-063 for any public contract change.
- Record the seventh Phase 30 task as complete with a written research recommendation. The remaining four Phase 30 tasks, all Phase 31 tasks and every exit criterion remain unchecked. Phase 30 is not accepted.

Rationale: cross-file call hierarchy is read-only, but it still claims a relationship graph. The existing provider can validate one snapshot and one symbol identity, while a cross-file graph needs independent snapshot identities, owner scopes and item tokens for every involved document. The transport resolves only open documents for incoming/outgoing requests, does not pass cancellation tokens, and has no repeated-scan evidence. Location facts from definition and references are not call edges. Failing the gate preserves correct document-local call hierarchy and useful read-only cross-file navigation until an explicit module-graph and performance contract exists.

Consequences:

- No LSP capability, trigger, configuration key, diagnostic code, severity, quick fix, semantic inference rule, metadata source version, parser, dependency, package version, tag, registry state or published release changes.
- Call hierarchy remains document-local with exact current-document declaration validation and stale token rejection. Cross-file definition and references remain the only read-only workspace navigation edges.
- `docs/ROADMAP.md`, `docs/LSP_FEATURES.md`, `docs/LANGUAGE_SPECIFICATION.md`, `docs/SEMANTIC_ENGINE.md`, `docs/TESTING_STRATEGY.md`, `CHANGELOG.md` and `test/releaseWorkflow.test.ts` record the research outcome and its limits.

## ADR-116 — Phase 30 workspace symbol relevance ranking gate

Status: accepted on 2026-11-29 as a research-only outcome for the eighth Phase 30 task. It includes one bounded PATCH-level correctness fix to an already-documented ordering contract; it does not authorize a relevance-ranking change, a new capability, a version, a tag or publication. It does not accept Phase 30, select `v1.1.0` as a released version, or change the frozen capability, configuration or diagnostic-code contracts.

Problem: determine whether relevance ranking should be added to `workspace/symbol` results. The roadmap task permits such a change only when it is deterministic, locale-independent and justified by editor-workload evidence before `docs/LSP_FEATURES.md` is revised.

Evidence:

- `provideWorkspaceSymbols()` applies a boolean case-insensitive subsequence filter, then sorted matched declarations by `name.localeCompare`, `uri.localeCompare`, a numeric offset and `containerName.localeCompare` before slicing to 500 results (`src/features/workspaceSymbols.ts:6-27`, `:61-81`). No score, prefix bonus, recency signal or current-file bias existed. Bounded file discovery already uses an explicit code-unit comparator (`src/lsp/workspaceFiles.ts:86-88`, `:130`, `:168`), so the workspace-symbol comparator did not satisfy the documented “locale-independent ordering” guarantee (`docs/LSP_FEATURES.md:140`) or the result-ordering intent of ADR-053 (`docs/DECISIONS.md:1010`).
- A new mixed-case and duplicate-name regression test failed against the host-locale comparator (`alpha` before `Zed`) and passed after replacing it with code-unit comparison. Existing tests pin subsequence matching, container flattening and the result limit, but no test had pinned locale-invariant result ordering (`test/features/workspaceSymbols.test.ts:29-99`).
- Editor smoke evidence exercises exactly eleven behaviours per client, including document symbols but no `workspace/symbol` query, result-order assertion or editor-workload measurement (`validation/client-smoke.json:18-50`, `smoke/vscode/test/runner.js:163-180`, `smoke/nvim/init.lua:167-180`). The advisory `workspace-symbols-scan` benchmark uses an empty query and measures discovery, parsing, analysis and collection latency only: 1.001/1.089/1.195 ms p50/p95/p99, with greater filesystem variance already recorded (`scripts/benchmark.mjs:414-421`, `docs/PERFORMANCE.md:108`, `:117`). No recorded workload, issue or fixture shows that useful symbols are lost to ordering or the 500-item cap.
- The `workspaceSymbolProvider` and `resolveSupport` contract is in the frozen v1 matrix (`docs/LSP_FEATURES.md:246`, `test/lsp/frozenBaselineContract.test.ts:28`). ADR-073 and ADR-108 still require an ADR and contract evidence for observable provider changes, while ADR-063 defines additive SemVer impact.

Decision:

- **Fail the relevance-ranking gate. Do not add relevance scoring, prefix bonuses, recency signals or result-selection changes.** Keep subsequence matching, opaque resolve tokens, the 500-result cap and the advertised capability unchanged.
- Correct the existing comparator in `src/features/workspaceSymbols.ts` from host-locale `localeCompare` to explicit code-unit comparison for name, URI and container name, retaining the numeric offset tie-break and stable ordering for exact ties. This is a PATCH-level correctness fix to the already-documented locale-independent ordering contract, not a ranking change.
- Use a uniform conservative fallback for any later ranking proposal: locale-dependent comparison, unstable ties, duplicate names across URIs, stale or missing ranges, invalid tokens, unreadable or truncated scans, cancellation and result-limit truncation produce no new relevance claim.
- Any later relevance-ranking proposal requires a separate ADR with an exact scoring formula and total deterministic order, code-unit tie-breakers independent of ICU locale, explicit 500-item truncation semantics, VS Code and Neovim before/after workload evidence, fixtures for exact/prefix/subsequence, case, Unicode, duplicate-name, container and limit cases, repeated-query p50/p95/p99 evidence, and an additive MINOR ADR under ADR-063 for any public contract change.
- Record the eighth Phase 30 task as complete with a written research recommendation. The remaining three Phase 30 tasks, all Phase 31 tasks and every exit criterion remain unchecked. Phase 30 is not accepted.

Rationale: workspace-symbol ordering is observable under the same advertised capability, so a ranking change could alter which results clients show without any evidence that it helps. The available benchmark measures scan latency for an empty query, not editor usefulness or result quality, and the editor smoke harness never issues a workspace-symbol request. The comparator fix is different: it repairs a documented determinism guarantee already promised in `docs/LSP_FEATURES.md` and intended by ADR-053, with a regression test that fails before the change. Failing the ranking gate preserves conservative behaviour while removing a host-locale dependency that was never an intended feature.

Consequences:

- No LSP capability, trigger, configuration key, diagnostic code, severity, quick fix, semantic inference rule, metadata source version, parser, dependency, package version, tag, registry state or published release changes.
- `docs/LSP_FEATURES.md` keeps its workspace-symbol policy: bounded on-demand discovery, relaxed subsequence matching, locale-independent ordering, opaque tokens and the 500-result cap. Mixed-case and Unicode ordering now matches that policy; lowercase fixtures and result selection are unchanged.
- `src/features/workspaceSymbols.ts` gains a local code-unit comparator, and `test/features/workspaceSymbols.test.ts` gains a regression that fails against host-locale comparison. No relevance score or client-specific behaviour is added.
- `docs/ROADMAP.md`, `docs/LSP_FEATURES.md`, `docs/TESTING_STRATEGY.md`, `CHANGELOG.md` and `test/releaseWorkflow.test.ts` record the research outcome and its limits.

Implementation note: `npm run check` passed strict TypeScript, ESLint, Prettier, TypeDoc and 246/246 tests on darwin-arm64 with Node `v26.8.2`; `npm run validate:corpus` passed all 484 pinned examples with 477 clean parses, seven parser gaps and zero invariant failures; `git diff --check` was clean. No corpus data, metadata source version, dependency, package version, tag, changelog release section, publication or registry mutation was changed.

## ADR-117 — Phase 30 mini-notation step semantic token gate

Status: accepted on 2026-11-29 as a research-only outcome for the ninth Phase 30 task. It does not accept Phase 30, select `v1.1.0` as a released version, authorize a version bump, tag or publication, or change the frozen capability, configuration, diagnostic-code or semantic-token legend contracts.

Problem: determine whether verified mini-notation step text for source-local keys and metadata-backed notes should receive semantic tokens. Any legend change must update the frozen contract, and no classification may infer unknown samples or runtime pitch.

Evidence:

- `provideSemanticTokens()` maps pinned mini-notation `number` tokens to `number` and a fixed operator set to `operator`; every other mini token, including ordinary `step`, returns no token (`src/features/semanticTokens.ts:36-60`, `:134-141`). The exact legend is six token types and two modifiers, pinned by `test/lsp/frozenBaselineContract.test.ts:34-41`, `test/server.test.ts:332-345` and `test/lsp/semanticTokenProtocol.test.ts:109-155`.
- Source-local literal `samples({...})` keys, explicitly injected catalog sample records and metadata-derived note names support completion and hover as exact lookups (`src/features/miniNotationCandidates.ts:29-33`, `:62-121`, `:123-154`, `:236-367`). They are not semantic symbols or new language token categories; the default database has no sample records and no note record kind (`docs/SEMANTIC_ENGINE.md:88`).
- The pinned mini lexer defines `step` and `number` plus operators, delimiters, whitespace and `unknown`, but no `note`, `sampleKey` or `parameter` category (`src/miniNotation/types.ts:5-25`). ADR-025 already limited mini semantic tokens to numbers and validated operators (`docs/DECISIONS.md:377-390`), and the current provider test omits sample-looking steps from token output (`test/features/semanticTokens.test.ts:18-43`).
- ADR-088 and ADR-113 block unknown-sample claims because no complete catalog exists and dynamic, computed, numeric and spread keys remain silent (`docs/DECISIONS.md:1825-1855`, `:2659-2686`). ADR-111 and the recovery AST block note pitch, value evaluation and runtime pattern semantics (`docs/DECISIONS.md:2592-2618`, `src/miniNotation/ast.ts:132-137`). The pinned runtime keeps non-numeric mini atoms as strings, so any pitch claim would be implementation behaviour rather than a static language fact.
- The editor smoke harness records eleven behaviours per client and does not measure whether users need step-token colours (`validation/client-smoke.json:18-50`, `smoke/vscode/test/runner.js`, `smoke/nvim/init.lua`). No fixture or report demonstrates a user-visible failure from leaving ordinary steps untokenized.

Decision:

- **Fail the verified mini-notation step token gate. Do not add step semantic tokens or a new legend entry in this task.**
- **Do not infer unknown sample identity or runtime pitch.** Keep ordinary step text, source-local keys and metadata-backed note names outside semantic-token output; preserve the current `number` and operator classification and the exact six-type/two-modifier legend.
- Use a uniform conservative fallback for later proposals: unknown or dynamic sample keys, unmatched names, scale-transformed pitch, substitution-based keys, unknown characters, stale ranges and incomplete input produce no step token or pitch claim.
- Any later step-token proposal requires a separate ADR with pinned evidence for a stable token category, editor-workload evidence, exact stale-validated source ranges, live-edit and incremental fixtures, explicit negative cases for unknown samples and pitch, repeated-request p50/p95/p99 evidence where relevant, and a frozen-contract update plus additive MINOR ADR under ADR-063 and ADR-082 for any legend or encoded-payload change.
- Record the ninth Phase 30 task as complete with a written research recommendation. The remaining two Phase 30 tasks, all Phase 31 tasks and every exit criterion remain unchecked. Phase 30 is not accepted.

Rationale: completion and hover can expose exact document or metadata facts without claiming what a mini step means at runtime. Semantic tokens are a public classification under a frozen legend, so tokenizing steps would change protocol payload meaning without evidence that it helps users. The available authority defines lexical operators and a note-name vocabulary, not stable step identity or pitch categories; the conservative fallback preserves existing behaviour and the standing unknown-sample and non-evaluation boundaries.

Consequences:

- No LSP capability, trigger, configuration key, diagnostic code, severity, quick fix, semantic inference rule, semantic-token legend or modifier, metadata source version, parser, dependency, package version, tag, registry state or published release changes.
- Source-local keys, injected sample records and metadata-backed note names remain completion/hover enrichment only. Numeric tokens and pinned operators keep their existing semantic-token classifications; no unknown sample or runtime pitch claim is added.
- `docs/ROADMAP.md`, `docs/LANGUAGE_SPECIFICATION.md`, `docs/SEMANTIC_ENGINE.md`, `docs/LSP_FEATURES.md`, `docs/TESTING_STRATEGY.md`, `CHANGELOG.md` and `test/releaseWorkflow.test.ts` record the research outcome and its limits.

Implementation note: `npm run check` passed strict TypeScript, ESLint, Prettier, TypeDoc and 247/247 tests on darwin-arm64 with Node `v26.8.2`; `npm run validate:corpus` passed all 484 pinned examples with 477 clean parses, seven parser gaps and zero invariant failures; `git diff --check` was clean. No corpus data, metadata source version, dependency, package version, tag, changelog release section, publication or registry mutation was changed.

## ADR-118 — Phase 30 inlay hint and resolve token enrichment gate

Status: accepted on 2026-11-29 as a research-only outcome for the tenth Phase 30 task. It does not accept Phase 30, select `v1.1.0` as a released version, authorize a version bump, tag or publication, or change the frozen capability, configuration, diagnostic-code or resolution contracts.

Problem: determine whether additional inlay-hint types or richer resolve-token enrichment are justified by sound inference or authoritative metadata while keeping hints opt-in and stale tokens inert.

Evidence:

- Inlay hints are disabled by default behind the single frozen `strudelLsp.inlayHints.enabled` boolean, emit only `InlayHintKind.Type` labels of `: <type>` for resolved variable, parameter, function and import references with known non-`Unknown` types, and carry no `data`, tooltip, text edit or resolve path (`src/configuration/inlayHints.ts:3-16`, `src/features/structural.ts:140-190`, `src/features/types.ts:206-214`, `src/server.ts:1200-1218`). The provider suppresses syntax-error documents, assignments, unresolved references and stale reference text; `inlayHintProvider: true` is exact-pinned (`test/lsp/frozenBaselineContract.test.ts:14-43`).
- Pinned metadata carries authoritative parameter names, optional/rest markers, return types and curated provenance (`src/languageDatabase/types.ts:19-27`, `src/languageDatabase/generated.ts:3-48`, `src/languageDatabase/manual.ts:3-31`). The semantic model stores references without a positional argument-to-parameter mapping, and signature help reconstructs active parameters on demand (`src/semantic/types.ts:80-89`, `src/features/signatureHelp.ts:72-80`, `:182-189`). Several high-frequency calls are deliberately uncurated, so call-site parameter-name hints would not be uniformly sound (`docs/DECISIONS.md:2563-2572`).
- Completion resolve enriches only pinned catalog candidates from a token bound to the current catalog version, record kind and name; stale, mismatched and malformed tokens return no enrichment. Workspace-symbol resolve is limited to the exact withheld `location.range` without file access or client-supplied paths (`src/features/resolve.ts:47-53`, `:94-161`, `src/features/types.ts:74-89`, `:178-184`). ADR-109 and ADR-110 deliberately kept generated-only signature details and provenance audit strings out of default presentation (`docs/DECISIONS.md:2524-2547`, `:2566-2572`).
- Numeric value, mini-step, active-pattern and runtime-state claims remain blocked by ADR-111, ADR-112, ADR-113, ADR-087 and ADR-117 (`docs/DECISIONS.md:1809-1821`, `:2592-2686`, `:2784-2806`). The inlay handler awaits one captured analysis task and does not currently expose cancellation, range filtering or a document-versioned token; expanding hint kinds would inherit those gaps and require an explicit contract rather than silent enrichment.
- VS Code and Neovim smoke evidence exercises eleven behaviours per client without an inlay-hint request or hint-density assertion, and no inlay-hint workload appears in the advisory p50/p95/p99 baseline (`validation/client-smoke.json:18-50`, `docs/PERFORMANCE.md:92-117`). No fixture or report demonstrates a user-visible failure from the current type-only policy.

Decision:

- **Fail the additional inlay-hint and resolve enrichment gate. Do not add new hint types or resolve-token enrichment in this task.**
- **Keep inlay hints opt-in, type-only and derived only from resolved symbols with known Strudel types.** Preserve the single enabled boolean, the reference-end position, the exact `: <type>` label and `InlayHintKind.Type` mapping.
- **Keep stale, mismatched and malformed tokens inert.** Completion resolve remains catalog-record-only and metadata-version validated; workspace-symbol resolve remains range-only; no inlay `data` or `inlayHint/resolve` capability is added.
- Use a uniform conservative fallback for later proposals: unknown or uncurated calls, spread/rest arguments, computed values, mini steps, active patterns, runtime state, syntax errors, stale text, malformed tokens and superseded analyses produce no new hint or enrichment claim.
- Any later proposal needs a separate ADR with exact argument or annotation ranges, source-text and version validation, cancellation and incremental live-edit fixtures, explicit negative cases for unknown values and tokens, VS Code and Neovim before/after workload evidence, repeated-request p50/p95/p99 evidence where relevant, and a frozen-contract or additive MINOR update under ADR-063 and ADR-082 for any observable provider, configuration, token or capability change.
- Record the tenth Phase 30 task as complete with a written research recommendation. The remaining one Phase 30 task, all Phase 31 tasks and every exit criterion remain unchecked. Phase 30 is not accepted.

Rationale: parameter names and return types exist as metadata facts, but emitting them as hints requires an exact mapping from source arguments to parameters that the semantic model does not provide, and enriching resolve responses with generated details or provenance would change deliberately frozen presentation. The existing opt-in type hints and opaque, version-checked resolve tokens already avoid unsupported claims. Without editor-workload evidence or a stale-safe contract, adding kinds or fields would increase visual density and public payload surface without a demonstrated benefit.

Consequences:

- No LSP capability, trigger, configuration key, diagnostic code, severity, quick fix, inlay-hint kind, resolve-token payload, semantic inference rule, metadata source version, parser, dependency, package version, tag, registry state or published release changes.
- Inlay hints remain opt-in and type-only; completion resolve remains limited to validated catalog-record facts, and workspace-symbol resolve remains limited to the exact current token range.
- `docs/ROADMAP.md`, `docs/LANGUAGE_SPECIFICATION.md`, `docs/SEMANTIC_ENGINE.md`, `docs/LSP_FEATURES.md`, `docs/TESTING_STRATEGY.md`, `CHANGELOG.md` and `test/releaseWorkflow.test.ts` record the research outcome and its limits.

Implementation note: `npm run check` passed strict TypeScript, ESLint, Prettier, TypeDoc and 248/248 tests on darwin-arm64 with Node `v26.8.2`; `npm run validate:corpus` passed all 484 pinned examples with 477 clean parses, seven parser gaps and zero invariant failures; `git diff --check` was clean. No corpus data, metadata source version, dependency, package version, tag, changelog release section, publication or registry mutation was changed.

## ADR-119 — Phase 30 causal diagnostic suppression and additional quick fixes gate

Status: accepted on 2026-11-29 as a research-only outcome for the eleventh Phase 30 task. It does not accept Phase 30, select `v1.1.0` as a released version, authorize a version bump, tag or publication, or change the frozen capability, configuration, diagnostic-code, severity or code-action contracts.

Problem: determine whether broader causal diagnostic suppression or additional quick fixes are justified by before/after fixtures proving no cascades and no stale-client edits.

Evidence:

- Diagnostics use seven frozen codes and five frozen severities. Outermost non-empty syntax-error nodes produce warnings; a syntax error anywhere in the document suppresses semantic and mini-notation findings. Unresolved call and method references produce informational diagnostics only on clean syntax, unresolved values and assignments stay silent, and mini-notation reports only four validated structural issues (`src/features/diagnostics.ts:12-53`, `:86-134`, `src/configuration/diagnostics.ts:5-15`, `test/lsp/frozenBaselineContract.test.ts:59-79`).
- Quick fixes are limited to those four mini structural issues: remove an empty group, remove an unmatched closer, replace a mismatched closer with the expected closer, and remove a redundant separator. `provideQuickFixes()` recomputes diagnostics from the current feature context and ignores client-supplied diagnostic arrays; the stdio handler reads only the requested range and maps one deterministic single-document edit (`src/features/diagnostics.ts:55-84`, `src/features/codeActions.ts:14-39`, `src/server.ts:914-939`). Only `quickfix`, `refactor.inline` and `refactor.extract` are advertised, with `resolveProvider: false` (`test/lsp/frozenBaselineContract.test.ts:17-20`).
- Suppression of other live-coding states is deliberate: ADR-088 leaves unknown samples silent without a complete versioned catalog, ADR-091 rejects additional malformed mini diagnostics without stable ranges and live-edit suppression, ADR-112 rejects unresolved-value diagnostics in an open runtime name world, and ADR-113 keeps computed, numeric, spread and incomplete sample keys silent (`docs/DECISIONS.md:1825-1855`, `:1918-1946`, `:2623-2689`).
- The only plausible new suppression candidate is suppressing `unknown-pattern-method` when the receiver type is `Unknown`, because a non-`Pattern` receiver skips catalog method resolution and can produce a downstream method diagnostic after an unresolved root cause (`src/semantic/statementAnalyzer.ts:768-788`, `src/features/diagnostics.ts:42-50`). It still lacks before/after fixtures, and suppressing a clean-syntax finding would change reporting rather than only repair an incomplete-edit cascade; ADR-063 requires an explicit correctness-fix or additive-MINOR decision before that contract changes.
- Existing tests cover the four exact edits, non-actionable cases, configuration suppression, clean and incomplete diagnostics, pull-diagnostic cancellation and rapid-edit semantic stability, but no test records diagnostics before an edit, applies the returned edit, reanalyses and asserts no cascade. No test supplies a stale client diagnostic that would authorize an unsafe edit, races a code action with superseded versions, combines a syntax error with an otherwise actionable mini issue, validates a quick-fix range against current text, or cancels `textDocument/codeAction` (`test/features/codeActions.test.ts:20-78`, `test/server.test.ts:775-809`, `test/lsp/pullDiagnosticsContract.test.ts:69-226`). No editor-workload evidence demonstrates a need for additional fix kinds.

Decision:

- **Fail the causal diagnostic suppression and additional quick fixes gate. Do not add diagnostic codes, severities or quick fixes in this task.**
- **Keep the seven diagnostic codes, five severities and three code-action kinds unchanged.** The four actionable mini issues and their exact edits remain the complete quick-fix surface; syntax errors, unknown names and incomplete live-coding states remain unfixed.
- **Keep suppression and fixes derived only from fresh current-snapshot diagnostics; no client-supplied diagnostic array or stale range can authorize an edit.** Treat unverified ranges, superseded analyses and client diagnostic arrays as refusal cases for any later rule.
- Use a uniform conservative fallback for later proposals: unknown or runtime-injected names, computed sample keys, ambiguous parser locations, incomplete input, syntax errors, stale ranges and cancelled requests produce no new diagnostic, suppression or fix claim.
- Any later proposal needs a separate ADR with before/after diagnostics fixtures for every changed case, explicit stale-client-diagnostic and rapid-version-supersession fixtures, source-text range revalidation, syntax-error and incomplete-input negative cases, cancellation coverage, no-cascade assertions, and an ADR-063 frozen-contract or additive-MINOR update under ADR-082 for any diagnostic-code, severity, configuration, code-action-kind or capability change.
- Record the eleventh Phase 30 task as complete with a written research recommendation. All eleven Phase 30 tasks are checked; all five Phase 30 exit criteria, all Phase 31 tasks and every exit criterion remain unchecked. Phase 30 is not accepted.

Rationale: the current coarse suppression already prevents speculative conclusions from parser errors and incomplete mini input, while fixes are derived only from fresh diagnostics and a strict four-case contract. Broadening either surface would change user-visible reporting or return edits without the before/after and stale-client evidence required by the roadmap. The `Unknown`-receiver method suppression is plausible but not ready: it needs causal fixtures and an explicit decision on whether changing a clean-syntax finding is a correctness fix under ADR-063.

Consequences:

- No LSP capability, trigger, configuration key, diagnostic code, severity, quick fix, code-action kind, semantic inference rule, metadata source version, parser, dependency, package version, tag, registry state or published release changes.
- Diagnostic suppression and quick fixes keep their existing behavior; no client diagnostic array, stale range, speculative sample or runtime value becomes an edit or diagnostic claim.
- `docs/ROADMAP.md`, `docs/LANGUAGE_SPECIFICATION.md`, `docs/SEMANTIC_ENGINE.md`, `docs/LSP_FEATURES.md`, `docs/TESTING_STRATEGY.md`, `CHANGELOG.md` and `test/releaseWorkflow.test.ts` record the research outcome and its limits.

Implementation note: `npm run check` passed strict TypeScript, ESLint, Prettier, TypeDoc and 249/249 tests on darwin-arm64 with Node `v26.8.2`; `npm run validate:corpus` passed all 484 pinned examples with 477 clean parses, seven parser gaps and zero invariant failures; `git diff --check` was clean. No corpus data, metadata source version, dependency, package version, tag, changelog release section, publication or registry mutation was changed.

## ADR-120 — Phase 30 exit-criteria verification

Status: accepted on 2026-11-29 as a Phase 30 exit-criteria verification. ADR-120 verifies all five Phase 30 exit criteria in `docs/ROADMAP.md` and records them complete. It does not accept Phase 30, does not select `v1.1.0` as a released version, does not authorize a version bump, tag or publication, and does not create a tag, add a changelog release section, publish, mutate the registry or authorize Phase 31 release actions. All frozen capability, configuration, diagnostic-code, mini-notation issue-code, semantic-token legend, metadata, parser and package contracts remain unchanged.

Problem: confirm that the eleven completed Phase 30 tasks satisfy the phase exit criteria before any Phase 31 task or release preparation is treated as authorized.

Evidence:

- Criterion 1 — semantic evidence and fallback: ADR-109 records pinned JSDoc optional/rest flags, generated-signature precedence and a generated-to-flat fallback for empty or degenerate metadata; ADR-110 records pinned official source and documentation for 18 curated signatures, per-signature provenance and a generated or flat fallback for uncurated calls (`docs/DECISIONS.md:2526-2537`, `:2560-2582`; `src/languageDatabase/generated.ts:3-48`; `src/languageDatabase/manual.ts:21-366`). These tasks add metadata-derived presentation rather than new runtime claims; malformed or incomplete call sites continue through the existing signature-help provider's conservative behavior (`src/features/signatureHelp.ts:227-245`, `:283-289`). ADR-111 through ADR-119 each record authoritative evidence, a written conservative fallback and explicit silence for malformed, incomplete, stale or cancelled input (`docs/DECISIONS.md:2596-2611`, `:2631-2647`, `:2667-2679`, `:2697-2711`, `:2729-2742`, `:2760-2771`, `:2792-2804`, `:2824-2837`, `:2857-2870`).
- Criterion 2 — bounded cross-file contexts: workspace discovery remains an on-demand 500-file, 1 MB, depth-12 bounded scan of open documents and scanned files with symlink, traversal and cancellation guards; `workspaceNavigation` performs no filesystem access of its own and folder changes only update URI sets (`src/lsp/workspaceFiles.ts:48-50`, `:109-168`; `src/server.ts:610-662`, `:417-483`; `src/lsp/workspaceNavigation.ts:180-201`). ADR-114 and ADR-115 reject cross-file rename and cross-file call hierarchy rather than widening these contexts; the Phase 30 diff does not touch `src/server.ts`, `src/lsp/*`, workspace configuration or dependencies (`docs/DECISIONS.md:2697-2711`, `:2729-2742`; `test/lsp/workspaceFiles.test.ts:135-218`).
- Criterion 3 — no unsafe multi-file edits: no multi-file edit mechanism was introduced, so this criterion is satisfied by refusal rather than by a positive implementation. ADR-114 keeps rename document-scoped because the multi-file safety gate fails; rename edits carry no URI, are validated against current document text and are mapped to a single document in the transport (`docs/DECISIONS.md:2707-2710`; `src/features/types.ts:148-150`; `src/features/rename.ts:102-122`; `src/server.ts:364-373`). Code actions and refactorings are likewise single-document and ADR-119 adds no new fix (`src/features/codeActions.ts:19-39`; `src/features/refactorings.ts:178-261`; `docs/DECISIONS.md:2865-2868`). No determinism, cancellation or per-URI stale-text claim is made for a multi-file edit that does not exist.
- Criterion 4 — frozen contracts: every Phase 30 ADR is accepted and states that capability, configuration and diagnostic-code contracts remain unchanged (`docs/DECISIONS.md:2520`, `:2554`, `:2590`, `:2625`, `:2661`, `:2691`, `:2723`, `:2754`, `:2786`, `:2818`, `:2851`). `test/lsp/frozenBaselineContract.test.ts` is byte-identical to the pre-Phase-30 baseline and pins the capability matrix, unsupported providers, seven diagnostic codes, five severities and settings schema (`:14-105`, `:159-163`). ADR-116's comparator correction is a bounded PATCH to an already-documented locale-independent ordering contract with a regression test, not a ranking capability or contract change; ADR-109/110 presentation changes were made under accepted ADRs with corresponding tests (`docs/DECISIONS.md:2767-2779`; `test/features/workspaceSymbols.test.ts:79-96`; `docs/TESTING_STRATEGY.md:1052-1075`).
- Criterion 5 — research outcomes: ADR-111 through ADR-119 each end with a written recommendation and future-proposal gate, and each status explicitly disclaims capability, diagnostic or configuration changes. The frozen matrix is unchanged, the CHANGELOG records each as a research-only gate under `Changed`, and no rejected candidate is reopened or advertised (`docs/DECISIONS.md:2590`, `:2625`, `:2661`, `:2691`, `:2723`, `:2754`, `:2786`, `:2818`, `:2851`; `docs/LSP_FEATURES.md:50`, `:57`; `CHANGELOG.md:30-38`; `test/lsp/frozenBaselineContract.test.ts:14-43`).

Decision:

- **Verify all five Phase 30 exit criteria as complete and check them in `docs/ROADMAP.md`.** Criterion 3 is verified by refusal: no multi-file edit exists, so no unsafe multi-file edit claim or edit is introduced.
- **Do not accept Phase 30.** This ADR is verification evidence only. It does not relabel the phase accepted, does not select `v1.1.0` as a released version, and does not authorize a version bump, tag or publication, add a changelog release section, mutate the registry or authorize a Phase 31 release action.
- Keep Phase 31 tasks and exit criteria unchecked. Any later acceptance needs its own explicit acceptance ADR following the ADR-100 and ADR-107 precedent.
- Keep point-in-time ADR statements, `docs/ROADMAP_ARCHIVE.md` and published release evidence immutable; update only current-state roadmap, feature, testing-strategy and changelog wording.
- Record no source, capability, configuration, diagnostic-code, metadata source version, parser, dependency, package version or release change.

Rationale: the eleven Phase 30 tasks produced two accepted metadata/presentation additions, one bounded ordering correction and eight written research gates. Their combined evidence satisfies the phase's safety and documentation criteria without requiring an unimplemented multi-file edit contract. Recording the criteria as verified preserves the distinction between a completed task set, a verified gate set and explicit phase acceptance.

Consequences:

- All eleven Phase 30 tasks and all five Phase 30 exit criteria are checked; Phase 30 remains unaccepted and Phase 31 remains unchecked.
- No multi-file edit, persistent workspace index, file watcher, capability, diagnostic code, severity, quick fix, semantic-token legend, configuration key or published release is added.
- `docs/ROADMAP.md`, `docs/LSP_FEATURES.md`, `docs/TESTING_STRATEGY.md`, `CHANGELOG.md` and `test/releaseWorkflow.test.ts` record the verification outcome and the unchanged release boundary.

Implementation note: `npm run check` passed strict TypeScript, ESLint, Prettier, TypeDoc and 250/250 tests on darwin-arm64 with Node `v26.8.2`; `npm run validate:corpus` passed all 484 pinned examples with 477 clean parses, seven parser gaps and zero invariant failures; `git diff --check` was clean. No corpus data, metadata source version, dependency, package version, tag, changelog release section, publication or registry mutation was changed.

## ADR-121 — Phase 31 multi-snapshot metadata design spike

Status: accepted on 2026-11-29 as a design-only outcome for the first Phase 31 task. It does not accept Phase 31, does not expose a compatibility setting, does not change the frozen capability or configuration contracts, does not regenerate metadata, does not change a source pin, parser, dependency, package version or changelog release section, does not create a tag, publish, mutate a registry, or authorize another phase or release action.

Problem: the language database already accepts additional `LanguageVersionData` inputs and an explicit `defaultVersion`, but the server constructs one default database and all feature providers call `getSnapshot()` without a version. Before any user-visible Strudel version selection is exposed, the project needs a stable snapshot identity, complete provenance, a narrow compatibility-setting shape, a documented selection scope and explicit fallback rules.

Evidence:

- `LanguageDatabaseOptions` accepts `versions` and `defaultVersion`; `LanguageDatabase` exposes `listVersions()` and version-qualified lookups; `createLanguageDatabase()` rejects duplicate generated IDs and unknown versions. This is a programmatic capability only (`src/languageDatabase/types.ts:118-130`, `src/languageDatabase/database.ts:217-258`).
- `GeneratedMetadataSnapshot` records `schemaVersion`, `id`, `strudelVersion` and four authoritative `MetadataSource` entries with package name, version, tarball, integrity, licence, repository and role. The generator verifies those pins and writes the committed snapshot (`src/languageDatabase/types.ts:9-17`, `:53-59`, `src/languageDatabase/generated.ts:3-48`, `scripts/generate-metadata.mjs:282-318`).
- `ManualSemanticSnapshot` has a schema version and long-name-keyed entries with evidence and per-signature provenance, but no version or revision field; runtime facts are optional. The present `catalogVersion` combines `generated.id` with a hash of manual, runtime and selected alias inputs, not a digest of the complete generated content (`src/languageDatabase/types.ts:61-72`, `:106-116`, `src/languageDatabase/database.ts:126-156`).
- `src/server.ts` creates one default database and catalog at startup; completion, resolve tokens and workspace symbols read the unqualified default snapshot version (`src/server.ts:158-159`, `src/features/completion.ts:196`, `src/features/resolve.ts:51`, `src/features/workspaceSymbols.ts:40`).
- The frozen configuration surface contains diagnostics and inlay hints only. `src/configuration/index.ts` exports no compatibility parser, and the frozen baseline deliberately includes an ignored `strudelVersion` key to prove that no such setting is accepted (`src/configuration/index.ts:1-15`, `test/lsp/frozenBaselineContract.test.ts:107-157`). ADR-065 states that version selection is unexposed and that `@strudel/reference@1.2.2` is provenance for the single supported `1.2.6` language snapshot, not a second supported language version.

Decision:

- **Define an opaque internal `SnapshotDescriptor` for future versions.** It carries `schemaVersion`, the exact public `languageVersion`, a `snapshotId` digest, complete source pins, a manual-overlay revision and an optional runtime-extraction revision. `snapshotId` is derived from a canonical, deterministic serialization of the full generated symbols and sources, manual entries and provenance, and runtime entries, with stable ordering and no machine-specific fields. It is not a user-facing setting value.
- **Keep public version identity narrow.** `languageVersion` is an exact registered Strudel version, such as `1.2.6`. The registry must reject duplicate active public versions before serving requests; two internal snapshots for the same language version cannot both be selectable. Future completion, resolve and workspace-symbol version tokens must include the selected snapshot identity rather than relying only on the older `catalogVersion` input set.
- **Make provenance per snapshot.** Generated sources keep their pinned package version, tarball, integrity, licence, repository and role. Manual entries are pinned to a language-version-specific overlay with a revision digest; each entry keeps its evidence and each curated signature keeps its source provenance. Curated facts from one language version are never silently reused for another. Runtime facts require a recorded extraction source or extractor version, and absent extraction yields no runtime-only records. A future snapshot bundle with incomplete or unverifiable provenance is unusable rather than partially merged.
- **Design, but do not expose, this setting shape:** `strudelLsp.compatibility.strudelVersion` with value `auto` or an exact registered `languageVersion`. The default is `auto`. Ranges, tags, paths, URLs, arbitrary snapshot digests and unknown keys are invalid and ignored. No diagnostic code, capability, trigger character or internal engine setting is introduced.
- **Use workspace-first selection with bounded per-document automation.** An explicit, supported workspace setting wins for every document. Under `auto`, the server may derive a per-document selection only from an exact, unambiguous Strudel pin in the nearest authoritative project manifest within the existing bounded workspace roots; it must not infer a version from arbitrary source text or files outside those roots. An absent, unsupported or ambiguous declaration falls back to the default snapshot. Resolved selection is immutable for a semantic snapshot and for each in-flight request; configuration changes re-resolve open documents, invalidate versioned tokens and reanalyse with the new snapshot. Cross-file providers combine only documents resolved to the same snapshot; a mismatched document is treated as unresolved, never as a reason to query another snapshot.
- **Apply ordered fallbacks.** First use an explicit supported workspace setting; then use an unambiguous per-document manifest pin under `auto`; then use the default registered snapshot. Within one snapshot, curated signatures take precedence over generated signatures, generated signatures over flat generated parameters, and flat parameters over no signature. A missing record stays missing; runtime facts are used only with valid provenance. If a selected snapshot cannot be validated, use the default snapshot only if it is valid; if the default is also invalid, return no metadata-derived claim. Never mix records, signatures or provenance across snapshots.
- Record the first Phase 31 task as complete with a written recommendation. No setting is present in `src/configuration`, the frozen capability matrix or the published contract. The remaining Phase 31 tasks and all Phase 31 exit criteria remain unchecked, and Phase 31 is not accepted.

Rationale: the existing version-parameter API proves that snapshots can be separated, but it does not make a version safe to expose. A content-derived identity prevents stale tokens after regeneration, per-snapshot provenance prevents curated or runtime claims from leaking across versions, and a narrow exact-version setting avoids ranges and paths that cannot be reproduced offline. Workspace-first selection respects the LSP configuration model, while bounded per-document automation handles real projects only from authoritative manifests. Ordered refusal fallbacks preserve live-coding resilience without inventing cross-version facts.

Consequences:

- ADR-121 is design and documentation only. No source behavior, generated metadata, metadata source version, parser pin, dependency, package version, tag, changelog release section, registry state or published release changes.
- `strudelLsp.compatibility.strudelVersion` remains unexposed. A later implementation needs its own accepted ADR with configuration-parser and contract tests, documentation, token-invalidation tests and the ADR-063 contract classification before the setting may be advertised.
- `docs/PROJECT_SPEC.md` and `docs/ARCHITECTURE.md` point to the design; `docs/ROADMAP.md`, `docs/LSP_FEATURES.md`, `docs/TESTING_STRATEGY.md`, `CHANGELOG.md` and `test/releaseWorkflow.test.ts` pin the task outcome and release boundary.
- `test/lsp/frozenBaselineContract.test.ts` remains unchanged; diagnostics and inlay hints remain the only accepted settings.

Recommendation: proceed only with the documented design. Keep the default `1.2.6` snapshot and the current single-database server behavior until a separate implementation ADR supplies full snapshot descriptors, version-aware request contexts, cross-version-negative tests and an explicit additive-MINOR configuration decision.

Implementation note: `npm run check` passed strict TypeScript, ESLint, Prettier, TypeDoc and 251/251 tests on darwin-arm64 with Node `v26.8.2`; `npm run validate:corpus` passed all 484 pinned examples with 477 clean parses, seven parser gaps and zero invariant failures; `git diff --check` was clean. No corpus data, metadata source version, dependency, package version, tag, changelog release section, publication or registry mutation was changed.

## ADR-122 — Upstream parser-gap revisit (tree-sitter-strudel 2.0.3)

Status: accepted on 2026-11-29 as the second Phase 31 investigation task. It does not accept Phase 31, select `v1.1.0` as a release, bump the package version, create a tag, publish, mutate a registry or authorize another phase. It does not vendor, patch or copy the grammar, generated parser or bindings, does not add a compatibility setting, capability, trigger, diagnostic code, metadata snapshot or local parser workaround, and does not change the published Strudel language snapshot.

Problem: ADR-065 formally accepted two observed grammar gaps for the pinned `tree-sitter-strudel@2.0.2` snapshot: `%` modulo in JavaScript expressions and `//` inside quoted strings. Phase 31 allowed revisiting them only after an upstream release fixed them, followed by parser, corpus and compatibility revalidation without copying parser source into this repository.

Evidence:

- The npm registry records `tree-sitter-strudel@2.0.3` as published at `2026-11-28T18:57:28.502Z`; it is the only release after `2.0.2` and is `dist-tags.latest`. The package declares `AGPL-3.0-only`, `tree-sitter ^0.25.0`, tarball `https://registry.npmjs.org/tree-sitter-strudel/-/tree-sitter-strudel-2.0.3.tgz`, integrity `sha512-DFqwb3hJz3JpHqfJ20fxvIVzS3zwUbvrGceeOLT7ZSzRMfqCX8ltVkNcobUE6PfB+n8VNxCWdCJXfowB/3fhYQ==` and shasum `e8dc72afc884a35a032ecd4f8a4af0cbe4a4d5e4` (<https://registry.npmjs.org/tree-sitter-strudel>). The bundled `LICENSE` remains AGPL-3.0 and prebuilds remain available for all six previously checked platform targets.
- The upstream [2.0.3 changelog](https://github.com/PedroZappa/tree-sitter-strdl/blob/v2.0.3/CHANGELOG.md) records that string and template character tokens now take lexical precedence over comment markers while `${...}` substitutions still parse. The [upstream corpus](https://github.com/PedroZappa/tree-sitter-strdl/blob/v2.0.3/test/corpus/comments.txt) contains clean `//`, `/* ... */` and template-substitution cases. The [v2.0.3 coverage matrix](https://github.com/PedroZappa/tree-sitter-strdl/blob/v2.0.3/docs/syntax-coverage-matrix.md) still places `%` under intentionally deferred syntax and records M27 nullish coalescing as missing.
- Local minimal cases against the installed adapter parse quoted URLs and templates containing `//` and `/*` without error or comment nodes, while `const x = 5 % 2;` and `const y = value ?? 1;` still produce error nodes. The stable `SyntaxKind` node set consumed by `src/syntax/kinds.ts` did not change.
- `scripts/validate-corpus.mjs` was deliberately updated and the report regenerated from the unchanged pinned `@strudel/reference@1.2.2` corpus. The current report records 484 examples, 482 clean parses and two remaining parser gaps. Five of the seven 2.0.2 corpus gaps now parse cleanly: `chop`, `loopAt`, `loopAtCps`, `fit` and `samples`. `filterHaps` exposes `%` modulo; `register` isolates `??` nullish coalescing, which the earlier grouped ADR-065 classification did not distinguish. Semantic analysis still completes for both with in-bounds ranges.
- `test/parser/syntaxAdapter.test.ts` now pins clean literal parsing and the two remaining upstream operator gaps. `test/compatibilityPolicy.test.ts` and `test/releaseWorkflow.test.ts` pin the exact parser, regenerated corpus counts, ADR-122 outcome and release boundary.

Decision:

- Pin `tree-sitter-strudel@2.0.3` exactly in `package.json` and `package-lock.json`, keeping `tree-sitter@0.25.1`. The grammar remains a versioned npm dependency; no grammar source, generated parser, binding, patch or local workaround enters this repository.
- Treat the `//`-inside-strings upstream gap as closed. Keep `%` modulo and `??` nullish coalescing as upstream parser gaps. ADR-065 remains the historical acceptance record for 2.0.2 and is not rewritten; ADR-122 records the changed evidence under the new pin.
- Do not change diagnostics, quick fixes, completion, hover, capabilities, triggers, settings, generated metadata, metadata source versions, the default `1.2.6` language snapshot, package version or release state. No new claim is made about `%` or `??` beyond conservative parse recovery.
- Record the second Phase 31 task complete. The remaining Phase 31 tasks and all five Phase 31 exit criteria remain unchecked, Phase 30 remains unaccepted, Phase 31 remains authorized but unaccepted, and no `v1.1.0` release is authorized.

Rationale: the upstream patch release provides direct, versioned evidence for the string-comment fix and preserves both the runtime peer range and licence basis. Regenerating the corpus rather than hand-editing it keeps provenance aligned with the installed parser. Records that remain unsupported are kept as upstream gaps rather than becoming new diagnostics or semantic claims, consistent with the live-coding policy in `AGENTS.md`.

Consequences:

- `docs/PARSER_INTEGRATION.md`, `docs/PROJECT_SPEC.md`, `README.md`, `docs/LSP_FEATURES.md`, `docs/PERFORMANCE.md`, `docs/TESTING_STRATEGY.md`, `validation/README.md`, `docs/ROADMAP.md` and `CHANGELOG.md` distinguish current 2.0.3 evidence from historical 2.0.2 evidence. Published release notes and earlier changelog sections remain point-in-time records.
- Contract-level SemVer selection for the next published server version is not authorized here. This change is recorded as a pinned dependency and parser-correctness update, not a release.
- The committed benchmark baseline remains a historical linux-x64 measurement generated with 2.0.2. A 2.0.3 regression check was run against it; no baseline was silently repointed.

Recommendation: keep `tree-sitter-strudel@2.0.3` and the conservative `%`/`??` behavior. Revisit either remaining gap only after a released upstream version provides direct grammar, corpus or changelog evidence for that construct, then repeat the parser suite, deliberate corpus regeneration, compatibility checks and benchmark regression check under a new ADR.

Implementation note: `npm run test:parser` passed the dedicated parser suite; `npm run validate:corpus` passed 484 examples with 482 clean parses, two parser gaps and zero invariant failures; `npm run benchmark:check` kept all 20 baseline workloads within thresholds and reported two advisory workloads, including `parse-small` at 0.158/0.182/0.195 ms and `parse-analyze-real-corpus` at 2.246/2.337/4.882 ms p50/p95/p99 on darwin-arm64 with Node `v26.8.2`; `npm run verify:package` and `npm run verify:consumer` passed both install modes and installed parser prebuild checks; `npm run check` passed strict TypeScript, ESLint, Prettier, TypeDoc and 255/255 tests; `git diff --check` was clean. No metadata source version, Strudel snapshot, server version, tag, changelog release section, publication or registry mutation was changed.

## ADR-123 — Advisory platform evidence for remaining prebuild targets

Status: accepted on 2026-11-29 as the third Phase 31 investigation task. It records advisory observed evidence only. It does not accept Phase 31, select `v1.1.0` as a release, bump the package version, create a tag, publish, mutate a registry or authorize another phase. It does not expand the supported matrix in ADR-035 or ADR-065, expose a compatibility setting, add a capability, diagnostic code, metadata snapshot or parser workaround, or change the pinned parser, Strudel snapshot, package contents or release state.

Problem: ADR-035 records Linux arm64, macOS x64 and Windows arm64 as best-effort parser prebuild targets because they had not been observed with the installed package. Phase 31 asks for best-effort observed evidence before any later support-matrix expansion, explicitly without treating advisory results as a support claim. ADR-108 authorizes the investigation but excludes workflow changes by default.

Evidence:

- GitHub's hosted-runner reference names `ubuntu-24.04-arm`, `macos-15-intel` and `windows-11-arm` as the Linux arm64, macOS x64 and Windows arm64 labels (<https://docs.github.com/en/actions/reference/runners/github-hosted-runners>). The installed `tree-sitter-strudel@2.0.3` package contains `linux-arm64`, `darwin-x64` and `win32-arm64` prebuilds in addition to the three supported targets.
- The user explicitly approved adding a manual-dispatch-only workflow after being told that ADR-108 excludes workflow changes. `.github/workflows/platform-advisory.yml` therefore runs only on `workflow_dispatch`, uses `continue-on-error: true`, crosses the three target runners with Node 24 and 26, builds the package and runs `npm run verify:package`. `.github/workflows/compatibility.yml` remains the unchanged six-job required matrix from ADR-036 and ADR-078.
- The first dispatch, <https://github.com/PedroZappa/strudel-lsp-server/actions/runs/46290811759>, used an `include`-only matrix and produced only the two Windows arm64 jobs; both passed. The matrix was corrected to explicit `os` and `node-version` axes and the final advisory run on commit `67f4695` was <https://github.com/PedroZappa/strudel-lsp-server/actions/runs/46291240907>.
- All six final jobs passed. Each packed the same 174-file `strudel-lsp-server-1.0.0.tgz`, installed it offline with and without scripts, loaded the native parser prebuild with an actual parse, and completed the installed stdio initialize/shutdown handshake. The detected environments were: `linux-arm64` with Node `v24.22.3`/npm `11.19.1` and Node `v26.13.1`/npm `11.20.0`; `darwin-x64` with Node `v24.19.0`/npm `11.17.0` and Node `v26.13.1`/npm `11.20.0`; and `win32-arm64` with Node `v24.22.3`/npm `11.19.1` and Node `v26.13.1`/npm `11.20.0`. The macOS Node 24 patch differs from the other runners but remains within the declared Node 24 and npm 11 ranges.
- `test/compatibilityPolicy.test.ts` pins the advisory workflow's manual trigger, target matrix, advisory failure policy and unchanged required matrix. `test/releaseWorkflow.test.ts` pins ADR-123, the checked roadmap task, documentation updates and unchanged release state.

Decision:

- **Record the third Phase 31 task complete with advisory observed evidence.** Linux arm64, macOS x64 and Windows arm64 now have passing package-install, parser-binding and stdio evidence on both supported Node majors.
- **Keep the supported matrix unchanged.** ADR-035 and ADR-065 continue to claim Linux x64 with glibc, macOS arm64 and Windows x64 only. The three observed targets remain best-effort until a later ADR explicitly accepts them and updates the required CI matrix, documentation and SemVer boundary.
- **Keep the advisory workflow outside required CI.** It is manual-dispatch only and advisory by job policy; no push or pull-request trigger, no blocking gate and no change to `.github/workflows/compatibility.yml`. This is the narrow workflow exception expressly approved for this task, not authority for release or support changes.
- Record no capability, trigger, configuration, diagnostic code, metadata, parser pin, server version, tag, changelog release section or registry change. Phase 30 remains unaccepted, Phase 31 remains authorized but unaccepted, and no `v1.1.0` release is authorized.

Rationale: actual observed installs on the remaining prebuild targets are substantially stronger than static prebuild inspection, but a manually dispatched advisory matrix is not the same promise as a required support matrix. Keeping the support claim unchanged respects ADR-035, ADR-065 and the SemVer rules in ADR-063 while giving a later support decision concrete evidence.

Consequences:

- `docs/PROJECT_SPEC.md`, `README.md`, `docs/LSP_FEATURES.md`, `docs/TESTING_STRATEGY.md`, `docs/ROADMAP.md`, `CHANGELOG.md` and the compatibility/release contract tests distinguish advisory evidence from supported status.
- Expanding the support matrix still requires an explicit ADR, a blocking CI matrix change under ADR-078 and a deliberate SemVer classification under ADR-063.
- The first incomplete dispatch and the corrected six-job run remain point-in-time GitHub Actions records; neither is rewritten.

Recommendation: do not expand the supported matrix solely from this advisory evidence. If support expansion is desired, accept it in a new ADR that updates the required compatibility workflow, README and frozen baseline together, then verify the exact release candidate.

Implementation note: the advisory workflow was committed as `f836bff` and corrected as `67f4695`; neither commit changes source, dependencies, metadata, package version or release state. `npm run check` passed strict TypeScript, ESLint, Prettier, TypeDoc and 257/257 tests on darwin-arm64 with Node `v26.8.2`; `git diff --check` was clean. Corpus and benchmark suites were not rerun because this decision changes workflow, documentation and contract-test records only. No tag, changelog release section, publication or registry mutation was performed.

## ADR-124 — Node-compatible runtime fact extraction research

Status: accepted on 2026-11-29 as the fourth Phase 31 investigation task. It is research-only. It does not accept Phase 31, select `v1.1.0` as a release, bump the package version, create a tag, publish, mutate a registry or authorize another phase. It adds no extractor implementation, runtime import, generated metadata, dependency, workflow, capability, configuration key, diagnostic code, parser change, metadata source version or Strudel snapshot.

Problem: ADR-014 recorded that direct Node ESM imports of the pinned `@strudel/core`, `@strudel/mini` and `@strudel/transpiler` packages fail because their transitive `@kabelsalat/web@0.4.1` package resolves to a browser IIFE without Node-discoverable named exports. ADR-019 keeps runtime-derived entries optional and does not import them in the server. Phase 31 asks for a Node-compatible path that reads authoritative Strudel facts without duplicating definitions or depending on that browser-IIFE packaging.

Evidence:

- The Strudel packages are pinned as dev dependencies: `@strudel/core@1.2.6`, `@strudel/mini@1.2.6`, `@strudel/transpiler@1.2.6` and `@strudel/reference@1.2.2`. `scripts/generate-metadata.mjs` already validates their versions, tarball integrity, AGPL-3.0-or-later licence and Codeberg repository provenance before generating the committed snapshot. The transitive `@kabelsalat/web@0.4.1` lock entry has integrity `sha512-ASkFhePJLx3GjadYOueI7sHKXBbRPk/a1pfslFeQNI9gU7yZq/KrnkmOmLrgrtixAsy7gyi1vWqkmRRvH3Ki6w==`.
- Installed `@kabelsalat/web@0.4.1/package.json` declares `"module": "dist/index.mjs"` and `"main": "dist/index.js"` with no `exports` map. Node resolves the bare package specifier through `main`; `dist/index.js` begins with `var kabelsalat=function(l){"use strict";...}` and has no named exports. `dist/index.mjs` is a separate ES module bundle with 123 named exports, including `SalatRepl`. `@strudel/core@1.2.6/dist/index.mjs:2` imports `{ SalatRepl }` from the bare specifier.
- On darwin-arm64 with Node `v26.8.2`, direct `await import('@strudel/core')`, `await import('@strudel/mini')` and `await import('@strudel/transpiler')` each failed with `SyntaxError: The requested module '@kabelsalat/web' does not provide an export named 'SalatRepl'`. Direct import of `@kabelsalat/web/dist/index.mjs` succeeded.
- Node's [`module.registerHooks()`](https://nodejs.org/api/module.html#moduleregisterhooksoptions) provides synchronous in-thread resolve and load hooks. Official Node 24 documentation records availability from `v23.5.0`/`v22.15.0` and release-candidate status from `v24.13.1`; Node 26 continues it while `module.register()` is deprecated. The API returns a handle with `deregister()`.
- A local experiment registered only a synchronous resolve hook that rewrites the exact specifier `@kabelsalat/web` to `@kabelsalat/web/dist/index.mjs`, then dynamically imported all three pinned packages. All imports succeeded on Node `v26.8.2`: core exposed 881 namespace keys (841 functions), mini exposed 13 and transpiler exposed 5. No new dependency, patched package file, copied definition or browser global shim was required.
- The imports are not side-effect free. `@strudel/core` writes `cannot use window: not in browser?` to stderr while probing browser speech support and `🌀 @strudel/core loaded 🌀` to stdout, and importing core adds `_strudelLoaded` to `globalThis`. The process had no active handles beyond stdio after the imports. Because stdout is the LSP transport, these side effects require a short-lived child process rather than an import in the server.
- Runtime introspection can observe exported names, `Pattern.prototype` own properties and the 161-key `core.strudelScope` registration object. It cannot supply authoritative semantic types, mini-notation argument positions or sample completeness: the committed generated snapshot has 576 symbols, 388 generated globals and 76 generated Pattern statics; 50 generated globals are absent from core's namespace and 532 core functions are absent from generated globals. `Pattern.prototype` has 1123 own properties, of which 874 non-underscore, non-constructor names are absent from generated Pattern statics, while seven generated statics are absent from the prototype. Of 161 `strudelScope` names, 96 are absent from generated globals. `Function.length` is not an arity contract (`core.s.length === 2`, `strudelScope.fast.length === 0`, `Pattern.prototype.fast.length === 0`), and no runtime object records mini-notation argument positions. ADR-088's sample-completeness gate remains unchanged.

Decision:

- **Record a viable build-time extraction path.** A future extractor may run in a short-lived Node child process, register a synchronous `resolve` hook that maps only the exact `@kabelsalat/web` specifier to the package's declared `dist/index.mjs` module, dynamically import the pinned packages, introspect exported namespaces and registration objects, and emit deterministic sorted facts with an extractor revision and source provenance. No browser-IIFE `main`, copied upstream source or new dependency is required.
- **Keep runtime facts subordinate.** Generated `@strudel/reference` records remain the primary record source for names, descriptions, parameters and returns; the manual overlay remains the source for curated semantics. Runtime facts may corroborate that a name exists in the pinned runtime, that a method is registered, or that a name is in the REPL-facing scope. Function arity, prototype presence and namespace membership must not be promoted to return types, mini-notation argument positions, validity verdicts or sample completeness.
- **Fail closed and isolate.** Before importing, verify the same pinned package versions, tarball integrity, licences and repository provenance used by `scripts/generate-metadata.mjs`; assert the declared module file and `SalatRepl` export exist; rewrite only the exact expected specifier; and deregister the hook. Never import user documents, remote URLs, mutable sample maps or audio/REPL packages, never start a scheduler or playback, and never let extractor stdout or stderr reach the LSP server. If a pin or export check fails, emit no runtime facts.
- **Change no runtime behaviour.** The LSP server keeps using the committed `1.2.6` snapshot with no runtime import. No extractor, script, Makefile target, dependency, workflow, generated file, capability, setting, diagnostic code, parser pin, package version, tag or release action is introduced by this decision.
- Record the fourth Phase 31 task complete with a written recommendation. Phase 31 remains authorized but unaccepted, and all remaining tasks and exit criteria stay unchecked.

Rationale: the package's explicit ESM module build provides the named export that Node needs, and a one-specifier synchronous hook avoids editing or vendoring upstream packages. Running extraction outside the server contains stdout, stderr and `globalThis` side effects that would otherwise threaten stdio transport cleanliness. Runtime introspection is useful evidence of what the pinned implementation actually exposes, but its sets are incomplete and untyped; using it as a primary catalog or an absence-based diagnostic would produce false claims during live coding.

Consequences:

- `docs/PROJECT_SPEC.md`, `docs/ARCHITECTURE.md`, `docs/ROADMAP.md`, `docs/LSP_FEATURES.md`, `docs/TESTING_STRATEGY.md`, `CHANGELOG.md` and `test/releaseWorkflow.test.ts` distinguish this research outcome from an implemented extractor or an advertised capability.
- Any future extractor needs its own accepted ADR with deterministic fixture tests, provenance/revision fields, snapshot-digest integration, offline regeneration, Node 24 and 26 validation and an ADR-063 contract classification before its facts affect user-visible behaviour.
- ADR-014's browser-IIFE limitation is refined but not superseded for ordinary direct imports: it remains true without a narrow resolution hook. ADR-019's no-default-runtime-import decision remains authoritative.
- The published package remains offline-capable after install because Strudel packages stay dev-only and no runtime extraction occurs in the server.

Recommendation: use this path only as a build-time research design if future metadata work needs runtime corroboration. Do not import Strudel modules in the LSP process, do not treat runtime fact absence as invalid syntax or an unknown symbol, and do not expose compatibility or sample-completeness claims from runtime introspection without a separate evidence-backed ADR.

Implementation note: `npm run check` passed strict TypeScript, ESLint, Prettier, TypeDoc and 258/258 tests on darwin-arm64 with Node `v26.8.2`; `git diff --check` was clean. The runtime import experiments used the already installed pinned packages through temporary files outside the repository; no corpus, benchmark, package or registry validation was rerun because this decision changes only research records and contract tests. No metadata source version, dependency, package version, tag, changelog release section, publication or registry mutation was performed.

## ADR-125 — npm-release tag-policy preflight

Status: accepted on 2026-11-29 as the fifth Phase 31 investigation task. It is release-preflight evidence only. It does not accept Phase 31, select `v1.1.0` as a release, bump the package version, create a tag, publish, mutate a registry, change `.github/workflows/release.yml`, change the `npm-release` environment configuration or authorize another phase.

Problem: the controlled publish job runs only from a pushed `v*` tag and requires approval through the protected `npm-release` environment. ADR-085 records that the first `v1.0.0` publish job was blocked before npm mutation because the environment had no exact `v1.0.0` tag policy; the operator added policy id `68615060` and reran the failed job. A future release should verify the exact tag policy before pushing a tag so that a predictable blocked job and rerun are avoided.

Evidence:

- `.github/workflows/release.yml` triggers publication on pushed `v*` tags. The `publish` job depends on `validate`, requires `github.event_name == 'push'` and a `refs/tags/v` ref, excludes only `v0.1.0`, references `environment: npm-release`, requests `id-token: write` and contains one `npm publish --access public` command. `workflow_dispatch` performs validation only and cannot publish.
- A read-only `gh api repos/PedroZappa/strudel-lsp-server/environments/npm-release` response recorded environment id `28766282183`, `custom_branch_policies: true`, `protected_branches: false`, `can_admins_bypass: false`, a `branch_policy` protection rule and a `required_reviewers` rule naming `PedroZappa` with `prevent_self_review: false`.
- A read-only `gh api repos/PedroZappa/strudel-lsp-server/environments/npm-release/deployment-branch-policies` response returned six policies: tags `v0.2.0` (id `68534334`), `v0.3.0` (`68542906`), `v0.4.0` (`68553457`), `v0.5.0` (`68561691`) and `v1.0.0` (`68615060`), plus branch pattern `v*` (id `68513894`). The `v1.0.0` id matches ADR-085's historical policy evidence. No `v1.1.0` tag policy exists.
- GitHub's [deployment protection documentation](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments) states that deployment branch and tag rules are matched against the workflow run's `GITHUB_REF` and that name patterns must be configured for branches or tags individually. The existing `v*` policy has `type: "branch"`; it cannot satisfy a tag-triggered publish whose ref is `refs/tags/vN.N.N`.
- `git ls-remote --tags origin refs/tags/v1.1.0 refs/tags/v1.0.0` returned only the existing `v1.0.0` tag object; no remote `v1.1.0` tag exists. ADR-084 and ADR-085 still require a separate explicit authorization naming the exact future version, immutable tag and operator before any publication.
- No workflow file, environment policy, Git tag, package version, manifest, lockfile, metadata, registry state or published artifact was changed by this investigation.

Decision:

- **Record exact tag policy as a blocking preflight item.** Before any future controlled publish of `vN.N.N`, verify that `npm-release` contains a deployment policy with `type: "tag"` and the exact name `vN.N.N`, in addition to the existing required-reviewer approval. The wildcard branch policy `v*` is not sufficient.
- **Record the current gap.** For the roadmap target `v1.1.0`, the preflight currently fails: no exact `v1.1.0` tag policy exists and no remote `v1.1.0` tag exists. An operator must add the exact policy before pushing the release tag; doing so is a separate environment-administration action that requires explicit approval and must be recorded as release evidence.
- **Change no release machinery.** This decision does not add or broaden a wildcard tag rule, edit the release workflow, push a tag, run the publish workflow, approve a deployment, publish a package, create a GitHub release or mutate npm. ADR-085's historical block and rerun evidence remains immutable.
- **Keep the protected boundary intact.** Custom branch and tag policies, the required `PedroZappa` review and disabled administrator bypass remain in force. No bypass, reviewer removal or policy relaxation is recommended.
- Record the fifth Phase 31 task complete with written preflight evidence. Phase 31 remains authorized but unaccepted; its other tasks and all Phase 31 exit criteria stay unchecked.

Rationale: the exact-policy check is cheap, read-only and prevents a full validation run from being followed by a blocked publish job and rerun. An exact policy preserves least privilege for each immutable release ref; a wildcard tag policy would broaden deployment authority without evidence or approval. Keeping the check outside the workflow avoids an unauthorized workflow change while still giving the operator a deterministic preflight.

Consequences:

- `docs/ROADMAP.md`, `docs/LSP_FEATURES.md`, `docs/TESTING_STRATEGY.md`, `CHANGELOG.md` and `test/releaseWorkflow.test.ts` distinguish recorded preflight evidence from an implemented workflow check or an authorized release.
- Any future release authorization under ADR-084 and ADR-085 must include verification of the exact tag policy and record the policy id in its publication evidence.
- The published `1.0.0` release, its tag, tarball, provenance and registry state are unchanged. No capability, configuration key, diagnostic code, metadata snapshot, dependency or parser change is made.
- The contract test asserts the recorded ADR and policy evidence offline; it does not query GitHub during test runs.

Recommendation: for a future exact `vN.N.N` release, run the read-only policy check before pushing the immutable tag. If the exact tag policy is absent, stop and obtain explicit operator approval to add it; then proceed only under a separate exact-version, tag and operator authorization. Do not automate this check in `.github/workflows/release.yml` until a workflow change is explicitly authorized.

Implementation note: `npm run check` passed strict TypeScript, ESLint, Prettier, TypeDoc and 259/259 tests on darwin-arm64 with Node `v26.8.2`; `git diff --check` was clean. The GitHub API and remote-tag inspections were read-only research actions; corpus, benchmark, package and registry validation were not rerun because this decision changes only preflight records and contract tests. No environment policy, tag, package version, changelog release section, publication or registry mutation was performed.

## ADR-126 — Published-package evidence surface review

Status: accepted on 2026-11-29 as the sixth Phase 31 investigation task. It is research-only release-preflight evidence. It does not accept Phase 31, change the npm file allowlist, add a script or dependency, edit the release workflow, bump the package version, create a tag, publish, mutate a registry or authorize another release.

Problem: ADR-064 deferred SBOM generation until a later review, and ADR-080 kept the deferral for the `v1.0.0` candidate. ADR-085 records the published `1.0.0` evidence surface. Phase 31 asks whether the changelog allowlist, SBOM generation and additional attestations should now change. Any package or workflow change would alter future release validation and would not change the immutable `1.0.0` artifact.

Evidence:

- The manifest retains `files` as exactly `['dist/src', 'LICENSE']`; npm always adds `package.json` and `README.md`. `npm run verify:contents` passed on the current working tree and produced a 174-file, 216,225-byte tarball containing only `LICENSE`, `README.md`, `package.json` and `dist/src/**`. `CHANGELOG.md` is not packed. The immutable published `1.0.0` tarball had 171 files under the same policy (ADR-085), and the `v1.0.0` GitHub release has no assets; its notes link to the repository changelog.
- The installed npm `11.19.1` already provides `npm sbom` with SPDX and CycloneDX output. A read-only `npm sbom --sbom-format spdx --package-lock-only` run described 152 packages; adding `--omit=dev` described the root package plus nine runtime packages and 13 relationships. CycloneDX 1.5 output described nine components and ten dependencies. Repeated SPDX runs had different `creationInfo.created` values and `documentNamespace` values; CycloneDX output had a generated `serialNumber` and timestamp. The command needs no new dependency, but its output is not byte-reproducible and a dependency inventory is not proof of packed file contents.
- npm's trusted-publishing documentation states that OIDC publishing from GitHub Actions automatically creates provenance attestations without `--provenance`. A read-only `npm view strudel-lsp-server@1.0.0 --json` result showed two registry signatures and an `attestations` endpoint with a SLSA v1 provenance predicate; ADR-085 records the verified subject, workflow and commit.
- GitHub's artifact-attestation documentation requires `actions/attest@v4`, `id-token: write`, `contents: read` and `attestations: write` to generate build or SBOM attestations, with optional `sbom-path` and verification through `gh attestation verify --predicate-type`. The current `.github/workflows/release.yml` has no `actions/attest` step, no `attestations: write` permission and no SBOM generation. `npm audit signatures --json --include-attestations` already verifies npm signatures and provenance in the published job.
- No manifest, lockfile, script, workflow, environment policy, Git tag, package version, changelog release section, registry state or published artifact was changed.

Sources consulted on 2026-11-29: npm [`npm sbom`](https://docs.npmjs.com/cli/v11/commands/npm-sbom/), npm [provenance generation](https://docs.npmjs.com/generating-provenance-statements/) and GitHub [artifact attestations](https://docs.github.com/en/actions/how-tos/secure-your-work/use-artifact-attestations/use-artifact-attestations).

Decision:

- **Retain the package allowlist.** Do not add `CHANGELOG.md` to `package.json` `files`. Changelog history remains in the repository and release notes link to it. Adding it would alter future tarballs and both package verifiers without a demonstrated consumer requirement.
- **Retain the SBOM deferral.** Do not add an SBOM script, generated artifact, CycloneDX or SPDX dependency, release asset or dependency-submission action. Record the built-in `npm sbom` command as a future option only. If an SBOM is later required, a separate ADR must define whether it describes the runtime tree or the complete source tree, how its non-deterministic timestamp and identifier fields are recorded, and where the file is published.
- **Retain the current attestation set.** npm signatures plus trusted-publishing SLSA provenance remain the release evidence. Do not add GitHub build or SBOM attestations without an explicit workflow authorization and evidence that consumers will verify them.
- **Keep release machinery unchanged.** No workflow permission, action, npm script, manifest field, lockfile entry, tag, registry mutation or immutable release is changed by this review.
- Record the sixth Phase 31 task complete with written evidence. Phase 31 remains authorized but unaccepted; three tasks and all five exit criteria stay unchecked.

Rationale: the existing public release already provides verifiable tarball identity, registry signatures and SLSA provenance. A changelog inside the tarball and an SBOM attachment would each broaden the published surface and validation contract without evidence of a user or compliance need. Built-in `npm sbom` lowers the future tooling cost but does not by itself justify adoption, and its non-deterministic metadata requires explicit handling if it is ever published. Avoiding a workflow change now preserves the controlled release boundary and tarball comparability.

Consequences:

- `docs/ROADMAP.md`, `docs/LSP_FEATURES.md`, `docs/TESTING_STRATEGY.md`, `CHANGELOG.md` and `test/releaseWorkflow.test.ts` distinguish this review from an implemented SBOM or attestation feature.
- Future SBOM or GitHub-attestation adoption requires a separate ADR; a new external tool also requires explicit dependency approval. An SBOM generated solely for local research does not change the published artifact.
- The published `1.0.0` release, its tag, tarball, provenance and registry state remain unchanged. No capability, configuration key, diagnostic code, metadata snapshot, parser pin or dependency changes.
- The contract test asserts the retained allowlist, absence of SBOM scripts and absence of GitHub attestation workflow changes offline; it does not query npm, GitHub or the registry during tests.

Recommendation: keep the current minimal tarball and provenance-only evidence surface. If a consumer or compliance requirement appears, first use the built-in `npm sbom` command in a separately authorized release change, define the inventory scope and non-deterministic fields, then decide whether a signed SBOM attestation adds verification value. Do not include the changelog or add attestations merely to increase the evidence count.

Implementation note: `npm run check` passed strict TypeScript, ESLint, Prettier, TypeDoc and 260/260 tests on darwin-arm64 with Node `v26.8.2`; `git diff --check` was clean. `npm run verify:contents` passed on the current tree and reported 174 files; registry, release-asset, npm-help and SBOM inspections were read-only. Corpus, benchmark, package-install and registry-mutation suites were not rerun because this decision changes only review records and contract tests. No dependency, workflow, version, tag, changelog release section, environment policy or publication was performed.

## ADR-127 — TypeDoc backport removal gate recheck

Status: accepted on 2026-11-29 as a research-only Phase 31 toolchain recheck. It does not accept Phase 31, remove the ADR-089 backport, change a dependency pin or override, add a dependency, change a workflow, bump the package version, create a tag, publish or mutate a registry. The Phase 31 task remains unchecked because its removal precondition is not met.

Problem: ADR-089 pinned TypeDoc `0.28.20`, added a scoped npm override and backported TypeDoc PR #3151 locally because no released TypeDoc included the upstream fix. The roadmap permits removing that backport only after a released TypeDoc includes the fix. Removing it earlier would either reintroduce the transitive `minimatch` advisory or restore the removed `matchOne` call that crashes TypeDoc with `minimatch` 11.

Evidence:

- Read-only GitHub API inspection of <https://github.com/TypeStrong/typedoc/pull/3151> on 2026-11-29 returned `state: open`, `merged: false` and `merged_at: null`, with base branch `master` and head branch `fix/minimatch`. Its current `src/lib/utils/fs.ts` diff still replaces `mini.matchOne(childPath, row, /* partial */ true)` with `recurseMini.match(childPath.join("/"), /* partial */ true)` and changes `minimatch` to `^11.0.1`. The PR is not merged into any release.
- Read-only npm registry inspection returned `latest: 0.28.20` and no stable release newer than `0.28.20`; only the older `1.0.0-dev.1` through `1.0.0-dev.4` prereleases follow it. `npm view typedoc@latest dependencies peerDependencies --json` reported `minimatch: ^10.2.5` and TypeScript `6.0.x` peer support, so the latest release still has the unpatched dependency and compatible TypeScript range. ADR-089 already rejected the dev prereleases as old versions using `minimatch` 3.
- The working tree still pins `typedoc@0.28.20`, overrides `typedoc > minimatch` to `^11.0.1`, invokes `scripts/patch-typedoc.mjs` from `predocs:api` and `predocs:api:check`, and locks the nested `minimatch` to `11.0.9`. `npm ls typedoc minimatch --depth=1` confirmed that shape.
- A read-only `npm audit --json` reported zero vulnerabilities across all severities. No manifest, lockfile, dependency, script, workflow, version, tag, changelog release section, environment policy, registry state or published artifact was changed.

Decision:

- **Retain the ADR-089 backport and scoped override.** Do not remove `scripts/patch-typedoc.mjs`, the `predocs:api`/`predocs:api:check` pre-scripts or the override while the latest released TypeDoc remains unpatched.
- **Keep the roadmap task unchecked.** The recheck is evidence only; it does not mark the removal complete.
- Require a future removal to be a separate dependency change with explicit approval. It must verify a released TypeDoc that includes PR #3151, review compatibility with TypeScript 6 under ADR-086 and ADR-089, remove the local patch and override deliberately, update the lockfile, documentation and contracts, and pass the full gate.
- Recheck the upstream pull request and npm `latest` immediately before any such upgrade. A different upstream fix would require explicitly reopening the roadmap gate rather than assuming this ADR authorizes removal.

Rationale: upstream has not published the fix. Keeping the existing development-only patch avoids an unnecessary dependency change and preserves the zero-vulnerability full audit and working TypeDoc gate. The patch is outside the published package allowlist, so it does not affect consumers or the immutable `1.0.0` artifact.

Consequences:

- `package.json`, `package-lock.json`, `scripts/patch-typedoc.mjs`, `typedoc.json`, CI and the release workflow remain unchanged.
- The ADR-089 contract tests remain authoritative; the new offline contract pins this recheck without querying GitHub or npm during tests.
- No runtime code, capability, configuration key, diagnostic code, metadata snapshot, parser pin, package version, tag, changelog release section, registry state or publication changes.
- Documentation distinguishes a failed removal precondition from an implemented toolchain upgrade.

Recommendation: keep the local backport until a stable TypeDoc release includes PR #3151. At that point, obtain explicit dependency approval and perform the reviewed removal as one deliberate change; do not upgrade to a prerelease or apply a new override that hides a TypeDoc incompatibility.

Implementation note: `npm run check` passed strict TypeScript, ESLint, Prettier, TypeDoc and 261/261 tests on darwin-arm64 with Node `v26.8.2`; `git diff --check` was clean. `npm audit --json` reported zero findings and `npm ls typedoc minimatch --depth=1` confirmed the retained toolchain shape. GitHub PR and npm registry inspections were read-only; corpus, benchmark, package-install and registry-mutation suites were not rerun because this decision changes only review records and contract tests. No dependency installation or upgrade was performed.

Monitoring: a daily read-only automation `aut_22897c6eb001u2Lv08xLRlA6ya` checks the GitHub PR state and npm `latest` at 09:00 `Europe/Lisbon`. It reports and stops only when PR #3151 is merged and npm `latest` declares a patched `minimatch` 11 range. A dry run on 2026-11-29 returned `open`, `0.28.20`, `^10.2.5` and `wouldTrigger: false`. It does not edit files, install dependencies, change a workflow or publish; a trigger still requires a fresh authoritative recheck and explicit dependency approval.

## ADR-128 — Legacy prototype quarantine

Status: accepted on 2026-11-29 as a Phase 31 disposition decision. It does not accept Phase 31, delete or move files, change any workflow or manifest, add or remove a dependency, bump the package version, create a tag or publish.

Problem: `client/` and `server/` are the original prototype projects retained from the pre-reimplementation repository. They are outside the build, lint, format, test and publication scopes. The earlier "retain until an explicit retirement decision" note is no longer a decision; Phase 31 requires choosing retirement or quarantine while preserving repository history and evidence that is still used.

Inventory and current use (read-only inspection on 2026-11-29):

- `client/` has nine tracked files: manifests and lockfile, four VS Code extension and test sources, two test fixtures and a TypeScript configuration. Its `node_modules` tree is untracked but present locally.
- `server/` has nine tracked files: the prototype TypeScript source, two compiled JavaScript outputs with maps, `wrapper.js`, manifests and lockfile, and a TypeScript configuration.
- `smoke/` has five tracked files and is active local evidence, not legacy prototype source. `smoke/vscode/node_modules` is an untracked symlink to `client/node_modules`; ADR-058 and ADR-106 depend on that language-client dependency, and `validation/client-smoke.json` records both clients passing against installed `1.0.0`.
- `.github/workflows/ci.yml:151` and `.github/workflows/release.yml:133` run `npm audit --prefix client` as a blocking step; ADR-027, ADR-041, ADR-086 and ADR-123 record prototype audit evidence.
- `README.md:108` retains historical Neovim and TCP prototype instructions, and `scripts/e2e.sh` still points at the prototype client's compiled test path.
- Tooling boundaries are explicit: `tsconfig.json:21` includes only `src/**/*.ts` and `test/**/*.ts`; `eslint.config.mjs:13-21` ignores `client/`, `server/` and `smoke/`; `.prettierignore:3-5` ignores `client/`, `dist/` and `server/`; `package.json:28-31` allows only `dist/src` and `LICENSE`; `scripts/verify-package.mjs:51,55` forbids `client/` and `server/` in the tarball.

Decision:

- **Quarantine `client/` and `server/` in place.** They remain tracked, unchanged and non-authoritative historical reference. No file is deleted, moved, renamed or edited inside those directories by this decision.
- Treat `smoke/` as active local evidence and leave it outside the quarantine; its symlinked dependency on `client/node_modules` is documented and retained.
- Keep the current tooling exclusions and package allowlist. Do not add prototype sources to build, lint, format, test or publication scopes.
- Keep the blocking `npm audit --prefix client` step unchanged. Any change to that audit policy, or any future deletion of the prototype trees, requires a separate explicit authorization, a replacement for the smoke dependency and updated evidence.
- Mark the quarantine in `README.md` and record it in the roadmap, testing strategy, feature status and contract tests.

Rationale: retirement would break reproducibility of ADR-106's passed VS Code smoke evidence, remove the prototype audit signal that has been part of the release gate since ADR-041, and discard historical configuration reference that is still documented. Git history could restore deleted tracked files, but the working-tree evidence and untracked dependency tree could not be recreated without installing dependencies. Quarantine preserves all of it at zero behavioural risk and matches the standing non-goal of not preserving prototype architecture as a foundation.

Consequences:

- No repository file is deleted or moved; no dependency is installed or removed; no package, workflow, version, tag, release section or registry state changes.
- The quarantined directories receive no maintenance beyond the existing audit step; historical advisories and manifests remain point-in-time records.
- `client/` remains a local dependency source for the smoke harness only; it is not imported by the published server.
- The eighth Phase 31 task is complete; the TypeDoc removal task and the audit-policy task remain unchecked, and all Phase 31 exit criteria remain unchecked. Phase 31 is not accepted.
- A new offline contract test pins the decision and the unchanged boundaries without reading network resources.

Recommendation: keep the prototype trees quarantined indefinitely. Revisit retirement only with explicit approval that first replaces the smoke harness dependency, decides the audit-policy change deliberately and records the evidence migration.

Implementation note: `npm run check` passed strict TypeScript, ESLint, Prettier, TypeDoc and 262/262 tests on darwin-arm64 with Node `v26.8.2`; `git diff --check` was clean. Read-only inspection used `git ls-files`, `grep`, `tsconfig.json`, `eslint.config.mjs`, `.prettierignore`, `package.json`, both workflows and `validation/client-smoke.json`; no dependency install, package build, registry query or mutation was performed. Corpus, benchmark, package-install and registry-mutation suites were not rerun because this decision changes only review records and contract tests.

## ADR-129 — Phase 31 dependency audit policy verification

Status: accepted on 2026-11-29 as a Phase 31 audit-policy verification task. It does not accept Phase 31, change the audit split, edit a workflow, add or remove a dependency, change a package manifest or lockfile, bump the version, create a tag, publish or mutate a registry.

Problem: Phase 31 requires keeping the runtime dependency audit blocking and the full dependency audit advisory under ADR-086, and revisiting that split only with explicit evidence and approval. The split is part of the correctness and release gates, so a silent change would alter publication safety without a phase or release decision.

Evidence:

- Read-only inspection of `.github/workflows/ci.yml:143-151` and `.github/workflows/release.yml:125-133` found the same three audit steps in both correctness and release validation. `Audit runtime dependencies` runs `npm audit --omit=dev` with no `continue-on-error`, so it is blocking. `Audit all dependencies` sets `continue-on-error: true` before `run: npm audit`, so it is advisory. `Audit prototype client dependencies` runs `npm audit --prefix client` with no `continue-on-error`, so it remains blocking under the ADR-128 quarantine.
- The separate `npm audit signatures --prefix "$check_dir"` step in the release publish job verifies registry signatures on the installed artifact. It is provenance evidence, not a change to the dependency-audit split, and is unchanged.
- Local read-only audits on darwin-arm64 with Node `v26.8.2` and npm `11.19.1` each exited 0 with zero info, low, moderate, high and critical findings: `npm audit --omit=dev --json` (runtime gate), `npm audit --json` (full tree) and `npm audit --prefix client --json` (quarantined prototype client).
- ADR-079 and ADR-083 remain point-in-time audits of earlier candidate trees; no dependency, lockfile, package or workflow change has been made since ADR-089's retained TypeDoc remediation, so those historical records are not repointed.
- No production advisory or client-behaviour evidence was supplied that would justify revisiting the split. No approval for such a revisit exists.

Decision:

- **Retain the ADR-086 split unchanged:** `npm audit --omit=dev` stays blocking and full `npm audit` stays advisory through `continue-on-error: true` in both `.github/workflows/ci.yml` and `.github/workflows/release.yml`.
- Keep the prototype client audit blocking as recorded by ADR-128; do not scope it to advisory as part of this task.
- Treat any future change to this policy as a separately authorized workflow change supported by explicit evidence and an ADR. This decision records no such evidence and grants no such approval.
- Mark the ninth Phase 31 task complete. The TypeDoc backport-removal task remains unchecked, all five Phase 31 exit criteria remain unchecked, and Phase 31 is not accepted.
- Add an offline contract test that pins the blocking and advisory steps in both workflows and the unchanged manifest boundaries.

Rationale: runtime dependencies determine consumer exposure and should fail a correctness or release gate; development-only advisories are outside the change under review and are reviewed as supporting evidence. All three current audits are clean and no new evidence supports altering that balance. Changing the split would affect release gating and needs explicit approval.

Consequences:

- No workflow file, dependency, lockfile, package version, tag, changelog release section, registry state or published artifact changes.
- `test/releaseWorkflow.test.ts` gains one deterministic contract; no network request is made during tests.
- Historical audit evidence in ADR-041, ADR-079, ADR-083 and ADR-086 remains immutable and point-in-time.
- Documentation records a verified policy, not a policy revision.

Recommendation: keep the split as-is. If a future advisory or client requirement makes a change desirable, present the evidence, obtain explicit approval, update both workflows and their contracts deliberately, and rerun the correctness and release gates before any publication.

Implementation note: `npm run check` passed strict TypeScript, ESLint, Prettier, TypeDoc and 263/263 tests on darwin-arm64 with Node `v26.8.2`; `git diff --check` was clean. The three audits above were read-only. Corpus, benchmark, package-install and registry-mutation suites were not rerun because this decision changes only review records and contract tests. No dependency installation, workflow edit, version bump, tag, changelog release section or registry mutation was performed.

## ADR-130 — Second TypeDoc backport removal gate recheck

Status: accepted on 2026-11-29 as a research-only Phase 31 toolchain recheck. It does not accept Phase 31, remove the ADR-089 backport, change a dependency pin or override, add a dependency, change a workflow, bump the package version, create a tag, publish or mutate a registry. The Phase 31 task remains unchecked because its removal precondition is still not met.

Problem: ADR-089 retained a local backport of TypeDoc PR #3151 because no released TypeDoc included its `minimatch` 11 compatibility fix. ADR-127 recorded the first gate recheck and configured a read-only daily watch. This ADR records the next deliberate recheck before any removal is attempted, so a merge or release that has not happened is not assumed.

Evidence:

- Read-only GitHub API inspection of <https://github.com/TypeStrong/typedoc/pull/3151> on 2026-11-29 returned `state: open`, `merged: false` and `merged_at: null`, with base branch `master`, head branch `fix/minimatch`, `updated_at: 2026-11-27T06:32:12Z`, `mergeable_state: clean`, two commits and no merge commit. The PR remains open and is not part of any release.
- The read-only PR diff at <https://github.com/TypeStrong/typedoc/pull/3151.diff> still changes `minimatch` from `^10.2.5` to `^11.0.1`, adds `const recurseMini = new Minimatch(pattern, { flipNegate: true })`, and replaces `mini.matchOne(childPath, row, /* partial */ true)` with `recurseMini.match(childPath.join("/"), /* partial */ true)` in `src/lib/utils/fs.ts`. It also adds upstream development-lockfile and override changes; none of those changes is present in the published TypeDoc release inspected below.
- Read-only npm registry inspection returned dist-tags `latest: 0.28.20` and `beta: 0.28.0-beta.2`. `npm view typedoc@latest version dependencies peerDependencies --json` returned version `0.28.20`, `minimatch: ^10.2.5` and a peer TypeScript range including `6.0.x`. The latest endpoint also records Apache-2.0 licensing. No released TypeDoc therefore includes PR #3151. The older `1.0.0-dev.*` lines were already rejected by ADR-089.
- The local read-only watch `aut_22897c6eb001u2Lv08xLRlA6ya` remains active with `runCount: 0` and next due time `2026-11-30T09:00:00.000+00:00`; it has not reported a release-gate trigger.
- The working tree still pins `typedoc@0.28.20`, overrides `typedoc > minimatch` to `^11.0.1`, invokes `scripts/patch-typedoc.mjs` from `predocs:api` and `predocs:api:check`, and locks the nested `minimatch` to `11.0.9`. `npm ls typedoc minimatch --depth=1` confirmed that shape. Read-only `npm audit --json` reported zero findings across all severities. No manifest, lockfile, dependency, script, workflow, version, tag, changelog release section, environment policy, registry state or published artifact was changed.

Decision:

- **Retain the ADR-089 backport, scoped override and TypeDoc pin.** Do not remove `scripts/patch-typedoc.mjs` or its pre-scripts while the latest released TypeDoc remains unpatched.
- **Keep the roadmap task unchecked.** This recheck is evidence only; it does not mark the removal complete.
- Require any future removal to be a separately approved dependency change. It must repeat the upstream PR and npm release checks immediately before the change, verify a released TypeDoc that includes PR #3151, review TypeScript 6 compatibility under ADR-086 and ADR-089, remove the local patch and override deliberately, update documentation, tests and the lockfile, and pass the full gate.
- Treat a different upstream fix as a new gate requiring explicit reopening rather than as authorization from this ADR.

Rationale: upstream has not published the compatibility fix. Keeping the development-only patch avoids an unnecessary dependency change, preserves the zero-vulnerability full audit and keeps TypeDoc generation working. The patch is outside the published package allowlist, so the immutable `1.0.0` artifact and consumers are unaffected.

Consequences:

- No dependency, manifest, lockfile, workflow, package version, tag, changelog release section or registry state changes.
- `test/releaseWorkflow.test.ts` gains one deterministic offline contract; no test queries GitHub or npm.
- ADR-089 and ADR-127 remain point-in-time records; this ADR adds a later recheck without rewriting them.
- The daily watch remains the low-cost trigger for the next deliberate review.

Recommendation: keep the backport until a released TypeDoc includes the upstream fix. When the watch reports a trigger, repeat the read-only checks, present the compatibility evidence and obtain explicit approval before any upgrade or backport removal.

Implementation note: `npm run check` passed strict TypeScript, ESLint, Prettier, TypeDoc and 264/264 tests on darwin-arm64 with Node `v26.8.2`; `git diff --check` was clean. GitHub, npm registry, npm CLI and automation inspections were read-only. Corpus, benchmark, package-install and registry-mutation suites were not rerun because this decision changes only review records and contract tests. No dependency installation, workflow edit, version bump, tag, changelog release section or registry mutation was performed.

## ADR-131 — Replace TypeDoc with typeref

Status: accepted on 2026-11-29 as an explicitly approved Phase 31 toolchain change. It supersedes the toolchain decision in ADR-089 and the gate rechecks in ADR-127 and ADR-130 while preserving those records as point-in-time evidence. It does not claim that TypeDoc PR #3151 was released, does not accept Phase 31, change the package version, workflow, runtime dependencies, tag, changelog release section or registry state, and does not publish.

Problem: ADR-089 retained a local backport of TypeDoc PR #3151 because no released TypeDoc included its `minimatch` 11 compatibility fix. ADR-127 and ADR-130 confirmed that the upstream release gate remained closed. Repeated read-only rechecks preserved correctness but did not remove the backport. The user explicitly chose to eliminate the problem by replacing the documentation generator rather than waiting for an unreleased TypeDoc fix.

Evidence:

- Read-only GitHub and npm inspections through ADR-130 still found PR #3151 open and unmerged, npm `latest` at `0.28.20`, and `minimatch: ^10.2.5`. No released TypeDoc includes the fix, so the original removal precondition remains unmet. This decision changes the toolchain path with explicit approval instead of asserting that the old precondition occurred.
- `typeref@0.2.0` is published with npm provenance, is BSD-2-Clause licensed, requires Node `>=22.18`, and is described as a TypeDoc alternative that generates HTML or Markdown from emitted declaration files with Oxc. Its direct dependencies and the resolved tree were reviewed for permissive licensing; the project's Node `^24 || ^26` engine range satisfies its requirement.
- A lockfile-only probe outside the repository resolved 143 packages for `typeref@0.2.0`, with no `minimatch` entry and zero npm audit findings across all severities from `npm audit --package-lock-only`. After installation, the repository's full `npm audit --json` also reported zero npm audit findings; remaining `minimatch` entries belong to ESLint tooling at safe versions, not to the documentation generator.
- The project already emits 57 `.d.ts` files through its pinned TypeScript build, so typeref can document the actual published declaration surface without a TypeScript compiler API dependency or a source-level patch.
- `@microsoft/api-extractor@7.60.2` and `@microsoft/api-documenter@7.30.21` were evaluated as alternatives. API Extractor still declares `minimatch@10.2.3`, so that path would require another override and would not cleanly remove the backport problem; a bespoke generator would add lasting maintenance cost.

Decision:

- **Replace TypeDoc with exact-pinned `typeref@0.2.0`.** Remove the `typedoc` dev dependency, the `typedoc > minimatch` override, `typedoc.json`, `scripts/patch-typedoc.mjs` and the two patch pre-scripts.
- **Generate from built declarations.** `typeref.config.mjs` enumerates `dist/src/**/*.d.ts`, excludes `dist/src/languageDatabase/generated.d.ts`, and writes HTML to `docs/api`. `npm run docs:api` builds first and then runs typeref.
- **Keep a no-write validation gate.** `npm run docs:api:check` builds and runs `scripts/check-api-docs.mjs`, which loads the configured project, renders the HTML pages in memory and requires the index page. The script remains part of `npm run check`, `make check`, CI and the controlled release gate.
- **Supersede the upstream-release gate.** Mark the Phase 31 backport task complete through this generator replacement. Do not represent the task as completed because TypeDoc PR #3151 was merged or released. ADR-131 supersedes this toolchain decision for current package state while ADR-089, ADR-127 and ADR-130 remain unchanged historical records.
- **Stop the obsolete watch.** Remove automation `aut_22897c6eb001u2Lv08xLRlA6ya`; it monitored an upstream gate that is no longer part of this toolchain.
- Keep the ADR-086 audit split unchanged: runtime audit remains blocking and the full audit remains advisory, with both currently clean.

Rationale: replacing the generator removes the need for any source patch or scoped override, eliminates `minimatch` from the documentation toolchain, preserves the existing `docs/api` location and Makefile workflow, and keeps output grounded in the declarations the package actually publishes. The trade-offs are that typeref is a newer 0.2.0 project, documentation generation now requires a prior build, and its CLI has no `--emit none` equivalent; the small in-memory check script addresses the last point without writing files.

Consequences:

- `package.json` and `package-lock.json` change only in development tooling. Runtime dependencies, the `files` allowlist, package version, workflows, tag, changelog release section and published artifact are unchanged.
- `typedoc.json` and `scripts/patch-typedoc.mjs` were deleted with explicit approval. The stale gitignored `docs/api/` output was removed with explicit approval and regenerated by typeref.
- `test/packageScripts.test.ts` replaces the TypeDoc wiring and patch contracts with typeref wiring and backport-removal contracts. `test/releaseWorkflow.test.ts` preserves the historical ADR-127 and ADR-130 record assertions, removes their stale current-toolchain assertions, and adds an ADR-131 contract.
- Phase 31 now has nine checked tasks and five unchecked exit criteria. The phase is not accepted; no compatibility setting is exposed and no `1.1.0` release section exists.
- ADR-089, ADR-127 and ADR-130 remain point-in-time records; this decision is the current toolchain authority.

Recommendation: keep typeref exact-pinned and review future upgrades deliberately for licence, Node engine, native-binding support and generated-output compatibility. If TypeDoc later releases PR #3151, treat a return to TypeDoc as a new explicitly approved toolchain decision rather than an automatic reversal.

Implementation note: `npm run check` passed strict TypeScript, ESLint, Prettier, typeref and 265/265 tests on darwin-arm64 with Node `v26.8.2`; `git diff --check` was clean. `npm run docs:api` wrote 291 pages and `npm run docs:api:check` validated 291 pages without writing output. `npm audit --json` reported zero npm audit findings. Corpus, benchmark, package-install and registry-mutation suites were not rerun because runtime code, metadata and release state did not change. No version bump, tag, changelog release section or registry mutation was performed.

## ADR-132 — Phase 31 exit-criteria verification

Status: accepted on 2026-11-29 as a Phase 31 exit-criteria verification. ADR-132 verifies all five Phase 31 exit criteria in `docs/ROADMAP.md` and records them complete. It does not accept Phase 31, does not select `v1.1.0` as a released version, does not authorize a version bump, tag or publication, and does not add a changelog release section, create a tag, publish, mutate the registry or authorize a further release action. All frozen capability, configuration, diagnostic-code, metadata, parser and package contracts remain unchanged. The only dependency-file change is an integrity-pinned `package-lock.json` entry for the already-declared optional `@oxc-parser/binding-linux-riscv64-gnu@0.159.0`; no dependency version or `package.json` change was made.

Problem: confirm that the nine completed Phase 31 tasks satisfy the phase exit criteria before any Phase 31 acceptance or release decision is considered.

Evidence:

- Criterion 1 — support-matrix and compatibility claims: ADR-035 and ADR-065 keep the supported matrix at Linux x64 with glibc, macOS arm64 and Windows x64 across Node 24 and 26. ADR-123 records passing advisory package-install, parser-prebuild and stdio evidence on Linux arm64, macOS x64 and Windows arm64 with both supported Node majors, while `README.md:17,63`, `docs/PROJECT_SPEC.md:21` and `docs/LSP_FEATURES.md:56` continue to describe those targets as best-effort. `.github/workflows/platform-advisory.yml` remains manual-dispatch only with advisory job policy and does not alter the required compatibility matrix. ADR-121 documents a compatibility-setting shape without exposing one; `src/configuration/index.ts` still exports only diagnostics and inlay hints.
- Criterion 2 — parser and metadata provenance: `package.json` and `package-lock.json` pin `tree-sitter-strudel@2.0.3` and `tree-sitter@0.25.1`. `validation/real-corpus.json` records parser `2.0.3` with its tarball integrity, the pinned `@strudel/reference@1.2.2` source, 484 examples, 482 clean parses and the two remaining upstream gaps. ADR-122 records the deliberate corpus regeneration, the parser regression tests and the benchmark recheck against the unchanged historical baseline; the generated `1.2.6` language snapshot and its four pinned metadata sources remain unchanged. No grammar, generated parser or binding was copied into this repository.
- Criterion 3 — configuration contract: the only accepted settings remain `strudelLsp.diagnostics` and `strudelLsp.inlayHints`; `src/configuration/index.ts` exports no compatibility parser. `test/lsp/frozenBaselineContract.test.ts:107-157` deliberately supplies an ignored `strudelVersion` key, and ADR-121 records the proposed setting only as a design for a separately authorized additive-MINOR change. No new configuration key exists, so no new key bypasses contract tests, documentation or an ADR.
- Criterion 4 — release boundary: `.github/workflows/release.yml` still publishes only from a pushed `v*` tag through the protected `npm-release` environment, with `workflow_dispatch` performing validation only and exactly one `npm publish --access public` step. The only post-`v1.0.0` workflow change is the separately accepted `docs:api:check` validation step under ADR-086 and ADR-131. ADR-125 records that no exact `v1.1.0` tag policy exists; the package version remains `1.0.0`, the immutable tag remains `v1.0.0`, and `CHANGELOG.md` has no `1.1.0` release section. No phase task published, tagged or mutated a registry.
- Criterion 5 — licensing, provenance and dependencies: ADR-032 and ADR-122 record the parser's AGPL-3.0-only licence in both metadata and the upstream `LICENSE`; ADR-131 records `typeref@0.2.0` as exact-pinned, BSD-2-Clause licensed and reviewed with its resolved tree, with the local `minimatch` backport removed. ADR-126 retains the minimal package allowlist and provenance-only evidence surface, and ADR-129 verifies the unchanged blocking runtime and advisory full audit split. Runtime and full `npm audit --json` runs reported zero findings. The generated metadata source pins, tarballs and integrity values remain documented in `src/languageDatabase/generated.ts` and `validation/real-corpus.json`. Final validation exposed that npm `11.20.0` rejected the committed lockfile because it omitted the already-declared optional `@oxc-parser/binding-linux-riscv64-gnu@0.159.0`; the exact MIT registry entry was added with its published integrity, and a regression test now asserts that all 19 declared Oxc parser optional bindings are integrity-pinned. No dependency version, licence or package manifest changed.

Decision:

- **Verify all five Phase 31 exit criteria as complete and check them in `docs/ROADMAP.md`.** The verification records that the nine tasks produce research, advisory, preflight and development-toolchain outcomes without requiring an exposed compatibility setting, a support-matrix expansion or a publication.
- **Do not accept Phase 31.** This ADR is verification evidence only. It does not relabel the phase accepted, does not select `v1.1.0` as a released version, does not authorize a version bump or tag, does not add a changelog release section, publish, mutate the registry or authorize a further release action. A later acceptance needs its own explicit acceptance ADR following the ADR-100 and ADR-107 precedent.
- Keep the compatibility setting unexposed, the advisory platform evidence advisory, the `tree-sitter-strudel@2.0.3` pin and conservative `%`/`??` gaps, and the exact-pinned typeref generator unchanged.
- Keep point-in-time ADR statements, `docs/ROADMAP_ARCHIVE.md` and published release evidence immutable; update only current-state roadmap, feature, testing-strategy and changelog wording.
- Record no source behaviour, capability, configuration key, diagnostic code, metadata source version, parser pin, dependency version, package version or release change. The sole dependency-file change is the explicitly approved lockfile-sync entry for an already-declared optional binding, covered by a regression test.

Rationale: the nine Phase 31 tasks produced recorded evidence for every exit criterion. Marking those criteria verified makes the roadmap accurate without turning advisory platform evidence into a support promise, a design-only setting into an exposed contract, or phase completion into publication authority.

Consequences:

- All nine Phase 31 tasks and all five Phase 31 exit criteria are checked; Phase 31 remains authorized but unaccepted.
- No compatibility setting, support-matrix expansion, workflow change, publication, registry mutation, persistent index or file watcher is added.
- `package-lock.json` gains one integrity-pinned optional binding entry and `test/packageScripts.test.ts` gains a regression test; the declared dependency set, versions, licences and package manifest are unchanged.
- `docs/ROADMAP.md`, `docs/LSP_FEATURES.md`, `docs/TESTING_STRATEGY.md`, `CHANGELOG.md` and `test/releaseWorkflow.test.ts` record the verification outcome and the unchanged release boundary.
- Any later phase acceptance and any release still require their own explicit decisions, with an exact version, tag and operator for publication under ADR-084 and ADR-085.

Recommendation: keep Phase 31 unaccepted until an explicit acceptance gate is requested. Any later release must first satisfy the ADR-125 exact-tag-policy preflight and the ADR-084 and ADR-085 authorization requirements; advisory platform results alone never justify a support-matrix claim.

Implementation note: on linux-x64 with Node `v26.13.1` and npm `11.20.0`, `npm ci --ignore-scripts` installed the locked tree with zero audit findings after the optional-binding lockfile sync; `npm run check` passed strict TypeScript, ESLint, Prettier, 291 typeref API pages and 267/267 tests. `npm run validate:corpus` passed 484 examples, 482 clean parses, two known parser gaps and zero invariant failures. `npm run benchmark:check` kept all 20 baseline workloads within thresholds and reported two advisory workloads without thresholds; p50, p95 and p99 were observed in the command output rather than written to a committed report. `npm run generate:metadata` regenerated the `1.2.6` snapshot reproducibly without a tracked source change. `npm run verify:contents` passed the 174-file allowlist. `npm audit --json` and `npm audit --json --omit=dev` reported zero findings at every severity. `git diff --check` was clean. No release workflow, registry mutation, version bump, tag, changelog release section or phase acceptance was performed.

## ADR-133 — Phase 30 acceptance

Status: accepted on 2026-11-29 as a Phase 30 acceptance gate. After ADR-108 authorized Phases 30 and 31 for `v1.1.0` roadmap work, ADR-120 verified all five Phase 30 exit criteria and ADR-132 verified all five Phase 31 exit criteria. The user then asked for the next roadmap item. This decision accepts Phase 30 only; it leaves Phase 31 authorized but unaccepted. It does not select `v1.1.0` as a released version, bump the package version, create a tag, add a changelog release section, publish, mutate the registry or authorize any release action.

Problem: Phase 30 has eleven completed tasks and five verified exit criteria, but `docs/ROADMAP.md` still labels it authorized and unaccepted. A separate gate must classify the accumulated work under ADR-063, distinguish acceptance from authorization and verification, and state that Phase 31 and publication remain outside this decision.

Evidence:

- ADR-108 authorized Phase 30 implementation, research, validation and roadmap-preparation work while explicitly withholding phase acceptance, version, tag and publication authority.
- ADR-120 verified all five Phase 30 exit criteria and checked them in `docs/ROADMAP.md`. It records that no multi-file edit mechanism was introduced and that the criterion is satisfied by refusal, not by an unimplemented edit contract.
- ADR-109 and ADR-110 add authoritative optional/rest and overload metadata plus provenance-backed curated signatures through existing signature-help and completion surfaces. ADR-116 applies a bounded locale-independent comparator correction to an already-documented ordering contract. These are backward-compatible presentation and correctness changes under ADR-063; no capability, trigger, configuration key or diagnostic code changes.
- ADR-111 through ADR-119 end with written research recommendations. Numeric folding, an evaluable recovery AST, unresolved-value diagnostics, dynamic and spread sample-key inference, cross-file rename, cross-file call hierarchy, workspace-symbol relevance ranking, step semantic tokens, additional inlay hints and additional quick fixes remain rejected or deferred gates with no advertised capability.
- Before this decision `npm run check` passed strict TypeScript, ESLint, Prettier, 291 typeref API pages and 267/267 tests, and `git diff --check` was clean under ADR-132. Phase 31 exit criteria were verified in the same gate without accepting Phase 31 or authorizing a release.
- ADR-084 and ADR-085 still require separate explicit authorization naming the exact npm version, Git tag and operator for publication. No such authorization accompanies this acceptance.

Decision:

- Accept Phase 30 as complete under ADR-063. Classify ADR-109 and ADR-110 as additive MINOR candidates for richer verified information in a future `v1.x` release, ADR-116 as a bounded PATCH candidate, and ADR-111 through ADR-119 as research-only decisions that produce no release.
- Label Phase 30 accepted in `docs/ROADMAP.md` and record this acceptance separately from ADR-108's authorization and ADR-120's exit-criteria verification. All eleven Phase 30 tasks and five exit criteria remain checked; no checkbox is reopened or changed.
- Keep Phase 31 authorized by ADR-108 and verified by ADR-132, but unaccepted. Verification of its exit criteria does not imply acceptance or release authority.
- Keep every research-only rejection closed. Numeric folding, evaluable mini-notation AST claims, unresolved-value diagnostics, dynamic and spread sample-key diagnostics, cross-file rename, cross-file call hierarchy, relevance ranking, step semantic tokens, additional inlay hints and additional quick fixes are not accepted capabilities.
- Keep the frozen capability matrix, completion triggers, configuration schema, seven diagnostic codes, five severities, four mini issue codes, semantic-token legend, metadata snapshot, parser pin, dependency versions, package version and published release evidence unchanged.
- Do not authorize a version bump, changelog release section, Git tag, controlled publish, provenance or smoke evidence, GitHub release or other registry mutation. Any release still requires separate explicit authorization under ADR-084 and ADR-085.
- Update `docs/ROADMAP.md`, `docs/LSP_FEATURES.md`, `docs/TESTING_STRATEGY.md`, `CHANGELOG.md` and `test/releaseWorkflow.test.ts` to reflect accepted current state while leaving point-in-time ADR and release evidence unchanged.

Rationale: the phase gate separates evidence-backed work from publication. Phase 30's task set and safety criteria are verified, and its net contract impact is backward-compatible under ADR-063. Recording acceptance makes the roadmap truthful without inventing a release identity, reopening rejected research gates or treating Phase 31 verification as phase acceptance.

Consequences:

- Phase 30 is complete in the active roadmap. Phase 31 remains authorized, verified and unaccepted; no phase in the active roadmap authorizes a registry action.
- Frozen-baseline, negative-capability, diagnostic-code and configuration contract tests remain authoritative. The published baseline remains `strudel-lsp-server@1.0.0` from tag `v1.0.0` at commit `447736d3d1664e34d17e9fe6b5394e64f4327518`.
- Historical ADR status statements, `docs/ROADMAP_ARCHIVE.md` and published release evidence remain immutable; only current-state wording changes.
- No source behaviour, parser, metadata source version, dependency, package version, tag, registry state or published release is changed by this decision.

Recommendation: keep Phase 31 unaccepted until a separate acceptance gate is requested. Any later release must also satisfy the ADR-125 exact-tag-policy preflight and the explicit version, tag and operator requirements in ADR-084 and ADR-085.

Implementation note: on linux-x64 with Node `v26.13.1` and npm `11.20.0`, `npm run check` passed strict TypeScript, ESLint, Prettier, 291 typeref API pages and 268/268 tests; `git diff --check` was clean. Corpus and benchmark suites were not rerun because this decision changes acceptance records and contract tests only, not source behaviour. No version bump, tag, changelog release section, publication or registry mutation was performed.

## ADR-134 — Phase 31 acceptance

Status: accepted on 2026-11-29 as a Phase 31 acceptance gate. After ADR-108 authorized Phases 30 and 31 for `v1.1.0` roadmap work, ADR-132 verified all five Phase 31 exit criteria, and ADR-133 accepted Phase 30, the user explicitly instructed that Phase 31 be accepted as well. This decision accepts Phase 31 only as a completed roadmap phase. It does not select `v1.1.0` as a released version, bump the package version, create a tag, add a changelog release section, publish, mutate the registry, expose a compatibility setting, expand the supported matrix, change the parser pin or authorize any release action.

Problem: Phase 31 has nine completed tasks and five verified exit criteria, but `docs/ROADMAP.md` still labels it authorized and unaccepted. A separate gate must classify the accumulated design, advisory, preflight, research and toolchain work under ADR-063, distinguish acceptance from authorization and verification, and keep every release action outside this decision.

Evidence:

- ADR-108 authorized Phase 31 investigation, validation and roadmap-preparation work while explicitly withholding phase acceptance, version, tag, publication, workflow, dependency and registry changes.
- ADR-132 verified all five Phase 31 exit criteria and checked them in `docs/ROADMAP.md`. It records that no compatibility setting was exposed, no support-matrix claim was expanded, no parser or metadata source pin changed, no workflow published automatically and no dependency version changed.
- ADR-121 records an unexposed multi-snapshot metadata design; ADR-122 pins `tree-sitter-strudel@2.0.3` with `%` and `??` remaining upstream gaps; ADR-123 records advisory platform evidence without altering the supported matrix.
- ADR-124 records a narrow build-time runtime-resolution path without an extractor or capability; ADR-125 records that no exact `v1.1.0` tag policy exists and operator action is required before any future controlled publish.
- ADR-126 retains the minimal package allowlist and provenance-only evidence surface; ADR-127 and ADR-130 record the closed upstream TypeDoc gate; ADR-128 quarantines prototype directories in place; ADR-129 retains the blocking runtime and advisory full audit split; ADR-131 replaces TypeDoc with exact-pinned typeref and removes the local backport.
- Before this decision `npm run check` passed strict TypeScript, ESLint, Prettier, 291 typeref API pages and 268/268 tests under ADR-133. No release authorization naming an exact version, Git tag and operator accompanies this acceptance.

Decision:

- Accept Phase 31 as complete under ADR-063. Classify the accumulated scope as research, advisory, preflight and development-toolchain outcomes with no release. Any future user-facing compatibility or version selection setting remains an additive MINOR candidate requiring its own accepted ADR, contract tests, documentation and explicit exposure decision.
- Label Phase 31 accepted in `docs/ROADMAP.md` and record this acceptance separately from ADR-108's authorization and ADR-132's exit-criteria verification. All nine Phase 31 tasks and five exit criteria remain checked; no checkbox is reopened or changed.
- Keep Phase 30 accepted under ADR-133. Both phases are complete in the active roadmap, but neither acceptance authorizes a registry action.
- Keep the compatibility setting unexposed, advisory platform evidence advisory, `tree-sitter-strudel@2.0.3` and its conservative `%`/`??` gaps, the supported matrix, the minimal package allowlist, the audit split, exact-pinned typeref, the release workflow and all frozen contracts unchanged.
- Do not authorize a version bump, changelog release section, Git tag, controlled publish, provenance or smoke evidence, GitHub release or other registry mutation. Any release still requires the ADR-125 tag-policy preflight and separate explicit authorization under ADR-084 and ADR-085.
- Update `docs/ROADMAP.md`, `docs/LSP_FEATURES.md`, `docs/TESTING_STRATEGY.md`, `CHANGELOG.md` and `test/releaseWorkflow.test.ts` to reflect accepted current state while leaving point-in-time ADR and release evidence unchanged.

Rationale: the phase gate separates evidence-backed work from publication. Phase 31's task set and safety criteria are verified, and its outcomes are advisory or development-toolchain changes with no published contract impact. Recording acceptance makes the roadmap truthful without turning advisory platform evidence into a support promise, a design-only setting into an exposed contract, or phase completion into publication authority.

Consequences:

- Phase 31 is complete in the active roadmap. Phases 28–31 are all accepted; no active phase authorizes a registry action.
- Frozen-baseline, negative-capability, configuration and diagnostic-code contract tests remain authoritative. The published baseline remains `strudel-lsp-server@1.0.0` from tag `v1.0.0` at commit `447736d3d1664e34d17e9fe6b5394e64f4327518`.
- Historical ADR status statements, `docs/ROADMAP_ARCHIVE.md` and published release evidence remain immutable; only current-state wording changes.
- No compatibility setting, support-matrix expansion, parser or metadata source pin change, dependency, package version, tag, registry state or published release is changed by this decision.

Recommendation: select no release from roadmap acceptance alone. Any later release must satisfy the ADR-125 exact-tag-policy preflight and the explicit version, tag and operator requirements in ADR-084 and ADR-085; advisory platform results alone never justify a support-matrix claim.

Implementation note: on linux-x64 with Node `v26.13.1` and npm `11.20.0`, `npm run check` passed strict TypeScript, ESLint, Prettier, 291 typeref API pages and 269/269 tests; `git diff --check` was clean. Corpus and benchmark suites were not rerun because this decision changes acceptance records and contract tests only, not source behaviour. No version bump, tag, changelog release section, publication or registry mutation was performed.

## ADR-135 — Documented sound example candidates

Status: accepted on 2026-11-29 as an additive completion/hover improvement. This decision changes no Tree-sitter grammar or CST, semantic fact, diagnostic code, capability, trigger character, setting, metadata snapshot, package version, tag, changelog release section or publication state. Mini-notation parsing remains in `strudel-lsp-server`; the committed `tree-sitter-strdl` grammar continues to treat mini notation as opaque string content.

Problem: mini-notation step completion previously offered only source-local literal `samples({...})` keys and explicitly injected catalog sample records. The production server injects no sample records (`src/server.ts:158`), so users receive no sound-name suggestions beyond their own literal maps even though the pinned official metadata snapshot contains documented `s(...)`/`sound(...)` examples. ADR-088 fails the completeness gate for an unknown-sample diagnostic, so any improvement must remain a non-authoritative suggestion source rather than a validity claim.

Evidence:

- `src/languageDatabase/generated.ts` is the committed, pinned snapshot `strudel-1.2.6:a296462c` derived from the sources recorded in ADR-014. Its `generated.symbols[].examples` contain official JSDoc examples, including quoted `s(...)` and `sound(...)` calls.
- A deterministic scan of those examples yields 53 distinct sound-like names with their owning record and, where present, source file and line. Names are deduplicated and sorted; the extractor is cached per snapshot identity in `src/features/documentedSounds.ts`.
- ADR-088 establishes that Strudel sample registration is open-ended through mutable maps, aliases, imports and runtime registration. It permits finite built-in or documented subsets for completion and hover with provenance, but rejects any global `unknown-sample` diagnostic or completeness claim.
- ADR-124 records that the LSP process must not import Strudel runtime modules. This extractor reads only the already committed metadata snapshot; no network, filesystem or runtime import is added.
- ADR-117 keeps step text outside the semantic-token model and forbids inferring unknown sample identity or runtime pitch from it. ADR-088 keeps the seven-code diagnostic vocabulary frozen and explicitly rejects `unknown-sample`.
- The feature-layer tests use a synthetic snapshot to prove local keys first, injected catalog records second, documented examples third, deduplication, pinned provenance text, `s`/`sound` owner scoping, no `note` leakage, no error diagnostics and no frozen-code violation.

Decision:

- Extract sound names only from quoted first arguments of `s(...)`, `sound(...)`, `.s(...)` and `.sound(...)` in `snapshot.generated.symbols[].examples`. Accept identifier-like atoms with a leading letter, reject a small URL-scheme exclusion set, deduplicate by exact name and preserve the first owning `recordName`, `sourceFile` and `sourceLine` as provenance.
- Append the sorted documented examples after source-local literal keys and explicitly injected catalog records in `provideMiniNotationStepCompletion`, for owners `s` and `sound` only. Candidate detail is `documented sound example`; documentation names the pinned record and location, the catalog version, and states that the list is not a complete catalog.
- Add matching hover for an exact documented name after local-key and catalog-record checks, again only for `s` and `sound`, with the same non-completeness statement and owner annotation.
- Treat every extracted name as a presentation fact. Do not create sample references, semantic symbols, semantic tokens, diagnostics, quick fixes, settings or capabilities from it. An unmatched step remains silent exactly as before.
- Do not change `grammar.js`, generated parser artifacts, queries, node types, metadata generation, runtime imports, package version, release notes or publication state.

Rationale: the pinned examples are authoritative evidence that a name was shown in official documentation, but they are not authoritative evidence that a name is currently loaded or valid. Surfacing them after stronger local and injected sources improves completion usefulness without crossing ADR-088's completeness boundary. Keeping the extraction in the feature layer preserves the existing separation between syntax parsing and semantic interpretation.

Consequences:

- `s`/`sound` step completion lists can be longer and may include names absent from local maps or a catalog. Ordering preserves stronger facts first, and exact duplicate labels are kept once.
- Hover can explain a documented name, but never claims runtime availability or validity. Diagnostics, semantic tokens, references and capabilities remain byte-compatible with the frozen contracts.
- Regenerating metadata may change the candidate set; that diff must be reviewed like other generated-fact changes. Future authoritative sample catalog work still requires a new ADR that reopens ADR-088's gate.
- No phase is accepted by this decision, and no release action is authorized. Any future release still requires the ADR-125 tag-policy preflight and explicit authorization under ADR-084 and ADR-085.

Implementation note: on linux-x64 with Node `v26.13.1` and npm `11.20.0`, `npm run check` passed strict TypeScript, ESLint, Prettier, 294 typeref API pages and 272/272 tests; `git diff --check` was clean. `npm run validate:corpus` passed 484 examples with 482 clean parses and two known gaps. `npm run benchmark:check` passed all 20 baseline workloads within thresholds with two advisory workloads; `completion-medium` reported 0.185/0.215/0.225 ms p50/p95/p99. `npm run verify:contents` passed the 177-file allowlist. No version bump, tag, changelog release section, publication or registry mutation was performed.

## ADR-136 — v1.1.0 release authorization

Status: accepted on 2026-11-29. The user explicitly authorized publication of exactly `strudel-lsp-server@1.1.0` from exactly tag `v1.1.0`, with `pedrozappa` as the named release operator, through `.github/workflows/release.yml` using the controlled OIDC workflow and `npm-release` approval. This authorization permits the local version bump, versioned changelog and release notes, exact-candidate validation and commit, addition of the exact `v1.1.0` deployment tag policy, creation and push of the exact annotated tag, controlled publication, post-publication smoke checks and a GitHub release generated from the exact candidate. It does not permit a local publish, the ADR-049 bootstrap exception, deprecation, dist-tag changes, unpublishing, retagging or any other registry mutation. Recording this ADR does not itself bump the version, create a tag, start the workflow, publish a package or create a GitHub release.

Problem: Phases 28 through 31 were accepted under ADR-100, ADR-107, ADR-133 and ADR-134, and ADR-135 added one further additive completion/hover improvement. Those decisions classified MINOR and PATCH candidates but explicitly selected no release. ADR-125 recorded that the `npm-release` environment had no exact `v1.1.0` tag policy and that the wildcard `v*` branch policy is insufficient. Under ADR-084 and ADR-085, publication requires a separate authorization naming the exact npm version, immutable Git tag and operator.

Evidence: the authorization was given through a direct question naming exact npm version `strudel-lsp-server@1.1.0`, exact tag `v1.1.0`, operator `pedrozappa`, the accumulated additive MINOR/PATCH scope, the controlled OIDC workflow and permission to add the exact `npm-release` tag policy; the selected response was “Authorize exact 1.1.0”. At authorization time, `git ls-remote --tags origin refs/tags/v1.1.0 refs/tags/v1.0.0` returned only `v1.0.0`, `npm view strudel-lsp-server@1.1.0 version` returned `E404`, and a read-only `gh api` deployment-policy check returned exact tag policies through `v1.0.0` plus the `v*` branch policy, with no `v1.1.0` policy. No npm credential, token, password, OTP, recovery code or private key was supplied, read or recorded.

Decision:

- Select exact release identity `strudel-lsp-server@1.1.0`, tag `v1.1.0` and operator `pedrozappa`.
- Release the accumulated additive MINOR and PATCH candidate work from the accepted post-v1 phases: negotiated pull diagnostics, semantic-token range and delta requests, signature-help response ranges, dynamic workspace-folder synchronization, parser-dominant edit indexing, deterministic workspace-symbol ordering, generated and curated signature metadata, documented sound examples, the `tree-sitter-strudel@2.0.3` parser pin and the supporting toolchain and corpus evidence. Research-only ADRs remain documentation outcomes and add no capability.
- Bump `package.json` and both root version fields in `package-lock.json` to `1.1.0`; add a versioned `## [1.1.0]` changelog section and a candidate-only `.github/RELEASE_NOTES_v1.1.0.md`.
- Preserve the published `v1.0.0` contract as historical baseline evidence. The `1.1.0` additions are negotiated or additive within existing surfaces and remove no capability, diagnostic code, severity, configuration key, parser pin or supported-platform claim.
- Run the full local candidate gate on the exact commit that will be tagged, then record an exact local-tag audit before pushing the tag. A separate exact `v1.1.0` deployment tag policy must be verified or created with explicit operator approval before the immutable tag is pushed.
- Use `.github/workflows/release.yml` unchanged. Publication remains conditional on controlled validation, protected-environment approval, OIDC provenance and post-publication smoke checks. Evidence belongs in a separate publication-evidence ADR after verification.
- Recording this authorization does not approve any individual modifying Git command. Each `git add`, `git commit`, `git tag` and `git push` still requires its own explicit per-command approval under `AGENTS.md`.

Rationale: the repository has completed and accepted the work but has no release identity, no exact tag policy and no authority to publish. Selecting the exact version, tag, operator and scope now separates release preparation from the immutable publication trigger. Keeping the controlled workflow unchanged avoids broadening deployment authority; preserving the `v1.0.0` baseline avoids rewriting published evidence.

Consequences:

- Contract tests pin this authorization, the candidate manifest version, the versioned changelog section and the candidate-only release notes while preserving point-in-time records for ADR-084 and ADR-085.
- The exact tagged commit must be revalidated after this preparation. Any changed manifest, lockfile, generated metadata, tarball content or server source invalidates the candidate and requires a new audit.
- `1.0.0` remains the latest published release until the controlled workflow succeeds. This ADR does not claim registry metadata, signatures, provenance, installed-package behaviour or a GitHub release.
- Pushing the tag is the publication trigger and remains a later action with its own explicit command approval.
- A post-publication evidence ADR must record workflow identities, registry and tarball identity, signatures and provenance, clean installs, installed stdio behaviour and the GitHub release after those checks pass.

Recommendation: complete candidate documentation and contracts, run the exact local gate, create the local annotated tag, verify or add the exact `v1.1.0` tag policy, then request separate approval for the tag push and controlled publication. Do not perform a local publish or broaden the release workflow.

Implementation note: on linux-x64 with Node `v26.13.1` and npm `11.20.0`, `npm run check` passed strict TypeScript, ESLint, Prettier, 294 typeref API pages and 273/273 tests; `npm run validate:corpus` passed 484 examples with 482 clean parses and two known gaps; `npm run benchmark:check` passed all 20 baseline workloads within thresholds with two advisory workloads; `completion-medium` reported 0.187/0.212/0.233 ms p50/p95/p99; `npm run verify:contents` previewed 177 files and 218203 bytes; `npm audit --omit=dev` found zero vulnerabilities; and `git diff --check` was clean. No tag, tag policy, registry mutation or GitHub release was created when this note was written.

## ADR-137 — Exact `v1.1.0` candidate audit

Status: accepted on 2026-11-29. This ADR records the exact local annotated tag audit and the exact `npm-release` tag policy for ADR-136's candidate. It is not a second publication authorization, a legal opinion or post-publication evidence. The tag was not pushed, no workflow ran, and no registry mutation or GitHub release occurred. This ADR was written after the tag was created, so it is not part of the tagged tree; the tag object and its target were not changed.

Problem: ADR-136 requires the full candidate gate to be repeated on the exact commit proposed for `v1.1.0`, an exact local-tag audit before the immutable publication trigger is pushed, and an exact `v1.1.0` environment tag policy rather than reliance on the `v*` branch policy. These checks must remain distinct from the controlled workflow's post-publication evidence.

Evidence:

- Tag and policy identity: on linux-x64 with Node `v26.13.1` and npm `11.20.0`, the local annotated tag object `7a7ffcd8e19770a6ba9b10d119266fc33ad8feeb` points to commit `3194bdbb4be602222a1a820a5c10e2637a921bb8`, tree `971f29c0323e848bb166d6f6d12f2eb0565c64e8` and parent `2d43202dbbe8d5d66116d608164c43e542d74930`; `git rev-parse HEAD` and `git rev-parse v1.1.0^{commit}` both returned that commit. `git status --short --branch` showed clean `main...origin/main`. `git ls-remote --tags origin refs/tags/v1.1.0` returned no matching remote tag, and `npm view strudel-lsp-server@1.1.0 version --prefer-online` returned `E404`. A read-only `gh api` check before creation found exact policies through `v1.0.0` plus the `v*` branch policy. The operator-approved exact tag policy `v1.1.0` was then created with id `68777376`; a follow-up `gh api` check returned seven policies, including that exact tag entry. `.github/workflows/release.yml` was unchanged.
- Exact-commit gate: after the release-preparation commit and before the tag audit record was written, `npm run check` passed strict TypeScript, ESLint, Prettier, 294 typeref API pages and 273/273 tests; `npm run validate:corpus` passed 484 examples with 482 clean parses and two known gaps; `npm run benchmark:check` passed all 20 baseline workloads within thresholds with two advisory workloads; `npm run verify:contents`, `npm audit --omit=dev` and `CI=true npm audit` passed; and `git diff --check` was clean.
- Dependency, licence and provenance audits: `npm audit --omit=dev --json` and `CI=true npm audit --json` both reported zero findings across 281 audited dependencies. All 16 declared runtime and development dependencies are exact-pinned, installed at the declared version and carry lockfile `resolved` and `integrity` entries. Observed licence classes are AGPL-3.0-only, AGPL-3.0-or-later, Apache-2.0, MIT and BSD-2-Clause. `npm run generate:metadata` regenerated `src/languageDatabase/generated.ts` from 576 reference records without changing the file or working tree, and a scan of `dist/src` found no `/Users/zedro` path.
- Tarball and release verifier: `npm pack --dry-run --json` produced `strudel-lsp-server-1.1.0.tgz` with 177 entries, 218203 bytes, shasum `e612bbf8722923fbefca5c398cb7b40280705f09` and integrity `sha512-rViK0dkmk9RuTPvQXigEcO5GAEl+Bbqr6f1qAmScFlxfezO6bkiIu3ozDXG7sL7S4dQVRRFJj8VrT0DXUNLCyg==`. Every entry was under `LICENSE`, `README.md`, `package.json` or `dist/src/`. `RELEASE_TAG=v1.1.0 RELEASE_OPERATOR=pedrozappa npm run verify:release` validated the exact tag and commit, manifest, licence notice, executable and matching pack/publish dry-runs without publishing.
- Package and consumer verification: `npm run verify:package` and `npm run verify:consumer` both passed clean ignore-scripts and scripts installs on linux-x64, native parser prebuild loading, isolated npm configuration and installed stdio handshakes.
- Secrets: a scan of 186 tracked files, excluding the two known pattern-reference files `docs/DECISIONS.md` and `test/releaseWorkflow.test.ts`, returned zero npm/GitHub token prefixes, `_authToken` assignments and PEM private-key headers. No matched value was recorded.

Rationale: these checks establish that the artifact referenced by the immutable tag is the audited candidate and that the protected environment will admit the exact tag. Keeping this evidence separate from ADR-136 preserves the point-in-time authorization and prevents a documentation record after tagging from claiming workflow, registry or installed-package results that do not yet exist.

Consequences:

- The exact `v1.1.0` local-tag audit and environment policy tasks are satisfied for commit `3194bdbb4be602222a1a820a5c10e2637a921bb8`.
- No registry mutation, GitHub release, signature, provenance attestation, public-registry install or installed-package evidence exists for `1.1.0` at the time of this record.
- The local `v1.1.0` tag remains unpushed. Pushing it triggers the controlled OIDC publish workflow and requires its own explicit per-command approval under `AGENTS.md`, in addition to ADR-136's release authorization.
- Any changed tag target, manifest, lockfile, generated metadata, tarball content or server source invalidates this audit and requires a new audit before publication.
- Recording this ADR and its contract test after the tag leaves `v1.1.0` pointed at the audited candidate and raises the current working-tree gate from 273/273 to 274/274. The post-tag documentation is not part of the tag and does not change package contents or publication state.

Recommendation: commit this post-tag evidence, then request separate approval for the exact `git push origin v1.1.0` trigger. Monitor the protected workflow, perform post-publication smoke checks and record immutable publication evidence in a separate ADR after verification.

## ADR-138 — `v1.1.0` publication evidence

Status: accepted on 2026-11-29 as the final publication-evidence record under ADR-136. It records the completed controlled release and independent smoke checks. It does not authorize another publication, a patch release, a deprecation, an unpublish, a dist-tag change, a retag or any other registry mutation. It was written after publication, so it is not part of the immutable `v1.1.0` tree.

Inputs: version `1.1.0`, tag `v1.1.0`, immutable release commit `3194bdbb4be602222a1a820a5c10e2637a921bb8`, operator `pedrozappa`, workflow run <https://github.com/PedroZappa/strudel-lsp-server/actions/runs/46305978190>, and versioned release record <https://github.com/PedroZappa/strudel-lsp-server/releases/tag/v1.1.0>.

Evidence:

- Tag and workflow: the operator approved `git push origin v1.1.0` as a separate command; `git ls-remote --tags origin refs/tags/v1.1.0` then returned annotated tag object `7a7ffcd8e19770a6ba9b10d119266fc33ad8feeb`, peeling to the audited commit. Run `46305978190` was triggered by that push on 2026-11-29T20:20:46Z with head ref `v1.1.0` and head SHA `3194bdbb4be602222a1a820a5c10e2637a921bb8`. Validation job `141481268840` completed successfully at 20:23:25Z; publish job `141482070022` started at 20:24:19Z and completed successfully at 20:26:43Z. The workflow was unchanged, used OIDC trusted publishing in the protected `npm-release` environment and contained exactly one `npm publish --access public` step. Environment deployment `8150882268` recorded waiting, queued, in-progress and success states. An attempted API approval returned 422 because the pending request had already been resolved; the publish job proceeded only after the protected environment recorded success, and the agent performed no local publish and handled no npm credential.
- Registry identity: the workflow's bounded `npm view strudel-lsp-server@1.1.0 version --prefer-online` step succeeded before its post-publish checks. Independent `npm view ... --json --prefer-online` output recorded publication time 2026-11-29T20:26:12.940Z, `dist-tags.latest` `1.1.0`, no `deprecated` field, `gitHead` `3194bdbb4be602222a1a820a5c10e2637a921bb8`, AGPL-3.0-only licence, declared engines, name and version matching the manifest, maintainer `pedrozappa`, and publisher `GitHub Actions <npm-oidc-no-reply@github.com>`. The registry tarball had `fileCount` 177, `dist.shasum` `e612bbf8722923fbefca5c398cb7b40280705f09` and `dist.integrity` `sha512-rViK0dkmk9RuTPvQXigEcO5GAEl+Bbqr6f1qAmScFlxfezO6bkiIu3ozDXG7sL7S4dQVRRFJj8VrT0DXUNLCyg==`. An independent download reproduced 218203 bytes, 177 entries and both digests, matching ADR-137's local pack.
- Signatures and provenance: the workflow's isolated install reported 10 packages with verified registry signatures and 3 verified attestations. `npm audit signatures --json --include-attestations` in the checkout reported 51 verified packages with `invalid: []` and `missing: []`. The registry exposed two signatures and two attestations for `strudel-lsp-server@1.1.0`. The subjects were `pkg:npm/strudel-lsp-server@1.1.0` with SHA-512 digest `ad588ad1d92693d46e4cfbd05e280470ee4600497e05baabe9fd6a02649c165c5f7b33ba6e4888bb7a330d71bbb0bed2e1d4154511498fc56b4f40d750d2c2ca`, equal to the decoded published integrity. The SLSA v1 predicate named workflow ref `refs/tags/v1.1.0`, repository `https://github.com/PedroZappa/strudel-lsp-server`, path `.github/workflows/release.yml`, resolved dependency `git+https://github.com/PedroZappa/strudel-lsp-server@refs/tags/v1.1.0` at commit `3194bdbb4be602222a1a820a5c10e2637a921bb8`, GitHub-hosted builder and invocation `https://github.com/PedroZappa/strudel-lsp-server/actions/runs/46305978190/attempts/1`.
- Clean installs and stdio: on linux-x64 with Node `v26.13.1` and npm `11.20.0`, fresh-cache isolated installs outside the repository used the public registry with no repository `.npmrc`: a local prefix with `--ignore-scripts --prefer-online` and a global prefix with `--prefer-online`. Both produced manifests with name `strudel-lsp-server`, version `1.1.0`, licence `AGPL-3.0-only`, executable `./dist/src/server.js` (normalised to `dist/src/server.js` in registry metadata), Node `^24.0.0 || ^26.0.0` and npm `>=11 <12`; the installed `LICENSE` contained the AGPL notice, `npm ls -g` reported `strudel-lsp-server@1.1.0`, and the native parser prebuild loaded. The installed global shim completed `initialize`, `initialized`, `shutdown` and `exit` over stdio with completion, definition and workspace-symbol capability assertions and exit code zero. No checkout server entry point was used for that check.
- Environment and release record: no token, password, OTP, recovery code, private key or private configuration value was read or recorded. The GitHub release for `v1.1.0` is created from the exact tag with no binary assets and with `.github/RELEASE_NOTES_v1.1.0.md` as its body. `CHANGELOG.md`, `README.md`, `docs/ROADMAP.md`, `docs/LSP_FEATURES.md`, `docs/TESTING_STRATEGY.md` and `test/releaseWorkflow.test.ts` distinguish ADR-136/ADR-137 point-in-time records from the published state recorded here.

Rationale: the controlled workflow repeated the exact-commit gate and published only the immutable, audited tag. Independent registry, tarball, signature, provenance, install and stdio checks confirm that the public artifact is the audited candidate. Keeping this evidence separate from earlier records preserves the point-in-time authorization and audit boundaries.

Consequences:

- `strudel-lsp-server@1.1.0` is published and is the latest registry release; `1.0.0` and earlier releases remain available as historical evidence.
- No local publish, republish, deprecation, dist-tag change, unpublish, retag, second publish or other registry mutation occurred.
- ADR-136's authorization and ADR-137's pre-push audit remain historical records; neither claimed workflow, registry or installed-package results that did not exist at the time.
- Post-publication documentation and this ADR are not part of the immutable tag or tarball. Adding the publication-evidence contract reconciles the working-tree gate from 274/274 to 275/275 without changing package contents.
- Any future release requires its own exact authorization, candidate gate, immutable tag and controlled publication.

Recommendation: treat `1.1.0` as the current published release. Record defects through a separately authorized new version and do not change the immutable tag, registry metadata or dist-tags without explicit operator approval.

## ADR-139 — Working-tree adoption of `strudel-formatter`

Status: accepted on 2026-12-02 as a working-tree implementation decision. It does not authorize a version bump, tag, publication, deprecation or any registry mutation, and it does not alter the immutable `1.1.0` artifact.

Context: published `1.1.0` implements conservative indentation-only formatting. The independent `strudel-formatter@0.1.0` package provides syntax-aware formatting and a dependency-free LSP adapter, but its `SPEC.md` §22 integration row cannot be closed until an external LSP server adopts it. Formatter `0.1.0` is packaged but not published to npm, and its `exports` map exposes CommonJS `require` entry points only.

Decision:

- Declare `strudel-formatter` as an exact `file:../strudel-formatter` dependency until the registry version is available. The installed checkout must be version `0.1.0` and built. Load both entry points through `createRequire` with typed local interfaces; no formatter source, grammar or formatting rule is copied into this repository and no LSP dependency is added to the formatter.
- `textDocument/formatting` calls `createFormatter(config).format(source, config)` and returns `fullDocumentEdit(source, result)`. `textDocument/rangeFormatting` converts LSP positions with `rangeToSourceRange`, calls `formatter.formatRange(source, range, config)` and returns a whole-document edit for now; a narrower edit requires a verified diff. Unchanged results (`changed: false`) return no edits.
- Map `tabSize` and `insertSpaces` to `tabWidth` and `useTabs`, keeping the existing 1–8 bound and two-space fallback. Workspace/document configuration precedence, version checks, cancellation and concurrent requests stay in the server.
- Advertise the two formatting capabilities only when the dependency loads at startup. `FormatterConfigError`, `FormatterParserError` and `FormatterInternalError` are logged through `connection.console` and produce no edits. Formatter diagnostics remain informational and never replace server diagnostics.
- CI checks out and builds formatter commit `e8deeac7bc43270da44823d96bb845eedcfe0f62` beside the server checkout; isolated package and consumer verification stage a built copy relative to their temporary installs. The `formatting-medium` benchmark now measures formatter delegation, so its baseline and thresholds were regenerated deliberately for the changed workload.

Rationale: this closes the formatter's external-adoption gap without duplicating formatting rules or adding an editor dependency. Whole-document edits are valid because the formatter preserves regions outside its safe range; narrowing them without a diff would risk unverified edits. Graceful capability gating keeps the server usable when the interim local dependency is absent.

Consequences:

- The working tree has formatter-backed formatting; published `1.1.0` keeps indentation-only behaviour and its published dependency set.
- A real consumer install of a tarball built from this tree requires the local dependency path to exist. Publication and clean consumer installs from npm remain blocked until `strudel-formatter@0.1.0` is published and the dependency is deliberately changed to the exact registry version.
- The frozen capability matrix is unchanged when the formatter loads; when it does not, the two formatting capabilities are omitted instead of returning empty edits from unimplemented handlers.
- Protocol tests cover whole-document and range output equality with `createFormatter`, option propagation, Unicode/CRLF offsets, empty and invalid documents, stale versions, cancellation, concurrent requests and document sync. The adoption commit and passing CI run are the external evidence required by the formatter's M6 matrix.

## ADR-140 — Replace the interim formatter dependency with the registry release

Status: accepted on 2026-12-02. It supersedes only the interim dependency and CI-staging decision in ADR-139; that decision's formatter implementation, capability gating and protocol evidence remain authoritative. This decision changes working-tree dependencies and workflows only. It does not accept a phase, select a version, bump the manifest, create a tag, add a changelog release section, publish, mutate the registry or alter the published `1.1.0` artifact.

Problem: ADR-139 declared `strudel-formatter` as `file:../strudel-formatter` and staged a built checkout in CI because the formatter was not yet on npm. Its own consequences record that publication and clean consumer installs remain blocked until `strudel-formatter@0.1.0` is published and the dependency is deliberately changed to the exact registry version. That condition is now satisfied.

Evidence:

- npm reports `strudel-formatter@0.1.0` live, published `2026-12-02T13:37:02.798Z`, with `dist-tags.latest: 0.1.0`. The placeholder `0.0.0-stage` is not `latest`, so no dist-tag correction is needed.
- An isolated install and 11 runtime checks verified the formatter API, `strudel-formatter/lsp` adapters, mini-notation and comment preservation, UTF-16/CRLF mapping, malformed input and config errors.
- ADR-139 already implemented the formatter delegation, capability gating and stdio protocol coverage; duplicating that work is unnecessary.

Decision:

- **Pin `strudel-formatter@0.1.0` exactly** in `package.json` and `package-lock.json`, replacing the `file:` dependency and removing the `../strudel-formatter` lock entry.
- **Remove the CI formatter checkout/symlink steps** added by ADR-139 from `.github/workflows/ci.yml`, `compatibility.yml`, `platform-advisory.yml` and `release.yml`. CI installs the exact registry version as a normal runtime dependency.
- **Keep the ADR-139 formatter implementation and tests unchanged.** The server continues to advertise formatting capabilities only when the module loads and to map standard LSP `tabSize`/`insertSpaces` to formatter options.
- Classify this as working-tree dependency maintenance completing ADR-139, not as a release. The eventual version choice remains a separate explicit decision.

Rationale: the registry release removes the local-path exception, makes clean consumer installs reproducible without a sibling checkout, and closes the adoption handoff recorded in ADR-139 without changing editor-visible behaviour.

Consequences:

- `npm ls strudel-formatter --depth=0` resolves the registry tarball, not a local symlink.
- `npm run verify:package` covers clean offline installs and the native parser prebuild with the exact dependency.
- No version bump, tag, changelog release section or registry mutation was performed.

Implementation note: validation results are recorded in `docs/TESTING_STRATEGY.md` after the relevant checks are run.

## ADR-141 — Upgrade the parser pin to 2.1.0 with a compatibility projection

Status: accepted on 2026-12-02 as a working-tree dependency and adapter decision under ADR-065. It does not accept a roadmap phase, authorize a release, change the package version, tag, changelog release section or registry state, or alter any published artifact.

Problem: `tree-sitter-strudel@2.1.0` was published on 2026-12-02, 20 commits after the pinned `2.0.3`. It adds a mini-notation CST inside string and template arguments: 19 `mini_*` node types, `template_chars`, and new operator tokens. Upgrading directly changes `nodeAt` results, mini-notation diagnostics, quick fixes, import-path completion and template attachment, all of which are frozen v1 behaviour backed by ADR-069, ADR-091 and ADR-093. ADR-065 requires an explicit decision, corpus validation and compatibility evidence for any parser pin change.

Evidence:

- npm records `tree-sitter-strudel@2.1.0` with `AGPL-3.0-only`, peer `tree-sitter ^0.25.0`, tarball `https://registry.npmjs.org/tree-sitter-strudel/-/tree-sitter-strudel-2.1.0.tgz`, integrity `sha512-fqaQF9Qrroll898FXuEtgVgySU6HD6PZeF1qzLJS8oMPKc1mhE/joOZJDV02dPzzrQ/mWdvur3kznmPQfKPtMg==` and shasum `c35edbbf78114952c7426f3fa80a6dcf6bad6930`. The licence and peer range remain compatible with `tree-sitter@0.25.1` and the project's AGPL-3.0-or-later licence.
- The upstream v2.0.3...v2.1.0 comparison adds mini-notation grammar, queries and corpus expectations. No grammar, generated parser, binding or query file is copied into this repository.
- A direct pin upgrade produced 14 failing tests: pin assertions plus real regressions in `nodeAt`, mini diagnostics, quick fixes, import-path completion and template attachment.

Decision:

- **Pin `tree-sitter-strudel@2.1.0` exactly** in `package.json` and `package-lock.json`, keeping `tree-sitter@0.25.1`.
- **Project the new mini CST out at the Tree-sitter adapter boundary.** `src/syntax/kinds.ts` names the omitted parser types; `src/syntax/treeSitterSyntaxAdapter.ts` drops `mini_*` nodes and `template_chars`, suppresses error/missing children hosted by string and template nodes, restores fragmented opaque string literals into one `string` node, and recomputes `hasError` from the projected tree. Template substitutions remain visible as `templateSubstitution` children, so ADR-093 is unchanged.
- **Keep the parser-independent `SyntaxDocument` contract stable.** No new `SyntaxKind`, diagnostic code, capability, trigger or setting is introduced. The server's lexer-owned mini-notation AST remains the only source of mini notation analysis and ranges.
- **Regenerate corpus evidence deliberately.** `validation/real-corpus.json` records parser `2.1.0` and the new integrity; the 484 examples still yield 482 clean parses and the same two upstream gaps. The error-node total drops from 3 to 2. The committed benchmark baseline is not repointed; a `2.1.0` regression check passed against it.
- Classify the change under ADR-065/ADR-063 as a compatible dependency update with no independent public contract change, subsumed by the separately authorized formatter-adoption MINOR candidate.

Rationale: the upstream grammar now recognizes constructs the server already analyzes itself. Projecting those nodes keeps one source of truth for mini-notation semantics, preserves the frozen v1 behaviour and avoids a cascading rewrite of semantic and feature layers.

Consequences:

- A parser regression test projects 2.1.0 mini nodes out of the stable tree and verifies opaque string restoration, host operator gaps and template substitutions.
- Pin assertions, corpus expectations and current-state documentation now name `2.1.0`; ADR-122's 2.0.3 evidence remains unchanged.
- No version bump, tag, publication, deprecation, dist-tag change or registry mutation was performed. Published releases keep their recorded pins.

Recommendation: revisit the `%` and `??` upstream gaps only with released upstream evidence under a new ADR, and repeat the parser, corpus, compatibility and benchmark gates for future parser upgrades.

Implementation note: validation results are recorded in `docs/TESTING_STRATEGY.md` after the relevant checks are run.

## ADR-142 — v1.2.0 release authorization

Status: accepted on 2026-12-02. The user explicitly authorized publication of exactly `strudel-lsp-server@1.2.0` from exactly tag `v1.2.0`, with `pedrozappa` as the named release operator, through `.github/workflows/release.yml` using the controlled OIDC workflow and `npm-release` approval. This authorization permits the local version bump, versioned changelog and release notes, exact-candidate validation and commit, verification or operator creation of the exact `v1.2.0` deployment tag policy, creation and push of the exact annotated tag, controlled publication, post-publication smoke checks and a GitHub release generated from the exact candidate. It does not permit a local publish, the ADR-049 bootstrap exception, deprecation, dist-tag changes, unpublishing, retagging or any other registry mutation. Recording this ADR does not itself create a tag, start the workflow, publish a package or create a GitHub release.

Problem: the reconciled working tree contains the additive MINOR formatter adoption (ADR-139/ADR-140) and the compatible parser pin upgrade (ADR-141). Published `1.1.0` remains the latest release and does not contain these changes. Under ADR-063 and the ADR-084/ADR-136 precedent, publication requires a separate authorization naming the exact npm version, immutable Git tag and operator, and an exact deployment tag policy rather than reliance on the `v*` branch policy recorded in ADR-125.

Evidence: the authorization was given through a direct question naming exact npm version `strudel-lsp-server@1.2.0`, exact tag `v1.2.0`, operator `pedrozappa`, the additive MINOR classification and the release-preparation scope; the selected response was "Authorize exact 1.2.0 / v1.2.0 / pedrozappa (Recommended)". At authorization time `npm view strudel-lsp-server dist-tags.latest` returned `1.1.0`, `npm view strudel-lsp-server@1.2.0 version --prefer-online` returned `E404`, and `git ls-remote --tags origin refs/tags/v1.2.0` returned no matching tag. No npm credential, token, password, OTP, recovery code or private key was supplied, read or recorded.

Decision:

- Select exact release identity `strudel-lsp-server@1.2.0`, tag `v1.2.0` and operator `pedrozappa`.
- Release the reconciled additive MINOR scope: exact registry `strudel-formatter@0.1.0` for whole-document and range formatting with formatter-load capability gating and LSP error logging, removal of the interim CI/local-path staging, and the exact `tree-sitter-strudel@2.1.0` pin with the compatibility projection that preserves the stable syntax contract. Published `1.1.0` and earlier artifacts remain unchanged.
- Bump `package.json` and both root version fields in `package-lock.json` to `1.2.0`; add a versioned `## [1.2.0]` changelog section and a candidate-only `.github/RELEASE_NOTES_v1.2.0.md`.
- Preserve the published `1.1.0` capability and configuration contracts. No capability, trigger, diagnostic code, severity, configuration key, support-matrix claim or Strudel language interpretation is removed or made incompatible. Formatting output changes from indentation-only to formatter-backed edits; the release notes call this out explicitly.
- Run the full local candidate gate on the exact commit that will be tagged, then record an exact local-tag audit before pushing the tag. An exact `v1.2.0` deployment tag policy must be verified or created with explicit operator approval before the immutable tag is pushed.
- Use `.github/workflows/release.yml` unchanged. Publication remains conditional on controlled validation, protected-environment approval, OIDC provenance and post-publication smoke checks. Evidence belongs in a separate publication-evidence ADR after verification.
- Recording this authorization does not approve any individual modifying Git command. Each `git add`, `git commit`, `git tag` and `git push` still requires its own explicit per-command approval under `AGENTS.md`.

Rationale: the repository has reconciled and validated the candidate work but has no `1.2.0` identity, tag policy or authority to publish. Selecting the exact version, tag, operator and scope now separates release preparation from the immutable publication trigger while keeping the controlled workflow and frozen v1 contract intact.

Consequences:

- Contract tests pin this authorization, the candidate manifest version, the versioned changelog section and the candidate-only release notes while preserving point-in-time records for ADR-084 and ADR-136.
- The exact tagged commit must be revalidated after this preparation. Any changed manifest, lockfile, generated metadata, tarball content or server source invalidates the candidate and requires a new audit.
- `1.1.0` remains the latest published release until the controlled workflow succeeds. This ADR does not claim registry metadata, signatures, provenance, installed-package behaviour or a GitHub release.
- Pushing the tag is the publication trigger and remains a later action with its own explicit command approval.
- A post-publication evidence ADR must record workflow identities, registry and tarball identity, signatures and provenance, clean installs, installed stdio behaviour and the GitHub release after those checks pass.

Recommendation: complete candidate documentation and contracts, run the exact local gate, create the local annotated tag, verify or add the exact `v1.2.0` tag policy, then request separate approval for the tag push and controlled publication. Do not perform a local publish or broaden the release workflow.

Implementation note: validation results are recorded in `docs/TESTING_STRATEGY.md` after the relevant checks are run.

## ADR-143 — Exact `v1.2.0` candidate audit

Status: accepted on 2026-12-02. This ADR records the exact local annotated tag audit and the current `npm-release` tag-policy state for ADR-142's candidate. It is not a second publication authorization, a legal opinion or post-publication evidence. The tag was not pushed, no workflow ran, no registry package or GitHub release was created and no unpublish, deprecation, retag or dist-tag change occurred. This ADR was written after tag creation, so it is not part of the tagged tree; the tag object and its target were not changed.

Evidence:

- Tag and tree identity: the local annotated tag object `a8035648a6ba637afad6a759fcaf6ad2aba7fed2` points to commit `9b04d49b406c14153ec4325be59086b6d5ea6e2d`, tree `bfe41b8b905f78688d428ec734ec6a8c2249d348` and parent `1b947dc3e3327484e7672b26972c5d9912724c75`; `git rev-parse v1.2.0^{commit}` and `git rev-parse HEAD` both return that commit. `git status --short --branch` showed clean `main...origin/main`, ahead by one commit. `git ls-remote --tags origin refs/tags/v1.2.0` returned no remote tag and `npm view strudel-lsp-server@1.2.0 version --prefer-online` returned `E404`.
- Exact-commit gate: after the candidate commit and before this record, `npm run check` passed strict TypeScript, ESLint, Prettier, typeref API check and 294/294 tests on darwin-arm64 with Node `v26.8.2`; `npm run validate:corpus` passed 484 examples with 482 clean parses and two known gaps; `npm run benchmark:check` passed all 20 baseline workloads with two advisory workloads; `npm run verify:contents` previewed 177 files and 220987 bytes; `npm audit --omit=dev --json` reported zero runtime vulnerabilities; and `git diff --check` was clean.
- Tarball and release verifier: `npm pack --dry-run --json` produced `strudel-lsp-server-1.2.0.tgz` with 177 entries, shasum `32788d1165ef498dbc2a354c827c9c6d380253af` and integrity `sha512-vJ6IGjX+Lq5gso4xhMsrajTgv4f3rzNiHPyNQio1srBtbZyj/Zoo3ro532TjYcHzjMbZQk2Odhxtm31iDnH/7Q==`. `RELEASE_TAG=v1.2.0 RELEASE_OPERATOR=pedrozappa npm run verify:release` validated the exact tag and commit, manifest, licence notice, executable and matching pack/publish dry-runs without publishing.
- Dependency and licence state: `package.json` and the lockfile pin `tree-sitter@0.25.1`, `tree-sitter-strudel@2.1.0`, `strudel-formatter@0.1.0`, `vscode-languageserver@11.0.1` and `vscode-languageserver-textdocument@1.0.16` exactly. The formatter uses the registry tarball, not a local `file:` path; CI and verification no longer stage a formatter checkout. AGPL-3.0-or-later is consistent across project, parser and formatter.
- Tag policy: an initial read-only `gh api` check of the `npm-release` environment returned seven policies: exact tag policies through `v1.1.0` plus the `v*` branch policy. With the explicit approval recorded in ADR-142, the exact `v1.2.0` tag policy was created through `gh api` with id `69230260`; a follow-up read-only check returned that exact tag entry. The wildcard branch policy alone remains insufficient under ADR-125.

Rationale: these checks establish that the artifact referenced by the immutable local tag is the audited candidate and expose the one remaining operator-side gate. Keeping this record separate from ADR-142 preserves the point-in-time authorization and prevents a post-tag document from claiming workflow, registry or installed-package results that do not yet exist.

Consequences:

- Pushing `v1.2.0` is the publication trigger and remains a later action with its own explicit command approval; the exact tag policy now exists.
- No claim is made about registry metadata, signatures, provenance, installed-package behaviour or a GitHub release for `1.2.0`.
- `1.1.0` remains the latest published release.

Recommendation: the exact `v1.2.0` tag policy is in place. Request separate approval for the tag push and controlled workflow; do not push the tag or publish locally before then.

## ADR-144 — `v1.2.0` publication evidence and visibility-race correction

Status: accepted on 2026-12-02 as the final Phase 27-equivalent publication record for ADR-142. It records completed publication and smoke evidence after ADR-143's exact tag audit. It does not authorize another publication, a patch release, a deprecation, an unpublish, a retag, a dist-tag change or any other registry mutation.

Problem: ADR-142 authorized the exact `1.2.0` controlled publication and ADR-143 verified the immutable local tag and exact tag policy. The controlled workflow's publish step succeeded, but its final registry-visibility wait failed, so the workflow concluded `failure` and the GitHub release step never ran. The public registry did contain the correctly published package shortly afterward. This decision records that race as point-in-time evidence and prevents a false "workflow success" claim or an unnecessary republish.

Evidence:

- Workflow: run `46933854728` at candidate commit `9b04d49b406c14153ec4325be59086b6d5ea6e2d`, exact tag `v1.2.0` and tag object `a8035648a6ba637afad6a759fcaf6ad2aba7fed2`. Validation job `143649934660` completed with `success`. Publish job `143650526359` logged `+ strudel-lsp-server@1.2.0`, "Publishing to https://registry.npmjs.org/ with tag latest and public access", and a signed provenance statement at transparency-log index `4219132127`. The workflow's visibility loop ran 12 attempts from `17:38:21Z` through `17:41:24Z` and reported `strudel-lsp-server@1.2.0 never became visible`. npm recorded the publication at `2026-12-02T17:41:29.048Z`, five seconds after the final check, so the overall workflow conclusion was `failure` while the publish itself succeeded. No republish was attempted.
- Registry identity: `dist-tags.latest` is `1.2.0`, `gitHead` is `9b04d49b406c14153ec4325be59086b6d5ea6e2d`, licence `AGPL-3.0-only`, maintainer `pedrozappa`, engines `^24 || ^26` / npm `>=11 <12`, `fileCount` 177, shasum `32788d1165ef498dbc2a354c827c9c6d380253af`, integrity `sha512-vJ6IGjX+Lq5gs[...]hxtm31iDnH/7Q==`. Two registry signatures were present.
- Provenance: the registry attestation endpoint returned two attestations, including SLSA v1. Its subject digest hex `bc9e881a35fe2eae60b28e3184cb2b6a34e0bf87f7af33621cfc8d422a35b2b06d6d9ca3fd9a28deba39df64e361c1f38cc6d9424d8e761c6d9b7d620e71ffed` corresponds to the published sha512 integrity `vJ6IGjX+Lq5...`; `externalParameters.workflow` is ref `refs/tags/v1.2.0`, repository `https://github.com/PedroZappa/strudel-lsp-server`, path `.github/workflows/release.yml`, and `resolvedDependencies` records git commit `9b04d49b406c14153ec4325be59086b6d5ea6e2d`.
- Tarball and clean install: an independently downloaded registry tarball reproduced both digests. A clean `--ignore-scripts` install from npm reported 12 verified registry signatures and 3 verified attestations via `npm audit signatures --include-attestations`; the installed executable completed an `initialize` / `initialized` / `shutdown` / `exit` JSON-RPC handshake, advertised whole-document and range formatting plus completion, returned `null` from shutdown and exited with code 0 with no stderr output.
- GitHub release: because the workflow stopped at the visibility step, no GitHub release was created by it. With explicit operator approval, release `v1.2.0` was created from the exact tag at `2026-12-02T17:44:24Z` with the prepared `.github/RELEASE_NOTES_v1.2.0.md` body (7,916 characters, matching the committed file apart from a trailing newline).
- Release boundary: no local publish, republish, deprecation, unpublish, retag or manual dist-tag change was performed. `1.2.0` became `latest` through the controlled publish itself, not an operator dist-tag edit.

Rationale: distinguishing the successful immutable publication from the failed post-publish visibility check avoids both a false claim and a dangerous republish attempt. The registry metadata, signatures, provenance, tarball digests, clean install and stdio handshake independently establish that the published artifact is the audited candidate.

Consequences:

- `1.2.0` is the latest published release; `1.1.0` and earlier releases remain available and unchanged.
- Future workflow changes should give the registry-visibility check a longer or more tolerant window, but no workflow change is authorized here.
- Published release notes and current-state documentation now describe `1.2.0` as published; historical candidate and tag-audit records remain point-in-time evidence. The immutable `1.2.0` tarball retains its candidate README naming `1.1.0` as latest; the repository README is corrected after publication, and changing the package README requires a separately authorized new release.
- A future correction requires a new version through the same tag-gated workflow, not a replacement of the immutable `1.2.0` artifact.

Recommendation: keep the exact pins and controlled workflow unchanged; investigate the visibility-window timeout as a separate workflow-reliability task with explicit authorization.

Implementation note: validation results are recorded in `docs/TESTING_STRATEGY.md`. No further registry mutation is authorized by this decision.

## ADR-145 — Remediate Dependabot alert 73 (`cross-spawn`)

Status: accepted on 2026-12-02. This records a development-tooling lockfile remediation after the `1.2.0` publication. It does not change the published artifact, the manifest dependency set, a declared pin, a capability, a tag, the registry state or a GitHub release.

Problem: GitHub Dependabot alert 73 reported a critical command-injection advisory (GHSA-ghv9-86vm-4v8m) for `cross-spawn@7.0.6`, a transitive development dependency of `eslint@9.33.0` (`cross-spawn: ^7.0.6`). The vulnerable range is `>=7.0.0 <7.1.0`. The dependency is not present in the published runtime artifact, which contains only `dist/src`, `package.json` and `LICENSE`, but the open alert remained on the default branch.

Evidence:

- `npm ls cross-spawn --all` showed only `eslint@9.33.0 → cross-spawn@7.0.6`; no runtime dependency path exists.
- npm's advisory data reported `fixAvailable: true` with range `7.0.0 - 7.0.6`; `cross-spawn@7.1.2` is the patched release in the `7x` line and satisfies ESLint's declared `^7.0.6` range. Its licence is MIT and its engine floor (`>=8`) is below the project's Node floor.
- `npm audit fix --package-lock-only` changed exactly one lockfile entry, `node_modules/cross-spawn` 7.0.6 → 7.1.2 with integrity `sha512-8BPK2r+sKWC8sDinRwLwrFMq2lXTBBwzYYEB9LiCznfMurOi4FOvQflq3XOLGG+HPdMSVpe+k/s96+AtDEOgPg==`; no `package.json` field changed.
- After `npm install`, `npm ls cross-spawn --all` reports 7.1.2 and `npm audit --json` reports zero vulnerabilities across all severities. `npm run check` passes typecheck, lint, formatting, typeref and 296/296 tests; `git diff --check` is clean.

Decision: keep the lockfile upgrade to `cross-spawn@7.1.2`. Do not add an `overrides` entry, bump ESLint, change the manifest dependency set or create a new release. The change is a development-only transitive patch within an existing declared range, so it has no public contract impact under ADR-063 and does not require a version bump under ADR-065.

Rationale: the smallest sufficient remediation updates the vulnerable package inside its allowed range without broadening dependency policy or disturbing the published artifact. An override would add permanent policy for a one-off lockfile issue and would conflict with the recorded absence of overrides.

Consequences:

- The default branch no longer carries the vulnerable `cross-spawn` version; GitHub Dependabot should close alert 73 after its next scan.
- `package.json`, published `1.2.0`, the tag and the registry artifact are unchanged; no republish or deprecation is required.
- Contract tests pin the lockfile version so a future direct or transitive downgrade is visible.

Recommendation: keep npm audit in the existing correctness gates and review future advisories for whether a lockfile-only fix inside a declared range is sufficient.

## ADR-146 — v1.2.1 release authorization

Status: accepted on 2026-12-02. The user explicitly authorized preparing exact `strudel-lsp-server@1.2.1` from exact tag `v1.2.1` with `pedrozappa` as the named release operator. This authorization permits the local version bump, versioned changelog and release notes, exact-candidate validation and commit, verification or operator creation of the exact `v1.2.1` deployment tag policy, creation and push of the exact annotated tag, controlled publication, post-publication smoke checks and a GitHub release generated from the exact candidate. It does not permit a local publish, the ADR-049 bootstrap exception, deprecation, dist-tag changes, unpublishing, retagging or any other registry mutation. Recording this ADR does not itself create a tag, start the workflow, publish a package or create a GitHub release.

Problem: the source tree after `1.2.0` contains a large documentation expansion, a roadmap archival and a lockfile-only development dependency fix, but no release identity for those changes. ADR-063 requires a separate authorization naming the exact npm version, immutable Git tag and operator, and ADR-125 requires an exact deployment tag policy rather than the `v*` branch policy.

Evidence: the authorization was given through a direct question naming exact npm version `strudel-lsp-server@1.2.1`, exact tag `v1.2.1`, operator `pedrozappa` and the candidate-preparation scope; the selected response was "Prepare exact 1.2.1 / v1.2.1 / pedrozappa candidate (Recommended)". At authorization time `npm view strudel-lsp-server dist-tags.latest` returned `1.2.0`, `git tag --list` contained no `v1.2.1`, `git ls-remote` and the GitHub API returned no `v1.2.1` reference or release, and the `npm-release` environment had exact tag policies only through `v1.2.0` plus the `v*` branch policy. No npm credential, token, password, OTP, recovery code or private key was supplied, read or recorded.

Decision:

- Select exact release identity `strudel-lsp-server@1.2.1`, tag `v1.2.1` and operator `pedrozappa`.
- Release the documentation-only PATCH scope: the user manual, Neovim and other-editor guides, worked examples, formatting and contributing guides, protocol reference, known issues, release index, roadmap archive and updated README, plus the documentation contract tests. ADR-145's lockfile-only development fix is recorded as source-tree evidence and does not change the published runtime.
- Bump `package.json` and both root lockfile version fields to `1.2.1`; add a versioned `## [1.2.1]` changelog section and a candidate-only `.github/RELEASE_NOTES_v1.2.1.md`.
- Classify as a PATCH under ADR-063: no advertised capability, trigger character, configuration key, diagnostic code, severity vocabulary, supported platform, Strudel snapshot or runtime dependency changes. `1.2.0` behaviour and its immutable artifact are unchanged.
- Run the full local candidate gate on the exact commit that will be tagged, then record an exact local-tag audit before pushing the tag. An exact `v1.2.1` deployment tag policy must be verified or created with explicit operator approval before the immutable tag is pushed.
- Use `.github/workflows/release.yml` unchanged. Publication remains conditional on controlled validation, protected-environment approval, OIDC provenance and post-publication smoke checks. Evidence belongs in a separate publication-evidence ADR after verification.
- Recording this authorization does not approve any individual modifying Git command. Each `git add`, `git commit`, `git tag` and `git push` still requires its own explicit per-command approval under `AGENTS.md`.

Rationale: the documentation set is complete and locally verified, but it cannot be published without an exact release identity and tag policy. Separating authorization from the immutable publication trigger preserves the controlled release process and makes no false claim about registry state.

Consequences:

- Contract tests pin this authorization, the candidate manifest version, the versioned changelog section and the candidate-only release notes while preserving point-in-time records for earlier releases.
- The exact tagged commit must be revalidated after this preparation. Any changed manifest, lockfile, generated metadata, tarball content or server source invalidates the candidate and requires a new audit.
- `1.2.0` remains the latest published release until the controlled workflow succeeds. This ADR does not claim registry metadata, signatures, provenance, installed-package behaviour or a GitHub release.
- Pushing the tag is the publication trigger and remains a later action with its own explicit command approval.
- A post-publication evidence ADR must record workflow identities, registry and tarball identity, signatures and provenance, clean installs, installed stdio behaviour and the GitHub release after those checks pass.

Recommendation: complete candidate documentation and contracts, run the exact local gate, create the local annotated tag, verify or add the exact `v1.2.1` tag policy, then request separate approval for the tag push and controlled publication. Do not perform a local publish or broaden the release workflow.

Implementation note: validation results are recorded in `docs/TESTING_STRATEGY.md` after the relevant checks are run.

## ADR-147 — Exact `v1.2.1` candidate audit

Status: accepted on 2026-12-02. This ADR records the exact local annotated tag audit and exact `npm-release` tag-policy state for ADR-146's candidate. It is not a second publication authorization, a legal opinion or post-publication evidence. The tag was not pushed, no workflow ran, no registry package or GitHub release was created and no unpublish, deprecation, retag or dist-tag change occurred. This ADR was written after tag creation, so it is not part of the tagged tree; the tag object and its target were not changed.

Evidence:

- Tag and tree identity: annotated tag object `2381e0d1295767d07141198be7de8d95d5a27c40` points to candidate commit `28ee90d6e9ebf772dcbf0d08fc88ada655ec6072`, tree `74295ae3ac5d6b4ca96de36736669b8e3c6525d7` and parent `6f4db3d`; `git rev-parse v1.2.1^{commit}` and `git rev-parse HEAD` both return that commit. `git status --short --branch` showed clean `main...origin/main`, ahead by one commit. `git ls-remote --tags origin refs/tags/v1.2.1` returned no remote tag and `npm view strudel-lsp-server@1.2.1 version --prefer-online` returned `E404`.
- Exact-commit gate: after the candidate commit and before this record, `npm run check` passed strict TypeScript, ESLint, Prettier, typeref API check and 299/299 tests; `npm run validate:corpus` passed 484 examples with 482 clean parses and two known gaps; `npm run benchmark:check` passed all 20 baseline workloads with two advisory workloads; `npm run verify:contents` previewed 177 files and 218058 bytes; `npm audit --omit=dev --json` reported zero runtime vulnerabilities; and `git diff --check` was clean.
- Artifact identity: `package.json` and both root lockfile fields declare `1.2.1`. `CHANGELOG.md` has a `[1.2.1] - 2026-12-02` section and `.github/RELEASE_NOTES_v1.2.1.md` is candidate-only with no publication record. No runtime source changed relative to `1.2.0`; the release is a documentation-only PATCH under ADR-063.
- Tag policy: an initial read-only `gh api` check of the `npm-release` environment showed exact tag policies through `v1.2.0` plus the `v*` branch policy. With the explicit approval recorded in ADR-146, the exact `v1.2.1` tag policy was created through `gh api` with id `69248411`; a follow-up read-only check returned that exact tag entry. The wildcard branch policy alone remains insufficient under ADR-125.
- Dependency state: `npm audit --json` reports zero findings. The immutable `1.2.0` artifact and its registry entry are unchanged; no republish, deprecation, unpublish or dist-tag edit was performed.

Rationale: these checks establish that the artifact referenced by the immutable local tag is the audited documentation candidate and that the protected environment will admit the exact tag. Keeping this record separate from ADR-146 preserves the point-in-time authorization and prevents a post-tag document from claiming workflow, registry or installed-package results that do not yet exist.

Consequences:

- Pushing `v1.2.1` is the publication trigger and remains a later action with its own explicit command approval; the exact tag policy now exists.
- No claim is made about registry metadata, signatures, provenance, installed-package behaviour or a GitHub release for `1.2.1`.
- `1.2.0` remains the latest published release and its evidence is unchanged.

Recommendation: request separate approval for the tag push and controlled workflow; do not push the tag or publish locally before then.

## ADR-148 — `v1.2.1` publication evidence

Status: accepted on 2026-12-02 as the final publication record for ADR-146. It records completed publication and smoke evidence after ADR-147's exact tag audit. It does not authorize another publication, a patch release, a deprecation, an unpublish, a retag, a dist-tag change or any other registry mutation.

Evidence:

- Release driver: the controlled publication was triggered with `node scripts/publish-release.mjs --version 1.2.1 --skip-prepare --operator pedrozappa --apply --publish --commit 28ee90d6e9ebf772dcbf0d08fc88ada655ec6072 --report validation/release-1.2.1.json`. The driver pushed `main` and the exact tag, ran the full candidate gate, waited 24 polls for registry visibility, verified the published tarball and provenance, and created the GitHub release. No credential was read or recorded by the driver.
- Workflow: run `46961920472` at tag `v1.2.1` and candidate commit `28ee90d6e9ebf772dcbf0d08fc88ada655ec6072`. Validation job `143752050211` and publish job `143753282352` both concluded `success`, so the registry-visibility race seen in ADR-144 did not recur.
- Registry identity: `dist-tags.latest` is `1.2.1`, `gitHead` is `28ee90d6e9ebf772dcbf0d08fc88ada655ec6072`, licence `AGPL-3.0-only`, `fileCount` 177, shasum `3fe95f335c57ecc58afbfc868c78b07a1dd6f342`, integrity `sha512-WStyKhom41p3llSncgfKJRzEFCHX2XPj3zaDnXU6prvaCKFqVC6C/qQ5f5QKGeB/mjMIMBNb1AT4g/v4fZr15w==`. Two registry signatures and two attestations were present.
- Provenance: the SLSA v1 subject digest matches the published integrity; `externalParameters.workflow` is ref `refs/tags/v1.2.1`, repository `https://github.com/PedroZappa/strudel-lsp-server`, path `.github/workflows/release.yml`, and resolved git commit `28ee90d6e9ebf772dcbf0d08fc88ada655ec6072`.
- Tarball and clean install: an independently downloaded registry tarball reproduced both digests. A clean install with `--ignore-scripts` reported 12 verified registry signatures and 3 verified attestations via `npm audit signatures --include-attestations`. The driver wrote `validation/release-1.2.1.json` with the registry and provenance summary.
- GitHub release: release `v1.2.1` was created from the exact tag with the prepared notes as its body at `2026-12-02T20:24:54Z`.
- Release boundary: no local publish, republish, deprecation, unpublish, retag or manual dist-tag change was performed. `1.2.0` and earlier artifacts are unchanged.

Rationale: the publication was performed by the reusable driver and verified against the registry rather than relying on workflow output alone. Keeping this evidence separate from the authorization and tag audit preserves the point-in-time records and makes the new driver's first production run auditable.

Consequences:

- `1.2.1` is the latest published release; `1.2.0`, `1.1.0`, `1.0.0` and earlier releases remain available and unchanged.
- Published release notes, changelog, README and current-state docs describe `1.2.1` as published; historical ADRs and archived roadmaps remain point-in-time evidence.
- The evidence report `validation/release-1.2.1.json` is source-tree evidence; the immutable package tarball is unchanged.
- A future correction requires a new version through the same tag-gated workflow, not a replacement of the immutable `1.2.1` artifact.

Recommendation: keep the release driver's gates enabled for future releases and review registry-visibility timing on every publication.

Implementation note: validation results are recorded in `docs/TESTING_STRATEGY.md`. No further registry mutation is authorized by this decision.

## ADR-149 — Project-scoped rename research

Status: accepted on 2026-12-02 as a research-only outcome. It produces a safety contract and recommendation; it does not implement project-scoped rename, change advertised capabilities, supersede ADR-023's document-scoped rename or ADR-114's rejection, authorize a phase, version, tag, publication or registry mutation, or change any source behaviour. `1.2.1` remains the latest published release.

Problem: determine whether rename for user symbols can be widened from the current document to the bounded project contexts without risking partial or stale multi-file edits. ADR-114 failed the earlier gate because navigation facts locate declarations but do not authorize writes, and because the bounded scan cannot prove completeness.

Evidence:

- Current rename is document-scoped. `src/features/rename.ts:77-122` resolves the symbol through `findSymbolAtOffset`, requires a clean syntax tree, validates the new identifier, and uses `provideReferences(context, offset, true)` with text comparison before producing edits. `RenameResult` carries edits without a URI, `toWorkspaceEdit()` maps one URI into `changes`, and the prepare/rename handlers in `src/server.ts:1291-1318` await only the current document.
- Cross-file read navigation already exists. `src/lsp/workspaceNavigation.ts:186-274` resolves explicit relative `.strudel` specifiers to exported variables/functions, collects the declaration, importer bindings and resolved references across supplied contexts, and refuses unresolved or similarly named symbols. `workspaceContextsFor()` in `src/server.ts:614-639` merges open documents with the bounded on-demand scan, re-parses scanned files at version 1 and checks cancellation.
- The existing import model is insufficient for edits. `ImportBinding` at `src/lsp/workspaceNavigation.ts:9-15,53-93` records the local identifier range and the imported name as text, but not the imported-name token range. The grammar supports `import { local as imported }`, so an alias rename needs two distinct ranges; the current binding cannot distinguish them.
- The bounded scan is intentionally incomplete. ADR-114 records that it silently drops symlinks, hidden/ignored directories, depth/file-count/file-size overflow, unsafe paths and unreadable files, with no completeness signal. A closed-world or explicit-refusal rule is therefore mandatory before any multi-file edit.
- LSP multi-file edit support is partly optional. `documentChanges`, versioned identifiers and change annotations depend on client capabilities, while plain `changes` has no version guarantee. ADR-114 records that the server does not currently capture `workspace.workspaceEdit` capabilities at initialize.
- ADR-023 froze document-scoped rename; ADR-063 classifies a widened rename as an additive MINOR contract change requiring an accepted ADR; ADR-114 requires a new ADR with an explicit multi-file safety contract before reopening the gate.

Decision:

- **Record the research outcome only.** Do not change `provideRename`, `prepareRename`, `RenameResult`, `toWorkspaceEdit`, workspace navigation or capability advertisement. Keep document-scoped rename and read-only cross-file navigation exactly as published.
- A future implementation ADR must define and verify this contract:
  1. **Module graph:** only explicit relative `.strudel` specifiers whose target context is present; only exported variables/functions whose declaration text still matches the imported name; named imports with aliases must record verified ranges for both imported-name and local-name tokens. Default, namespace, dynamic imports, re-exports, duplicate or conflicting bindings, unresolved or ambiguous declarations and non-relative/non-`.strudel` specifiers produce no multi-file edit.
  2. **Closed-world rule:** project-scoped rename must refuse when the bounded scan is truncated, incomplete or errored, when any relevant importer or target is absent from the supplied contexts, or when an open-document override cannot be reconciled with the scanned snapshot.
  3. **Snapshot identity and stale validation:** each edit carries a URI and, where available, the open document version. Source text at every exact range must be revalidated immediately before returning the edit. Scanned files without a reliable version must be refused rather than edited unversioned.
  4. **Edit assembly:** group by URI, sort deterministically, deduplicate, reject overlapping edits and verify that every replaced slice equals the old symbol name. Produce one `WorkspaceEdit` with versioned `documentChanges`; refuse if the client does not advertise `workspace.workspaceEdit.documentChanges`.
  5. **Cancellation:** check the request token during workspace scanning, semantic analysis and edit assembly; return no edit on cancellation or superseded document version.
  6. **Fallback:** if cross-file references exist but any gate fails, return no edit at all rather than a partial multi-file edit. Document-scoped rename remains unchanged for symbols with no cross-file references.
  7. **Evidence:** deterministic tests for aliases, multiple importers, duplicate bindings, stale or changed documents, syntax errors, cancellation, repeated scans, missing capabilities and no false edits, plus p50/p95/p99 for project-sized renames. Any public contract change requires an additive MINOR ADR under ADR-063.
- Recommend targeting a future `v1.3.0` MINOR candidate after this research ADR, a separate implementation ADR, phase-specific authorization and the full gate.

Rationale: the missing pieces are exactly those that distinguish a read-only answer from a write: complete module graph, verified token ranges, snapshot identity, client capability and deterministic edit assembly. Research keeps the safe published behaviour while making the reopening gate explicit.

Consequences:

- No capability, trigger, configuration key, diagnostic code, version, tag, changelog release section, registry state or published artifact changes.
- `docs/ROADMAP.md` may record this as a completed research item under future MINOR candidates; implementation remains unauthorized.
- Any later implementation must not reuse navigation facts as a rename contract without the gates above.

Recommendation: keep the research ADR open as the reference contract; authorize implementation only with an explicit ADR, tests and a `v1.x` MINOR release decision.

## ADR-150 — Runtime-registered Pattern method metadata

Status: accepted on 2026-12-04. This is a post-publication correctness fix to generated language metadata and diagnostic reporting. It adds no capability, trigger, configuration key, diagnostic code, severity, dependency, parser change, version selection or release authorization. Published `1.2.0` and `1.2.1` artifacts remain immutable.

Problem: `s("bd").s("piano")` and other ordinary method chains on runtime-registered Strudel functions produced `unknown-pattern-method`. `@strudel/core@1.2.6` registers controls and pattern functions on `Pattern.prototype` (`pattern.mjs:1605-1686`, `controls.mjs:36-54, 63-94`), but the JSDoc records consumed by `@strudel/reference@1.2.2` do not carry `@memberof Pattern` for those globals. The catalog therefore indexed them only as globals and classified 913 valid method-style corpus references as unresolved. Reporting them as unknown methods is a false positive on syntax-complete code, including `note("c4 e4 g4").s("piano Trigger")`. The defect was observed after ADR-144 and ADR-148 recorded the publications of `1.2.0` and `1.2.1`.

Decision:

- Add an optional `patternMethod` field to generated symbol metadata. `scripts/generate-metadata.mjs` derives it from the pinned installed `@strudel/core@1.2.6` by loading `pattern.mjs` and `controls.mjs` and checking `Pattern.prototype` at generation time. This is a build-time extraction from the integrity-checked source, not a runtime import in the published server and not a guess from usage.
- Index such symbols in both the global and Pattern-method maps. Existing JSDoc-declared Pattern methods remain unchanged; generated aliases now follow both namespaces, so `sound` resolves as both a global and a method alias of `s`.
- Report `unknown-pattern-method` only for names absent from both maps. The seven diagnostic codes, severities, suppression rules and quick fixes are unchanged; this changes which clean-syntax references are resolved under ADR-063's correctness-fix exception.
- Regenerate `src/languageDatabase/generated.ts` and `validation/real-corpus.json` deliberately, with regression coverage for `.s`, downstream `.gain().stack().slow()` chains and a genuinely unknown method.

Evidence: pinned source registers 266 documented globals on `Pattern.prototype`, including `s`, `sound`, `n`, `gain`, `lpf`, `speed`, `stack` and `cat`. The regenerated snapshot contains 576 records with 266 new `patternMethod` facts. The corpus catalog moved from `strudel-1.2.6:a296462c` to `strudel-1.2.6:5f6c6828`; unresolved references fell from 1,254 to 844, symbols rose from 757 to 1,159 and mini-notation arguments from 369 to 437. The regenerated report records two error nodes, matching the published `2.1.x` parser behaviour; clean parses, the two parser gaps and all range/incremental invariants are unchanged. An earlier regeneration with a stale local `2.0.3` parser briefly recorded three, which ADR-152 corrects by pinning `2.1.1`. Focused metadata and feature tests, the full test suite, `npm run check` and `npm run validate:corpus` passed after regeneration.

Rationale: the authoritative runtime registration is exactly the missing metadata seam. Keeping a single record indexed in both namespaces preserves standalone global calls, makes method chains resolvable for hover, completion, navigation, signature help and diagnostics, and avoids duplicating a hand-maintained list of Strudel control names. The previous alias-only treatment of names such as `density` is superseded where a real generated record exists.

Consequences:

- Complete method chains using registered controls no longer produce `unknown-pattern-method`; genuinely unknown methods still do.
- `density` now has its own generated Pattern-method record and signature instead of inheriting the `Pattern.fast` alias record. Historical ADR-068 and Phase 20 corpus figures remain point-in-time evidence and are not rewritten.
- Resolved method calls now supply mini-notation argument positions and catalog signatures where the pinned record provides them. No new sample-name or type claim is made.
- Published `1.2.0` and `1.2.1` artifacts are unchanged; ADR-149's project-scoped rename research remains unimplemented and is not affected by this fix.
- `unknown-global` remains an informational finding, unresolved `value` and `assignment` references remain silent, and the frozen capability and configuration contracts are unchanged.

Recommendation: carry the fix in a new MINOR version through ADR-151 and the controlled tag-gated workflow; do not republish or retag `1.2.0` or `1.2.1`.

## ADR-151 — v1.3.0 release authorization

Status: accepted on 2026-12-04. The user explicitly selected exact npm version `strudel-lsp-server@1.3.0`, exact tag `v1.3.0`, operator `pedrozappa` (the established operator from ADR-142 and ADR-146), the additive MINOR classification and full candidate-preparation scope. This authorization permits the local version bump, versioned changelog and release notes, exact-candidate validation, documentation updates and the proposal of an exact annotated tag and exact `v1.3.0` deployment tag policy. It does not permit a local publish, a tag push, a workflow run, a registry or GitHub mutation, deprecation, dist-tag changes, unpublishing, retagging or use of the ADR-049 bootstrap exception. Recording this ADR does not itself create a tag, start the workflow, publish a package or create a GitHub release.

Problem: ADR-150 changed generated metadata and diagnostic reporting after ADR-144 and ADR-148 recorded the publications of `1.2.0` and `1.2.1`. Under ADR-065, compatible metadata additions require a MINOR; under ADR-063, the capability, configuration and diagnostic-code contracts remain stable and a correctness fix is recorded in the changelog. The existing `v1.2.0` and `v1.2.1` tags are published and must not be moved or reused, so the corrected tree needs a new exact version and candidate identity. ADR-149 recommends a future `v1.3.0` MINOR for project-scoped rename, but that research is unimplemented and is not part of this candidate.

Decision:

- Select exact release identity `strudel-lsp-server@1.3.0`, tag `v1.3.0` and operator `pedrozappa`.
- Bump `package.json` and both root version fields in `package-lock.json` to `1.3.0`; add a versioned `## [1.3.0]` changelog section and candidate-only `.github/RELEASE_NOTES_v1.3.0.md`.
- Keep the ADR-063 capability matrix, configuration schema and defaults, seven diagnostic codes and supported platform floor unchanged. Record the runtime Pattern-method metadata and diagnostics fix under ADR-150 as an additive MINOR with a changelog entry.
- Run the full local candidate gate, then record an exact local-tag audit before pushing any tag. An exact `v1.3.0` deployment tag policy must be verified or created through explicit operator approval before the immutable tag is pushed.
- Use the controlled OIDC workflow and its existing release driver unchanged. Publication remains conditional on controlled validation, protected-environment approval, OIDC provenance and post-publication smoke evidence. Evidence belongs in a separate publication-evidence ADR after verification.
- Recording this authorization does not approve any individual modifying Git command. Each `git add`, `git commit`, `git tag` and `git push` still requires its own explicit per-command approval under `AGENTS.md`.

Evidence: the authorization was given through a direct question naming exact version `1.3.0`, exact tag `v1.3.0`, the MINOR classification and full candidate-preparation scope; the selected response was "1.3.0 MINOR (Recommended)" with "Full candidate prep (Recommended)". No npm credential, token, password, OTP, recovery code or private key was supplied, read or recorded. The prepared tree keeps the pinned `@strudel/core@1.2.6`, `@strudel/reference@1.2.2`, `tree-sitter@0.25.1`, `tree-sitter-strudel@2.1.1` (ADR-152) and `strudel-formatter@0.1.0` versions and AGPL-3.0-or-later licensing unchanged.

Rationale: a new immutable version is the only way to publish a post-publication correction without rewriting published tags or artifacts. Separating preparation from the publication trigger preserves the controlled release workflow and the frozen v1 contract.

Consequences:

- Contract tests pin this authorization, the candidate manifest version, the versioned changelog section and the candidate-only release notes while preserving point-in-time records for ADR-142, ADR-144, ADR-146 and ADR-148.
- The exact candidate commit must be revalidated after this preparation. Any changed manifest, lockfile, generated metadata, tarball content or server source invalidates the candidate and requires a new audit.
- `1.2.1` remains the latest published release until the controlled workflow succeeds. This ADR does not claim registry metadata, signatures, provenance, installed-package behaviour or a GitHub release for `1.3.0`.
- Pushing `v1.3.0` is the publication trigger and remains a later action with its own explicit command approval. The published `v1.2.0` and `v1.2.1` tags are untouched and remain historical evidence.
- A post-publication evidence ADR must record workflow identities, registry and tarball identity, signatures and provenance, clean installs, installed stdio behaviour and the GitHub release after those checks pass.

Recommendation: complete candidate documentation and contracts, run the exact local gate, create the local annotated tag, verify or add the exact `v1.3.0` tag policy, then request separate approval for the tag push and controlled publication. Do not perform a local publish or broaden the release workflow.

Implementation note: validation results are recorded in `docs/TESTING_STRATEGY.md` after the relevant checks are run.

## ADR-152 — Upgrade the parser pin to 2.1.1

Status: accepted on 2026-12-04. This decision changes the working-tree parser dependency pin from exact `tree-sitter-strudel@2.1.0` to exact `tree-sitter-strudel@2.1.1` for the `1.3.0` candidate. It does not republish or retag `1.2.0` or `1.2.1`, change the frozen capability, configuration or diagnostic-code contracts, copy grammar source into this repository, authorize a release or change the supported Strudel snapshot.

Problem: CI failed corpus validation with `totals.errorNodes` drift. A local `node_modules` tree contained parser `2.0.3` while the lockfile and CI used `2.1.0`; the deliberately regenerated corpus report therefore recorded three error nodes instead of the two generated by the pinned parser. The user then requested the latest `2.1.1` release instead of reinstalling `2.1.0`. A parser pin change requires an explicit ADR, integrity/licence review, parser and corpus validation and a compatibility assessment under ADR-065.

Evidence: npm records `tree-sitter-strudel@2.1.1` with `AGPL-3.0-only`, repository `git+https://github.com/PedroZappa/tree-sitter-strdl.git`, tarball `https://registry.npmjs.org/tree-sitter-strudel/-/tree-sitter-strudel-2.1.1.tgz` and integrity `sha512-PLN6Y7qcLQGF2ROPW8BCiflJzzIYvXYghjHAVJSGTM7Cp0s+Fdk7VOXgMBVeYRNLWm4XJdODkK387uNGB8+41w==`. The licence matches the project's `AGPL-3.0-or-later` policy and the `tree-sitter@0.25.1` peer range is unchanged. `npm install --save-exact tree-sitter-strudel@2.1.1` updated only the root dependency and its lockfile entry. `scripts/validate-corpus.mjs` now pins `2.1.1`; deliberate regeneration produced 484 examples, 482 clean parses, two parser gaps and two error nodes with catalog `strudel-1.2.6:5f6c6828`, 1,159 symbols, 2,031 references (844 unresolved) and 437 mini-notation arguments. Parser, full, package, benchmark and release-verification gates were rerun.

Decision:

- Pin `tree-sitter-strudel@2.1.1` exactly in `package.json`, `package-lock.json`, `scripts/validate-corpus.mjs`, current-state documentation and contract tests.
- Keep the ADR-141 compatibility projection: `mini_*` and `template_chars` nodes remain projected out of the stable `SyntaxKind` contract, and fragmented literal errors remain restored as opaque strings.
- Keep the ADR-139/ADR-140 formatter pin and all Strudel language/dependency snapshots unchanged.
- Record the regenerated corpus evidence deliberately; historical ADR-141 and published `1.2.x` evidence stays point-in-time and is not rewritten.

Rationale: the drift came from an inconsistent local install, not from a semantic change. Moving the candidate to the latest patch keeps the repository reproducible against CI, avoids relying on a stale local parser and preserves the frozen syntax contract because the ADR-141 projection remains in force.

Consequences:

- Published `1.2.0` and `1.2.1` remain on `tree-sitter-strudel@2.1.0`; only the unprepared `1.3.0` candidate changes to `2.1.1`.
- CI corpus validation now agrees with the committed report: two error nodes and two known upstream gaps.
- No capability, trigger, configuration key, diagnostic code, severity, Strudel snapshot, benchmark baseline or platform floor changes.
- A later parser upgrade still requires another explicit ADR and full corpus/compatibility validation.

Implementation note: validation results are recorded in `docs/TESTING_STRATEGY.md`.

## ADR-153 — v1.3.0 publication authorization

Status: accepted on 2026-12-04. The user explicitly authorized publication of exact `strudel-lsp-server@1.3.0` from exact local tag `v1.3.0`, with `pedrozappa` as the named release operator, through `.github/workflows/release.yml` using the controlled OIDC workflow and `npm-release` approval. This authorization permits the creation and push of the exact annotated tag, controlled publication, post-publication smoke checks and a GitHub release generated from the exact candidate. It does not permit a local publish, the ADR-049 bootstrap exception, deprecation, dist-tag changes, unpublishing, retagging or any other registry mutation. Recording this ADR does not itself create a tag, start the workflow, publish a package or create a GitHub release.

Problem: ADR-151 authorized only candidate preparation and explicitly withheld publication approval; ADR-152 then changed the working-tree parser pin to `2.1.1` and required the exact local gate to be repeated. The candidate is now prepared at manifest version `1.3.0` with versioned changelog and release notes, but the immutable publication trigger still requires a direct authorization naming the exact version, tag and operator under ADR-063, and an exact deployment tag policy under ADR-125.

Evidence: the authorization was given through the user's direct request to publish the `1.3.0` candidate. Read-only checks at authorization time found no local or remote `v1.3.0` tag, no GitHub release for `v1.3.0`, no published `1.3.0` registry version and only the `v*` branch policy in the `npm-release` environment. The candidate gate passed on the working tree: `npm run check` (strict TypeScript, ESLint, Prettier, typeref API check and 308 tests) and `npm run validate:corpus` (484 examples, 482 clean parses, two known gaps, zero invariant failures). No npm credential, token, password, OTP, recovery code or private key was supplied, read or recorded.

Decision:

- Publish exact `strudel-lsp-server@1.3.0` from exact annotated tag `v1.3.0` with operator `pedrozappa`; use `.github/workflows/release.yml` unchanged and the reusable `scripts/publish-release.mjs` driver.
- Keep the additive MINOR classification under ADR-151: the advertised capability matrix, configuration keys and defaults, seven diagnostic codes and supported platform floor are unchanged. The ADR-150 Pattern-method fix and the ADR-152 parser pin are carried in this new immutable version.
- Verify or create the exact `v1.3.0` deployment tag policy with explicit operator approval before the immutable tag is pushed; the `v*` branch policy alone remains insufficient under ADR-125.
- Create the local annotated tag on the exact validated commit, then record a separate exact candidate audit before pushing. A changed manifest, lockfile, generated metadata, tarball content or server source invalidates the candidate and requires a new audit.
- Publication remains conditional on controlled validation, protected-environment approval, OIDC provenance and post-publication smoke evidence. Registry, tarball, signature, provenance, install, stdio and GitHub-release evidence belongs in a separate publication-evidence ADR after those checks pass.
- Recording this authorization does not approve any individual modifying Git command. Each `git add`, `git commit`, `git tag` and `git push` still requires its own explicit per-command approval under `AGENTS.md`.

Rationale: the prepared candidate cannot be published from the roadmap or from ADR-151 alone. A direct authorization fixes the immutable release identity and keeps the publication trigger separate from candidate preparation, so no false claim is made about registry state before the workflow runs.

Consequences:

- Contract tests pin this authorization together with the candidate manifest, changelog section and release notes while preserving point-in-time records for earlier releases.
- `1.2.1` remains the latest published release until the controlled workflow succeeds. This ADR does not claim registry metadata, signatures, provenance, installed-package behaviour or a GitHub release for `1.3.0`.
- Pushing `v1.3.0` is the publication trigger and remains a later action with its own explicit command approval. The published `v1.2.0` and `v1.2.1` tags and artifacts are untouched.
- A post-publication evidence ADR must record workflow identities, registry and tarball identity, signatures and provenance, clean installs, installed stdio behaviour and the GitHub release after those checks pass, followed by reconciliation of current-state documentation with the published release.

Recommendation: verify the exact tag policy, run the final candidate gate, create and audit the exact local annotated tag, then request separate approval for the tag push and controlled publication. Do not publish locally or broaden the release workflow.

Implementation note: validation and publication results are recorded in `docs/TESTING_STRATEGY.md` after the relevant checks and workflow complete.

## ADR-154 — Exact `v1.3.0` candidate audit

Status: accepted on 2026-12-04. This ADR records the exact local annotated tag audit and exact `npm-release` tag-policy state for ADR-153's publication. It is not a second publication authorization, a legal opinion or post-publication evidence. The tag has not been pushed, no workflow has run, no registry package or GitHub release was created and no unpublish, deprecation, retag or dist-tag change occurred. This ADR was written after tag creation, so it is not part of the tagged tree; the tag object and its target were not changed.

Evidence:

- Tag and tree identity: annotated tag object `c045a677d422e47cf24802216387bfc3a184e109` points to candidate commit `395b997b9e1f0540704e13fb08e05a15a8658f48`, tree `75c61c71e155bc53097dff387efcb5f81eca70d4` and parent `8f1d3e2187f8bf739f9f9453830eaa01e88f679e`; `git rev-parse v1.3.0^{commit}` and `git rev-parse HEAD` both return that commit. `git status --short --branch` showed clean `main...origin/main` after the documentation-authorization commit was pushed. `git ls-remote --tags origin refs/tags/v1.3.0` returned no remote tag and `npm view strudel-lsp-server@1.3.0 version --prefer-online` returned `E404`.
- Exact-commit gate: the release driver's `--apply` preparation ran `npm run check` on the exact commit (strict TypeScript, ESLint, Prettier, typeref API check and 309 tests, all passing). `RELEASE_TAG=v1.3.0 RELEASE_OPERATOR=pedrozappa npm run verify:release` identified release `1.3.0`, tag `v1.3.0` and commit `395b997b9e1f0540704e13fb08e05a15a8658f48`, verified the manifest, AGPL-3.0-only licence, shebang and 177-file allowlist, and reported pack/publish dry-run parity (shasum `3e61077c61433c5fb8a25edce3376995a66fecdc`) without publishing. `npm run validate:corpus` passed 484 examples with 482 clean parses, two known gaps and zero invariant failures. `npm run verify:contents` previewed 177 files and 218952 bytes. `npm run benchmark:check` passed all 20 baseline workloads with two advisory workloads. `npm run verify:consumer` passed both clean-install modes. `git diff --check` was clean.
- Offline-install limitation: `npm run verify:package` could not complete locally because the `tree-sitter-strudel@2.1.1` tarball was not in the npm cache (`ENOTCACHED` in offline cache mode). No dependency was installed or cache changed to work around this. The controlled workflow runs `npm ci --ignore-scripts` and `verify:package` with network access on the immutable tag, so this environmental limitation is recorded rather than claimed as a local pass.
- Artifact identity: `package.json` and both root lockfile fields declare `1.3.0`; `CHANGELOG.md` has a `[1.3.0] - 2026-12-04` section and `.github/RELEASE_NOTES_v1.3.0.md` remains candidate-only with no publication record. The parser pin is exact `2.1.1` and the generated catalog is `strudel-1.2.6:5f6c6828`. No advertised capability, configuration key, diagnostic code, severity or platform floor changed relative to published `1.2.1`.
- Tag policy: a read-only `gh api` check of the `npm-release` environment showed only the `v*` branch policy before preparation. With the authorization recorded in ADR-153, the exact `v1.3.0` tag policy was created through `gh api` with id `69485783`; a follow-up read-only check returned that exact tag entry. The wildcard branch policy alone remains insufficient under ADR-125.
- Dependency state: the local `node_modules` tree still resolves parser `2.1.0` while the lockfile and CI pin `2.1.1`; no install was performed to change it. The published artifact resolves dependencies from the lockfile at install time. The immutable `1.2.0` and `1.2.1` artifacts and registry entries are unchanged.

Rationale: these checks establish that the artifact referenced by the immutable local tag is the audited candidate and that the protected environment will admit the exact tag. Keeping this record separate from ADR-153 preserves the point-in-time authorization and prevents a post-tag document from claiming workflow, registry or installed-package results that do not yet exist.

Consequences:

- Pushing `v1.3.0` is the publication trigger and remains a later action with its own explicit command approval; the exact tag policy now exists.
- No claim is made about registry metadata, signatures, provenance, installed-package behaviour or a GitHub release for `1.3.0`.
- `1.2.1` remains the latest published release and its evidence is unchanged.
- A post-publication evidence ADR must record workflow identities, registry and tarball identity, signatures and provenance, clean installs, installed stdio behaviour and the GitHub release after those checks pass.

Recommendation: request separate approval for the tag push and controlled workflow; do not publish locally before then.

## ADR-155 — `v1.3.0` publication evidence

Status: accepted on 2026-12-04 as the final publication record for ADR-153. It records completed publication and smoke evidence after ADR-154's exact tag audit. It does not authorize another publication, a patch release, a deprecation, an unpublish, a retag, a dist-tag change or any other registry mutation.

Evidence:

- Driver and workflow: the approved `node scripts/publish-release.mjs --version 1.3.0 --operator pedrozappa --apply --publish --skip-prepare --commit 395b997b9e1f0540704e13fb08e05a15a8658f48 --report validation/release-1.3.0.json` command pushed `main` and the exact annotated tag, ran the full candidate gate, waited 23 registry-visibility polls and created the GitHub release. Controlled workflow run `47318268357` at commit `395b997b9e1f0540704e13fb08e05a15a8658f48` completed with validation job `144990805266` and publish job `144992151260` both `success`; the publish job used the `npm-release` environment with OIDC trusted publishing and no npm token.
- Registry identity: `dist-tags.latest` is `1.3.0`, `gitHead` is `395b997b9e1f0540704e13fb08e05a15a8658f48`, the licence is AGPL-3.0-only, the package is 177 files, shasum `3e61077c61433c5fb8a25edce3376995a66fecdc` and integrity `sha512-95F6zqsh0mU2YwkQxGdjTkZVVYq6N8fOZzYGzBMuIfpAwrq4hKQGwBUho0Finf9f6UG+28XcKW7Q0iIF2ujt1A==`. A registry tarball download reproduced both digests from the published metadata.
- Provenance and signatures: the driver verified the SLSA v1 subject digest against the published integrity, ref `refs/tags/v1.3.0`, repository `https://github.com/PedroZappa/strudel-lsp-server` and path `.github/workflows/release.yml`. A clean public-registry install reported 12 verified signatures and 3 verified attestations. The workflow's validation job ran `verify:package` and `verify:consumer` with network access on the immutable tag, including the packaged offline install and installed stdio handshake; the local offline `verify:package` limitation is recorded in ADR-154 and is not a pass claim here.
- Release boundary: GitHub release `v1.3.0` was created from the exact tag at `2026-12-04T10:47:06Z`; `validation/release-1.3.0.json` records the driver evidence. No local publish, republish, deprecation, unpublish, retag or manual dist-tag change was performed. The published `1.2.0` and `1.2.1` artifacts and registry entries are unchanged.

Rationale: a successful publish is not sufficient evidence by itself; the immutable tag, controlled workflow, registry identity, tarball digests, signatures, provenance, clean install and GitHub release must all agree before the release is called complete. Recording them separately keeps point-in-time candidate evidence distinct from publication evidence.

Consequences:

- `1.3.0` is the latest published release. `1.2.1`, `1.2.0` and earlier releases remain available and unchanged.
- Current-state documentation, release notes and contract tests are reconciled with the published state in a later commit; that commit is not part of the immutable tag and does not change the published tarball.
- Corrections use a new version through the same tag-gated workflow; no published artifact is replaced.
- The ADR-149 project-scoped rename research remains unimplemented and unadvertised.

## ADR-156 — Hydra-aware language facts for `.strudel` files

Status: accepted on 2026-12-04 as a research and planning decision. It records a recommendation and a proposed roadmap item only. It implements no provider, changes no source behaviour, and adds no dependency, package, transport, metadata source or version pin, setting, diagnostic code, capability, protocol version or configuration version. It does not authorize a phase, version, tag, publication or registry mutation. `1.3.0` remains the latest published release under ADR-155.

Problem: Hydra code is written inside ordinary `.strudel` buffers, for example `await initHydra()` followed by `osc(10, 0.9, 300).color(...).diff(osc(...)).out()` or `shape(H("3 4 5 [6 7]*2")).out(o0)`. Hydra globals are injected at runtime by `initHydra()` in the editor/helper page; they are not declared in Strudel source and are absent from the committed language database, which is generated from pinned Strudel core/reference/transpiler facts. That database contains `Pattern.osc` (OSC output) but no Hydra global generator `osc(...)`, no `shape`, `src`, `solid`, `noise`, `voronoi` or `H`, no output sources `o0`–`o3`, and no Hydra chain methods such as `.color()`, `.modulate()`, `.modulateScale()`, `.diff()` or `.out()`. Consequently completion, hover and signature help say nothing useful for these calls, and unresolved-value diagnostics must remain silent because availability depends on runtime initialization. The strdl.nvim documentation already states that `gd` cannot follow `initHydra` and that users must open vendored bundles directly.

Evidence:

- Official Strudel documentation, [Using Hydra inside Strudel](https://strudel.cc/learn/hydra/) and its [pinned MDX source](https://codeberg.org/uzu/strudel/raw/branch/main/website/src/pages/learn/hydra.mdx), shows `await initHydra()`, `osc(...).color(...).diff(osc(...).color(...).rotate(...).pixelate(...).kaleid()).scrollX(...).colorama().luma().repeatX(...).repeatY(...).modulate(osc(...)).scale(2).out()`, `shape(H(pattern)).out(o0)`, `initHydra({ detectAudio: true })`, `src(o0).kaleid(H("<4 5 6>")).diff(osc(...)).modulateScale(osc(...)).out()` and `initHydra({ feedStrudel: 1 })`. `H` is documented as the bridge that feeds a Strudel pattern into Hydra.
- The [REPL manual](https://strudel.cc/technical-manual/repl/) states that each code update is transpiled and evaluated and that the scheduler queries the active pattern repeatedly. Hydra calls are therefore part of frequently incomplete live-edited buffers, which rules out confident static diagnostics for Hydra availability.
- Pinned local `@strudel/hydra@1.2.6` (`strdl.nvim/runtime-helper/node_modules/@strudel/hydra/hydra.mjs:7-51`) defines `initHydra`, `clearHydra` and `H = (p) => () => reify(p).queryArc(getTime(), getTime())[0].value`. Its `clearHydra` also restores `globalThis.shape = controls.shape`, demonstrating that a name can belong to both Hydra and Strudel. Manifest: repository `git+https://codeberg.org/uzu/strudel.git`, licence `AGPL-3.0-or-later`, tarball `https://registry.npmjs.org/@strudel/hydra/-/hydra-1.2.6.tgz`, integrity `sha512-8eBNHLffyj7G5b5L5bXP9ZjUzYll+SdRVZleIauOt5OOD4/0ezzqiEnqt4jQG/qlbQw9Jcwvzqvm0JWMEGVSuQ==`.
- Pinned local `hydra-synth@1.4.0` (`strdl.nvim/runtime-helper/node_modules/hydra-synth`) supplies the generator and chain-method facts. Its manifest declares repository `git+https://github.com/ojack/hydra-synth.git` and licence `AGPL`; its bundled `LICENSE` is the full GNU Affero General Public License version 3 text. The generic manifest value and the AGPL-3.0 licence file are recorded together rather than silently normalized. Tarball `https://registry.npmjs.org/hydra-synth/-/hydra-synth-1.4.0.tgz`, integrity `sha512-suKn8wjx5Kqvj5Ev0aTByNzpT+7PTX2Qu83h9mIp7CArFn14VVNxlm6hBS0T/O4GG2E9P9SHvhyN2Ue0f1jH5A==`. These pins come from the strdl.nvim `runtime-helper/package-lock.json`; no Hydra package is installed in this repository.
- `hydra-synth@1.4.0` README documents `makeGlobal: true`, `numSources: 4`, `numOutputs: 4` and the global surface `src, osc, gradient, shape, voronoi, noise, s0`–`s3`, `o0`–`o3`, `render` (`README.md:46-77,122-126`). `src/hydra-synth.js:360-392` publishes `o0`–`o3` and `s0`–`s3` on the synth object, `src/eval-sandbox.js:16-18` copies its properties to `window` when globals are enabled, and `src/hydra-synth.js:394-411` exposes generated functions. `src/generator-factory.js:44-65,141-157` distinguishes `src`-type global generators from chain methods installed on the source prototype. `src/glsl/glsl-functions.js` gives authoritative parameter names and defaults for `osc(freq, sync, offset)` (`:5-23`), `shape(sides, radius, smoothing)` (`:172-190`), `src(tex)` (`:213-225`), `solid(r, g, b, a)` (`:227-253`), `noise(scale, offset)` (`:79-95`), `voronoi(scale, speed, blending)` (`:97-115`), `color(r, g, b, a)` (`:928-951`), `diff()` (`:742-749`), `modulate(amount)` (`:751-763`), `modulateScale(multiple, offset)` (`:765-784`) and `luma(threshold, tolerance)` (`:891-908`). `src/glsl-source.js:21-32` defines `.out(output)` with output defaulting to `o0`.
- The current generated database contains `Pattern.osc` only (`src/languageDatabase/generated.ts:3581`), and strdl.nvim's `docs/LOCAL_DEVELOPMENT.md:160-165` and `docs/USER_MANUAL.md:308-314` record that go-to-definition cannot follow the runtime-injected `initHydra` global.

Alternatives:

1. **Extend this server and its language database (recommended).** Add provenance-tagged Hydra facts to the existing offline metadata and serve them through the already advertised completion, hover and signature-help providers. One server owns one buffer; no new process, transport, editor dependency or capability is introduced.
2. **Client-side static metadata in strdl.nvim.** Would duplicate language knowledge in one editor client, drift from the server's hover and signature model, and leave other LSP editors without the same help. Client-specific metadata is separate from the server core by ADR-005.
3. **A second Hydra LSP attached to the same `.strudel` buffer.** Two servers would compete on the same document, duplicate diagnostics and completion items, lack shared syntax/semantic context, and still could not resolve the `osc(...)` versus `.osc()` collision consistently.
4. **A standalone Hydra server or new `.hydra` filetype.** Wrong scope: Hydra code is embedded in Strudel buffers, and the task explicitly excludes a second filetype and package.

Decision:

- Recommend alternative 1 as a future bounded increment, gated by a separate implementation ADR and phase authorization. Keep the single ESM npm package with stdio LSP as the only server, and extend the existing language database with a distinct, versioned Hydra fact layer rather than a second server or a new Strudel snapshot.
- Initial supported surface: completion, hover and signature help for Hydra global generators (`osc`, `shape`, `src`, `solid`, `noise`, `voronoi`), `H(pattern)`, output sources `o0`–`o3`, and common Hydra chain methods evidenced above (`color`, `modulate`, `modulateScale`, `diff`, `out`, plus documented methods such as `rotate`, `pixelate`, `kaleid`, `scrollX`, `scrollY`, `luma`, `repeatX`, `repeatY` and `scale` where the pinned definitions supply signatures). Do not add input sources, audio helpers, custom transforms or runtime options to this first surface without further evidence.
- Take descriptions, parameter names and defaults from the pinned Hydra sources and official documentation; derive facts at build time or record them manually with provenance. Do not import Hydra at server runtime, copy vendored bundles into this repository, or require network access for the finished server.
- Handle name collisions by call context: a bare call such as `osc(...)` is a Hydra generator, while a member call such as `.osc()` remains the existing Strudel `Pattern.osc` fact. Apply the same rule to other overlapping names such as `shape`. Hydra chain methods must not reuse Strudel Pattern documentation or signatures, and Hydra facts must not be indexed as Pattern methods.
- Add no Hydra diagnostics. Availability depends on `initHydra()` at runtime, and incomplete live edits are normal; unresolved names stay silent under the existing policy.
- Provide no definition or references into vendored Hydra bundles by default. Runtime-injected globals keep no source declaration, so existing go-to-definition behaviour remains unchanged.
- Explicit non-goals: no standalone Hydra server, no `.hydra` filetype, no second npm package or transport, no new runtime dependency, no new settings keys, no new diagnostic codes, no new capability matrix entries (reuse the existing completion, hover and signature-help capabilities and triggers), no protocol or configuration version change, no telemetry, no Hydra execution/eval and no editor-specific client requirement.

Rationale: the missing knowledge is static API fact, not runtime state. The existing server already owns the syntax and semantic pipeline, the offline language database and the transport-independent providers, so extending it keeps one source of truth across editors and preserves the frozen v1 contract. The collision cases are real: the same spelling can denote a Hydra generator or a Strudel pattern method/control, so form-based disambiguation is safer than name-only lookup. Client-side or second-server approaches multiply state and cannot share that context.

Consequences:

- This decision changes no capability, configuration key, diagnostic code, severity, quick fix, generated metadata, parser pin, dependency, version, tag, changelog release section or published artifact. The roadmap entry remains proposed/open.
- A later implementation must record provenance and licensing for the exact Hydra facts it uses: `@strudel/hydra@1.2.6` (`AGPL-3.0-or-later`) and `hydra-synth@1.4.0` (manifest `AGPL`, bundled AGPL-3.0 `LICENSE`), with tarballs and integrity above. It must not copy Hydra source into the repository or published package, and any decision to add these packages as build-time dependencies needs its own approval under `AGENTS.md`.
- A future implementation ADR must add contract tests proving unchanged advertised capabilities, configuration keys and defaults, diagnostic codes and protocol version; focused completion/hover/signature-help tests using real Hydra sample code, including a negative collision test for global `osc(...)` versus member `.osc()`; and tests that Hydra chain methods never reuse Strudel Pattern docs.
- A user-facing note, in strdl.nvim-compatible terms, must describe what editor users gain from the implemented increment (Hydra completion, hover and signature help in `.strudel` buffers, with unchanged `gd` behaviour for runtime-injected globals) before any release that carries it.

Recommendation: keep this ADR as the reference contract, leave the roadmap item proposed, and authorize implementation only with a separate ADR, focused tests, provenance record and phase-specific approval. No implementation or release action is authorized here. Follow-up: ADR-157 records the implementation contract and ADR-158 records the Phase 32 authorization, so the roadmap item is now authorized/open rather than merely proposed; neither decision implements the increment.

## ADR-157 — Hydra language facts implementation contract

Status: accepted on 2026-12-04 as the design decision for ADR-156's recommended increment. It defines the contract that a future implementation must satisfy. It does not implement a provider, add metadata or dependencies, change source behaviour or authorize a version, tag, publication or registry mutation. Phase 32 implementation authority is recorded separately in ADR-158; no implementation work has been performed under either decision.

Problem: ADR-156 establishes that Hydra facts belong in this server and bounds the initial surface, but it does not specify how those facts are stored or resolved without disturbing the frozen Strudel catalog, capability matrix or collision behaviour. A name-only lookup would turn `osc(...)` into `Pattern.osc` or attach Strudel Pattern documentation to Hydra chain methods, both of which would mislead users. Adding a general JavaScript inference path or a new diagnostics code would exceed the approved surface.

Evidence: the authoritative sources, exact versions, tarballs, integrity values and licence observations are recorded in ADR-156. In particular, `hydra-synth@1.4.0` separates `src`-type global generators from chain methods on the source prototype (`src/generator-factory.js:44-65`), publishes `o0`–`o3` as globals (`src/hydra-synth.js:360-378`, `src/eval-sandbox.js:16-18`), and supplies named parameters with defaults in `src/glsl/glsl-functions.js`. `@strudel/hydra@1.2.6` supplies `H` and shows that `shape` can be both a Hydra generator and a Strudel control (`hydra.mjs:7-51`). The committed Strudel catalog has only `Pattern.osc` (`src/languageDatabase/generated.ts:3581`).

Decision:

- Keep a distinct, provenance-tagged Hydra fact layer alongside the committed Strudel language database. Each fact records its name, form (global generator, `H` bridge, output source or chain method), authoritative parameter names/defaults and the exact source from which it was derived. Do not merge these facts into the Strudel snapshot, do not index them as Pattern methods and do not import or vendor Hydra packages at server runtime. Adding a build-time Hydra dependency requires its own approval under `AGENTS.md`.
- Resolve by call form in the transport-independent feature layer: a bare identifier callee matching a Hydra fact resolves to that Hydra fact; a member callee continues to resolve through the existing Strudel Pattern-method catalog. Apply the same rule to every overlapping name, including `shape`. A Hydra chain method must never reuse Strudel Pattern documentation or signatures, and an unrecognised or ambiguous form must stay unresolved rather than fall back to the other namespace.
- Serve the facts only through the already advertised completion, hover and signature-help providers, with the existing trigger characters and capability advertisement unchanged. Completion and hover include a short provenance note; signature help uses only the pinned parameter names/defaults and does not guess active parameters from pattern types. `H(pattern)` accepts a Strudel-pattern argument without evaluating it.
- Add no Hydra diagnostics, no new severity or quick fix, no definition/references into vendored bundles and no runtime availability claim. Runtime-injected globals keep no declaration, so `gd` behaviour documented by strdl.nvim stays unchanged.
- Contract tests must prove that advertised capabilities, configuration keys and defaults, the diagnostic-code set and the protocol version are unchanged. Focused feature tests must use the Hydra sample code from ADR-156, including a negative collision test for global `osc(...)` versus member `.osc()` and assertions that Hydra chain methods do not use Strudel Pattern docs. A provenance/licence record and a strdl.nvim-compatible user note are part of the exit criteria, not optional documentation.
- Explicit non-goals remain those in ADR-156: no second server, package, transport or runtime dependency, no `.hydra` filetype, no new settings, diagnostics, capability entries, protocol/configuration version change, telemetry, Hydra execution or editor-specific requirement.

Rationale: a separate fact layer keeps the pinned Strudel snapshot and generated metadata authoritative for Strudel while allowing Hydra facts to carry their own source identity. Form-based resolution directly addresses the real collisions without inventing type inference. Reusing existing providers and triggers keeps the frozen contract intact, and conservative silence avoids false claims about runtime-injected globals.

Consequences:

- When implemented, users get Hydra-aware completion, hover and signature help in `.strudel` buffers; existing Strudel Pattern help, diagnostics and navigation are unaffected.
- No source, generated metadata, dependency, capability, configuration, diagnostic code, version, tag, changelog release section or published artifact changes as a result of this decision.
- Implementation still requires the Phase 32 gate in ADR-158, its unchecked roadmap criteria, and validation evidence recorded in the project documentation. A later release remains a separate authorization naming an exact version, tag and operator.

## ADR-158 — Phase 32 authorization

Status: accepted on 2026-12-04. The user explicitly granted permission for a separate implementation ADR and phase authorization with the message “You got permission for a separate implementation ADR and phase authorization; dont do any actual implementation yet”. This is phase-specific authorization for Phase 32 (Hydra-aware language facts for `.strudel` files) implementation, validation and release-preparation work only. It does not accept the phase, mark any roadmap checkbox complete, bump a version, create a tag, publish, mutate the registry, create a GitHub release, name a release operator or authorize any other phase. No implementation has been performed.

Problem: `docs/ROADMAP.md` requires phase-specific authorization before implementation or release-preparation work begins. ADR-156 records the research and recommendation and ADR-157 records the implementation contract, but without an explicit phase authorization those documents remain planning records and the work must not start.

Evidence:

- The authorization was given directly by the user after the research and planning decision was reported with implementation explicitly gated. The message named no version, tag, operator, credential, token, password, OTP, recovery code or registry action, and explicitly excluded implementation at that time.
- The published baseline remains `strudel-lsp-server@1.3.0` under ADR-155; earlier published releases are unchanged. No Hydra implementation exists in the working tree and no Hydra dependency is present in the root manifest.
- Phase 32 scope, dependencies, tasks and exit criteria are recorded in `docs/ROADMAP.md`. ADR-156 records authoritative Hydra evidence and non-goals; ADR-157 records the implementation contract. ADR-063 defines additive MINOR classification under the frozen v1 contract, and ADR-082 froze the published capability and configuration matrix.

Decision:

- Accept the user's message as satisfying the roadmap's phase-specific authorization gate for Phase 32 only.
- Authorize implementation, validation and release-preparation work bounded by the Phase 32 roadmap tasks and exit criteria and by ADR-157's design contract. No provider, metadata layer, test, documentation note or provenance record has been created under this authorization yet.
- Keep every roadmap evidence gate in force: unchanged advertised capabilities, configuration keys/defaults, diagnostic codes and protocol version; focused Hydra samples with a collision regression; provenance and licence recording; and a strdl.nvim-compatible user note. No new setting, diagnostic code, capability entry, dependency, runtime import or telemetry may be introduced without a separate ADR.
- Leave every Phase 32 checkbox unchecked until a distinct phase acceptance decision records validation evidence and SemVer classification under ADR-063. No version, tag, changelog release section, controlled publish, provenance/smoke evidence, GitHub release or registry mutation is authorized here; those need a separate explicit decision naming exact version, tag and operator.
- Keep all other roadmap items unauthorized and unchanged.

Rationale: the phase gate prevents roadmap suggestions and design decisions from being treated as approved work. This authorization removes that blocker for Phase 32 without pre-claiming tests that have not run, accepting a phase that has no evidence yet or selecting an immutable release identity.

Consequences:

- Phase 32 implementation may begin only within the recorded scope and only after the user asks for implementation work; neither ADR-157 nor this decision starts coding.
- `docs/ROADMAP.md` labels Phase 32 authorized but open, with no completed checkbox. `docs/DECISIONS.md` records the authorization boundary.
- A later acceptance or release decision must record the exact validation gate and SemVer classification; publication still requires its own named version, tag and operator. Historical release evidence remains immutable.
- No source behaviour, capability, configuration, diagnostic code, dependency, version, tag, registry state or published artifact is changed by this decision.

## ADR-159 — Phase 32 fact-surface and diagnostics amendment

Status: accepted on 2026-12-04. After ADR-158 authorized Phase 32, the user was asked two implementation-contract questions and answered: Hydra names must not be reported as unknown globals because the goal is good LSP coverage, and every global inside `@strudel/hydra@1.2.6` should be included for maximum language coverage. This decision amends the Phase 32 scope only. It does not accept the phase, mark any roadmap checkbox complete, select a version, authorize a tag or publication, add a runtime dependency or change the frozen capability, configuration or protocol contract.

Problem: ADR-156 bounded the initial Hydra surface to global generators, `H`, `o0`–`o3` and named chain methods, and ADR-157 required existing diagnostics to stay unaffected while the roadmap exit criterion requires that no Hydra diagnostics are published. Those statements leave `initHydra`/`clearHydra` out of the fact layer and allow the existing `unknown-global` information diagnostic on recognised Hydra names, both of which conflict with the user's stated goal of good, maximum-coverage LSP support for Hydra code in `.strudel` buffers.

Evidence:

- `@strudel/hydra@1.2.6` `hydra.mjs` exports `initHydra(options = {})` (`:7-36`), `clearHydra()` (`:38-47`) and `H = (p) => ...` (`:49`), all from the pinned local `strdl.nvim/runtime-helper/node_modules` copy identified in ADR-156.
- The existing `unknownDiagnostic` in `src/features/diagnostics.ts` reports unresolved `call` references as `unknown-global` and unresolved `method` references as `unknown-pattern-method` at information severity; both codes are in the frozen set recorded in ADR-082 and `test/lsp/frozenBaselineContract.test.ts`.
- No new diagnostic code, severity or quick fix is needed to treat a recognised Hydra fact as known: the form-based resolver can simply suppress the pre-existing unknown-name diagnostic for those references.

Alternatives:

1. **Amend the fact surface and suppress unknown-name diagnostics for recognised Hydra facts (accepted).** Include the `@strudel/hydra@1.2.6` globals `initHydra` and `clearHydra` alongside ADR-156's generators, `H`, outputs and chain methods. In the feature layer, skip the pre-existing `unknown-global`/`unknown-pattern-method` diagnostic when the unresolved reference matches a Hydra fact by call form. No new codes, settings or capabilities.
2. **Add Hydra facts as semantic builtin symbols.** Would also silence diagnostics but would create declarations, navigation and type facts for runtime-injected globals, contradicting ADR-156's unchanged `gd` behaviour and adding hidden type inference.
3. **Leave both gaps as-is.** Rejected: it reports `osc(...)` as an unknown Strudel function while advertising Hydra hover and completion for the same name, which is misleading.

Decision:

- Add `initHydra` and `clearHydra` from `@strudel/hydra@1.2.6` to the provenance-tagged Hydra fact layer. The rest of the initial surface stays as recorded in ADR-156: the generators `osc`, `shape`, `src`, `solid`, `noise`, `voronoi`, the `H` bridge, outputs `o0`–`o3`, and the named chain methods. Input sources such as `s0`–`s3`, audio helpers and custom transforms remain outside this increment.
- A bare reference whose name matches a Hydra global-form fact (`initHydra`, `clearHydra`, `H`, a generator or an output) is known to this server: the existing `unknown-global` information diagnostic is not emitted for it. A member reference whose name matches a Hydra chain-method fact is likewise known: the existing `unknown-pattern-method` information diagnostic is not emitted for it. No other diagnostic behaviour changes, and no Hydra-specific code, severity or quick fix is introduced.
- The form rule from ADR-157 remains in force for all providers: bare names resolve to Hydra facts, member names resolve through the existing Strudel Pattern-method catalog first and fall back to a Hydra chain fact only when no Strudel method resolves. Overlapping member names such as `.color()` therefore keep their Strudel meaning.
- `docs/ROADMAP.md` Phase 32 task and exit-criterion wording is updated to reflect this amendment. Checkboxes remain unchecked until a separate phase-acceptance decision.

Rationale: the server can recognise these names from pinned, offline fact data without runtime execution or a new dependency. Suppressing only the pre-existing unknown-name diagnostic is narrower than inventing semantic declarations and directly serves the user's coverage goal while keeping navigation unchanged.

Consequences:

- Hydra sample code no longer produces misleading `unknown-global` information diagnostics for recognised Hydra names. Unrecognised names still report the existing informational codes.
- The frozen capability matrix, configuration keys and defaults, diagnostic-code set, severity vocabulary and protocol version are unchanged; the diagnostic-code set is not extended.
- No published artifact, version, tag, license decision or dependency changes. A later release still needs a separate authorization naming an exact version, tag and operator.

## ADR-160 — Phase 32 acceptance

Status: accepted on 2026-12-04. The user explicitly chose "Record acceptance now (Recommended)" after the Phase 32 implementation and validation evidence were reported. This decision accepts Phase 32 (Hydra-aware language facts for `.strudel` files) in the working tree and records its SemVer classification. It does not select a version, name a release operator, create or push a tag, change a changelog release section, publish, mutate the registry, create a GitHub release or authorize any other phase.

Problem: ADR-158 authorized Phase 32 implementation, validation and release-preparation work but required every roadmap checkbox to stay unchecked until a distinct acceptance decision recorded validation evidence and SemVer classification under ADR-063.

Evidence:

- The Phase 32 tasks and exit criteria in `docs/ROADMAP.md` were implemented under ADR-157 and the ADR-159 amendment: a distinct provenance-tagged Hydra fact layer, form-based resolution with collision regressions, existing completion/hover/signature providers, no unknown-name diagnostic for recognised Hydra facts, a provenance/licence record and a strdl.nvim-compatible user note in `docs/HYDRA_FACTS.md`.
- `npm run check` passed on 2026-12-04: strict typecheck, ESLint, Prettier check, typeref API check and 320/320 tests, including `test/features/hydraProviders.test.ts` (bare `osc(...)` versus member `.osc()`, Hydra versus Strudel `.color()`, all three providers and diagnostic suppression) and `test/metadata/hydraFacts.test.ts` (exact pins/integrity, licence discrepancy, no snapshot/index change and no vendored Hydra source or dependency).
- `npm run validate:corpus` passed 484 examples with 482 clean parses, the same two known parser gaps and zero invariant failures. `npm run benchmark:check` passed all 20 baseline workloads with two advisory workloads, with no baseline rewritten. `npm run verify:contents` previewed 183 files containing the compiled fact modules and no Hydra source or dependency.
- The frozen capability matrix, configuration keys/defaults, diagnostic-code set, severity vocabulary and protocol version were re-verified by `test/lsp/frozenBaselineContract.test.ts` and the focused Hydra assertions; no new setting, capability entry, diagnostic code, runtime dependency, filetype, transport or server was introduced.

Decision:

- Accept Phase 32. Mark every Phase 32 task and exit-criterion checkbox complete in `docs/ROADMAP.md` and label the phase accepted.
- Classify the change as an **additive MINOR** under ADR-063: users gain Hydra completion, hover and signature help and lose misleading unknown-name diagnostics, while the frozen v1 capability, configuration, diagnostic-code and protocol contracts remain intact. It is not a PATCH because user-visible language intelligence is added, and not a MAJOR because nothing is removed or made incompatible.
- Keep all release gates in force. No version, tag, operator, changelog release section, publication or registry action is authorized by this acceptance; a release still needs a separate explicit decision naming the exact version, tag and operator.

Rationale: every exit criterion has been implemented and independently verified, including the frozen-contract, collision, provenance/licence and user-note requirements. A recorded SemVer classification prevents the increment from being mislabelled at release time while leaving the immutable published baseline untouched.

Consequences:

- `docs/ROADMAP.md` records Phase 32 as accepted with all checkboxes complete; `docs/TESTING_STRATEGY.md` and `docs/HYDRA_FACTS.md` reference the acceptance. Historical evidence in `ROADMAP_ARCHIVE.md`, earlier ADRs and published artifacts is unchanged.
- The working tree now contains an accepted, unreleased MINOR increment on top of published `1.3.0`. `1.3.0` remains the latest published release under ADR-155.
- A future release decision must still record the exact candidate commit, local tag audit, version, tag and operator through the tag-gated workflow; nothing here pre-approves that action.

## ADR-161 — Chained method resolution and runtime-injected name evidence

Status: accepted on 2026-12-04 as the research and design decision for the next phase. It records the user's three implementation-contract choices. It does not change source, dependencies, the generated snapshot, the frozen capability/configuration/diagnostic contracts or a release state, and it does not itself start coding; ADR-162 records phase authorization.

Problem: `../tree-sitter-strdl/test/fixtures/test.strdl` still produced 69 informational findings on valid Strudel code after Phase 32. Two distinct defects were isolated: registered Pattern methods with an `Unknown` return type poison the receiver so every later method in a chain becomes unresolved, and names injected or aliased at runtime by Strudel's REPL bundles are absent from the committed language database. The three `.color()` findings in the original report are already suppressed by the Phase 32 Hydra surface and are out of scope.

Evidence:

- `@strudel/core@1.2.6` `pattern.mjs:1605-1689` `register` installs `Pattern.prototype[name]` and `strudelScope[name]`; `controls.mjs:40-53,63-74` installs control names on the prototype and records aliases in `controlAlias`, exposed through `isControlName`. The authoritative set is the pinned `Pattern.prototype` names except `drawLine`, unioned with the 117 `strudelScope` names: 1,035 names covering 387 generated records, of which 314 previously had `returnType: 'Unknown'` and none has a conflicting non-`Pattern` type. `isControlName` corroborates that the control subset returns Pattern. `drawLine` genuinely returns a drawing and is excluded.
- 34 static-scoped generated symbols, including `rev`, `fast`, `range` and `when`, are registered in `strudelScope` but have no global record, so bare calls such as `rev()` are reported as `unknown-global`.
- `npm view` on 2026-12-04 returned `1.3.0` only for `@strudel/repl` and `@strudel/web`; `@strudel/core`, `@strudel/mini` and `@strudel/transpiler` remain at `1.2.6` and `@strudel/reference` at `1.2.2`. The existing metadata pins are therefore already the latest published record packages. Snapshot alignment can only mean taking runtime facts from the pinned `1.3.0` bundles, not bumping metadata packages.
- The vendored `@strudel/repl@1.3.0` and `@strudel/web@1.3.0` bundles in `strudel-nvim/runtime-helper` show `setCps` injected through `evalScope`, `s_polymeter` assigned to `Pattern.prototype` and widget methods `_pianoroll`, `_punchcard`, `_scope`, `_pitchwheel` and `_spectrum` registered through `registerWidget`. Their exact npm provenance and licence (`AGPL-3.0-or-later`, repository `git+https://codeberg.org/uzu/strudel.git`) were verified from the registry.
- `@strudel/core@1.2.6` `controls.mjs:2518` registers `legato` as a synonym of `clip`, and `:1204` registers `lp` as an alias of `lpf`; those index results are correct and are not defects.

Alternatives:

1. **Derive Pattern return types and runtime-global membership from pinned core (accepted).** Extend metadata generation with the authoritative control/registered-name sets, then regenerate the snapshot. This uses the same evidence class as ADR-150 and avoids a hand-maintained exception list.
2. **Add targeted `manual.ts` overrides.** Smaller diff but creates a growing curated list and can drift from the pinned source.
3. **Suppress `unknown-pattern-method` for `Unknown` receivers.** Would change clean-syntax reporting and require an ADR-063 contract classification; rejected for this correctness fix.
4. **Represent runtime-injected names as an offline fact layer (accepted).** Hydra-style provenance-tagged facts resolved by call form in the feature layer for completion, hover, signature help and diagnostic suppression. Build-time extraction from `@strudel/repl`/`@strudel/web` would require new dev dependencies and licence review; manual catalog entries would blur the boundary between generated Strudel records and runtime-injected names.
5. **Keep the generated snapshot on core `1.2.6` / reference `1.2.2` and take only runtime facts from `1.3.0` bundles (accepted).** Deferring the phase would leave the reported false positives unaddressed; bumping record packages to `1.3.0` is impossible because those versions do not exist.

Decision:

- Metadata generation treats names in the pinned `Pattern.prototype` set, except `drawLine`, and names in `strudelScope` as Pattern-returning, and marks static-scoped registered names as additional globals. The control subset is verified with `isControlName`. The generated snapshot remains tied to `@strudel/core@1.2.6` and `@strudel/reference@1.2.2`.
- A distinct, provenance-tagged offline fact layer covers the reported runtime-injected names `setCps`, `s_polymeter` and the widget methods `_pianoroll`, `_punchcard`, `_scope` and `_pitchwheel`, sourced from pinned `@strudel/repl@1.3.0` and `@strudel/web@1.3.0`. It adds no runtime dependency, no Strudel import or execution, no declarations, no navigation and no new diagnostic code, severity or capability.
- Existing providers serve these facts by call form, with Strudel catalog records taking precedence on collisions, as in ADR-157. Recognised names suppress the pre-existing informational `unknown-global`/`unknown-pattern-method` finding; genuinely unknown names remain reportable.
- Documentation records the actual version relationship instead of claiming a `1.3.0` metadata snapshot.

Rationale: the fix uses the same pinned, integrity-checked core source that already authorises Pattern-method membership, while the REPL-only names stay outside the Strudel snapshot where they cannot corrupt Pattern-method resolution or type inference.

Consequences:

- `generated.ts` will change: 314 records move from `Unknown` to `Pattern` return type and 34 registered static names gain global membership. The diagnostic-code set, severity vocabulary, capability matrix, configuration keys and protocol version remain unchanged.
- The working tree gains an additive MINOR correctness increment; no version, tag, changelog release section, publication or registry action is authorized.

## ADR-162 — Phase 33 authorization

Status: accepted on 2026-12-04. The user explicitly approved "Chained method resolution and runtime-injected names" as the next implementation step after ADR-161's contract questions were answered. This decision authorizes implementation, validation and release-preparation work only. It does not accept the phase, select a version, name a release operator, create or push a tag, publish, mutate the registry, create a GitHub release or authorize any other phase.

Problem: `docs/ROADMAP.md` requires phase-specific authorization before planning becomes implementation. ADR-161 records the evidence and design contract, but without an explicit phase decision the work must not start.

Evidence:

- The user answered the three contract questions with authoritative return types, an offline fact layer and alignment of runtime facts to `1.3.0`; after the registry check the user chose keeping the metadata snapshot at the latest record packages and taking runtime facts from the `1.3.0` bundles.
- `docs/ROADMAP.md` records Phase 33 scope, dependencies, tasks and exit criteria. ADR-063 defines additive MINOR classification under the frozen v1 contract, and ADR-082 froze the published capability and configuration matrix.

Decision:

- Authorize Phase 33 implementation, validation and release-preparation work bounded by its roadmap tasks and exit criteria and by ADR-161. Every checkbox stays unchecked until a separate acceptance decision records validation evidence and SemVer classification.
- Regenerating `generated.ts` from the pinned `@strudel/core@1.2.6` source is in scope; adding a runtime dependency, changing the parser pin, changing the frozen capability/configuration/diagnostic-code contracts or selecting a release version is not.

Consequences:

- Implementation may begin under this authorization. The phase is not accepted or released by this decision, and `1.3.0` remains the latest published release under ADR-155.

## ADR-163 — Phase 33 acceptance and additive MINOR classification

Status: accepted on 2026-12-04. The user explicitly classified the increment as an additive MINOR and asked for release preparation, a commit and a push. This decision accepts Phase 33 in the working tree and records release-preparation documentation. It does not select a version, name a release operator, create or push a tag, change `package.json` or `package-lock.json`, publish, mutate the registry, create a GitHub release or authorize any other phase.

Problem: ADR-162 authorized Phase 33 but required a distinct acceptance decision recording validation evidence and SemVer classification under ADR-063 before any checkbox could be marked complete.

Evidence:

- The Phase 33 tasks and exit criteria in `docs/ROADMAP.md` were implemented under ADR-161: authoritative Pattern return types and registered globals from pinned `@strudel/core@1.2.6`, a provenance-tagged offline fact layer from `@strudel/repl@1.3.0` and `@strudel/web@1.3.0`, and form-safe provider integration. The reported `.strdl` fixture went from 69 informational findings to zero.
- `npm run check` passed on 2026-12-04: strict typecheck, ESLint, Prettier check, typeref API check and 327/327 tests, including `test/features/strudelRuntimeProviders.test.ts` and `test/metadata/strudelRuntimeFacts.test.ts`. The frozen capability, configuration, diagnostic-code and protocol contracts were re-verified by the existing contract tests.
- `npm run validate:corpus` passed 484 examples with 482 clean parses, the same two known parser gaps and zero invariant failures. The deliberately regenerated report records 1,563 symbols and 416 unresolved references, down from 1,159 and 844; the parser layer is unchanged.
- `npm run benchmark:check` passed all 20 baseline workloads with two advisory workloads and no rewritten baseline. `npm run verify:contents` previewed 186 files containing the compiled runtime-fact modules and no Strudel runtime source, bundle or dependency.
- No new capability, trigger character, setting, diagnostic code, severity, runtime dependency, filetype, transport or second server was introduced. The generated snapshot remains `strudel-1.2.6`; `1.3.0` exists only for the REPL bundles used as runtime facts.

Decision:

- Accept Phase 33. Mark every Phase 33 task and exit-criterion checkbox complete and label the phase accepted in `docs/ROADMAP.md`.
- Classify Phases 32 and 33 together as an **additive MINOR** under ADR-063: users gain Hydra and Strudel runtime language intelligence and lose misleading unknown-name findings, while the frozen v1 capability, configuration, diagnostic-code and protocol contracts remain intact. Neither increment is a PATCH because user-visible language intelligence is added, and neither is MAJOR because nothing is removed or made incompatible.
- Prepare release documentation: record both accepted, unreleased increments in `CHANGELOG.md` under `Unreleased` and update the user-facing fact notes. No exact version, tag, operator or release note file is selected by this decision; those remain subject to a separate release authorization.

Rationale: all exit criteria have been implemented and verified, including the frozen-contract, provenance, collision and user-note requirements. Recording the classification prevents mislabelling at release time while leaving the published baseline untouched.

Consequences:

- `docs/ROADMAP.md` records Phases 32 and 33 as accepted with all checkboxes complete; `docs/TESTING_STRATEGY.md`, `docs/STRUDEL_RUNTIME_FACTS.md`, `docs/HYDRA_FACTS.md`, `docs/LSP_FEATURES.md` and `docs/USER_MANUAL.md` reference the accepted state. Historical evidence and published artifacts are unchanged.
- The working tree contains two accepted, unreleased MINOR increments on top of published `1.3.0`, which remains the latest published release under ADR-155.
- A future release decision must still name the exact version, tag, commit and operator through the tag-gated workflow; nothing here pre-approves that action.

## ADR-164 — `v1.4.0` release authorization

Status: accepted on 2026-12-04. The user first requested `v1.3.1`, then accepted the recommended exact version `1.4.0` and operator `pedrozappa` after the additive-MINOR conflict with ADR-163 was explained. This decision authorizes candidate preparation, the exact annotated tag `v1.4.0` and controlled publication of `strudel-lsp-server@1.4.0` through `.github/workflows/release.yml` with `npm-release` approval. It does not permit a local publish, the ADR-049 bootstrap exception, deprecation, unpublishing, retagging, a manual dist-tag change or any other registry mutation. Recording this ADR does not itself create a tag, start the workflow, publish a package or create a GitHub release.

Problem: ADR-163 accepted two additive MINOR increments but expressly withheld version selection, tag creation and publication. Under ADR-063 and ADR-125, the immutable publication trigger requires a direct authorization naming the exact version, tag and operator and an exact deployment tag policy.

Evidence:

- The user selected `v1.4.0` and `pedrozappa` in response to a direct question that stated the ADR-163 additive-MINOR classification and the reason `1.3.1` would be inconsistent.
- Read-only checks at authorization time found no local or remote `v1.4.0` tag, no GitHub release for `v1.4.0` and `E404` from `npm view strudel-lsp-server@1.4.0`. `npm whoami` returned `E401` locally, so no local npm mutation is available; the workflow uses OIDC trusted publishing. GitHub CLI is authenticated as `PedroZappa`.
- The current gate on the implementation commit passed `npm run check` (327 tests), `npm run validate:corpus` (484 examples, 482 clean parses, two known gaps, zero invariant failures), `npm run benchmark:check` (20 baselines within thresholds) and `npm run verify:contents` (186 files, no vendored runtime source). The exact candidate gate must be repeated on the prepared commit before tagging.

Decision:

- Prepare exact `strudel-lsp-server@1.4.0` with both root lockfile version fields at `1.4.0`, a versioned `## [1.4.0]` changelog section and candidate-only `.github/RELEASE_NOTES_v1.4.0.md`.
- Keep the additive MINOR classification under ADR-163: the advertised capability matrix, configuration keys and defaults, seven diagnostic codes and supported platform floor are unchanged. Both accepted increments are carried in this new immutable version.
- Verify or create the exact `v1.4.0` deployment tag policy with explicit operator approval before the immutable tag is pushed; the `v*` branch policy alone remains insufficient under ADR-125.
- Create the local annotated tag on the exact validated commit, record a separate exact candidate audit before pushing, then push the audited tag to trigger the controlled workflow.
- Registry, tarball, signature, provenance, install, stdio and GitHub-release evidence belongs in a separate publication-evidence ADR after those checks pass.
- Recording this authorization does not approve any individual modifying Git command. Each `git add`, `git commit`, `git tag` and `git push` still requires its own explicit per-command approval under `AGENTS.md`.

Rationale: a direct authorization fixes the immutable release identity and keeps the publication trigger separate from candidate preparation, so no false claim is made about registry state before the workflow runs.

Consequences:

- `1.3.0` remains the latest published release until the controlled workflow succeeds. This ADR does not claim registry metadata, signatures, provenance, installed-package behaviour or a GitHub release for `1.4.0`.
- Pushing `v1.4.0` is the publication trigger and remains a later action with its own explicit command approval. Published tags and artifacts for `1.3.0` and earlier are untouched.
- A post-publication evidence ADR and a reconciliation commit must record workflow identities, registry identity, tarball digests, signatures and provenance, clean installs, installed stdio behaviour and the GitHub release.

## ADR-165 — Exact `v1.4.0` candidate audit

Status: accepted on 2026-12-04. This ADR records the exact local annotated tag audit and exact `npm-release` tag-policy state for ADR-164's publication. It is not a second publication authorization, a legal opinion or post-publication evidence. The tag has not been pushed, no workflow has run, no registry package or GitHub release was created, and no unpublish, deprecation, retag or dist-tag change occurred. This ADR was written after tag creation, so it is not part of the tagged tree; the tag object and its target were not changed.

Evidence:

- Tag and tree identity: annotated tag object `c77d15f624e32e18d6c1d198626391a571640e3e` points to candidate commit `bd8b8784b3eff8d2fe2984ef0f28b142c44b5048`, tree `97672e5e78baa6e89901e9ca34c4806b3487cd18` and parent `cac2886bdb2d9a959c1a6f6a4448d6bc048b5bf2`; `git rev-parse v1.4.0^{commit}` and `git rev-parse HEAD` agree. `git status --short --branch` showed `main...origin/main [ahead 1]` with no uncommitted changes. `git ls-remote --tags origin refs/tags/v1.4.0` returned no remote tag, `npm view strudel-lsp-server@1.4.0 version --prefer-online` returned `E404`, and the GitHub release lookup returned `404`.
- Exact-commit gate: `npm run check` passed on the tagged commit with strict typecheck, ESLint, Prettier, typeref API check and 328/328 tests. `RELEASE_TAG=v1.4.0 RELEASE_OPERATOR=pedrozappa npm run verify:release` identified release `1.4.0`, tag `v1.4.0` and commit `bd8b8784b3eff8d2fe2984ef0f28b142c44b5048`, verified the manifest, AGPL-3.0-only licence, shebang and 186-file allowlist, and reported pack/publish dry-run parity (shasum `eab4d6bc979690d074f287fb35ee482256a2c85a`) without publishing. `npm run validate:corpus` passed 484 examples with 482 clean parses, two known gaps and zero invariant failures. `npm run benchmark:check` passed all 20 baseline workloads with two advisory workloads. `npm run verify:contents` previewed 186 files and 230,989 bytes. `npm run verify:package` and `npm run verify:consumer` passed offline clean-install, native prebuild load and installed stdio handshakes. `git diff --check` was clean.
- Artifact identity: `package.json` and both root lockfile fields declare `1.4.0`; `CHANGELOG.md` has an empty `[Unreleased]` section and a candidate-only `[1.4.0] - 2026-12-04` section; `.github/RELEASE_NOTES_v1.4.0.md` remains candidate-only with no publication record. The parser pin is exact `2.1.1`, the generated catalog is `strudel-1.2.6:ab3e49ab`, and no advertised capability, configuration key, diagnostic code, severity or platform floor changed relative to published `1.3.0`.
- Tag policy: a read-only `gh api` check showed the `v*` branch policy and tag policies through `v1.3.0` but no `v1.4.0` policy. With the operator named in ADR-164, the exact `v1.4.0` tag policy was created through `gh api` with id `69534609`; a follow-up read-only check returned that exact tag entry. The wildcard branch policy alone remains insufficient under ADR-125.

Rationale: these checks establish that the artifact referenced by the immutable local tag is the audited candidate and that the protected environment will admit the exact tag. Keeping this record separate from ADR-164 preserves the point-in-time authorization and prevents a post-tag document from claiming workflow, registry or installed-package results that do not yet exist.

Consequences:

- Pushing `v1.4.0` is the publication trigger and remains a later action with its own explicit command approval; the exact tag policy now exists.
- No claim is made about registry metadata, signatures, provenance, installed-package behaviour or a GitHub release for `1.4.0`.
- `1.3.0` remains the latest published release and its evidence is unchanged.
- A post-publication evidence ADR must record workflow identities, registry identity, tarball digests, signatures and provenance, clean installs, installed stdio behaviour and the GitHub release.

## ADR-166 — `v1.4.0` publication evidence

Status: accepted on 2026-12-04 as the final publication record for ADR-164. It records completed publication and smoke evidence after ADR-165's exact tag audit. It does not authorize another publication, a patch release, a deprecation, an unpublish, a retag, a dist-tag change or any other registry mutation.

Evidence:

- Driver and workflow: the exact annotated tag `v1.4.0` was pushed manually after the ADR-165 audit rather than through `scripts/publish-release.mjs`, so no driver-generated report exists. Controlled workflow run `47386692538` at commit `bd8b8784b3eff8d2fe2984ef0f28b142c44b5048` completed with validation job `145228788718` and publish job `145230104964` both `success`; the publish job used the `npm-release` environment with OIDC trusted publishing and no npm token.
- Registry identity: `dist-tags.latest` is `1.4.0`, `gitHead` is `bd8b8784b3eff8d2fe2984ef0f28b142c44b5048`, the licence is AGPL-3.0-only, the package is 186 files with shasum `eab4d6bc979690d074f287fb35ee482256a2c85a` and integrity `sha512-vWGwzkvUH4KypI5UYqXyMt6YGNBvPRF73GHVlfwRYHXjHffJUg49jMAD3ZNAMuVWassu9Uzc9aXxOebEizdubw==`. The registry records publication time `2026-12-04T17:31:37.532Z`.
- Provenance and signatures: the SLSA v1 attestation subject is `pkg:npm/strudel-lsp-server@1.4.0` with ref `refs/tags/v1.4.0`, repository `https://github.com/PedroZappa/strudel-lsp-server` and workflow path `.github/workflows/release.yml`. A clean public-registry install reported 12 verified signatures and 3 verified attestations. The workflow's validation job ran the full gate, package and consumer checks with network access on the immutable tag.
- Release boundary: GitHub release `v1.4.0` was created from the exact tag at `2026-12-04T17:33:39Z`; `validation/release-1.4.0.json` records the evidence. No local publish, republish, deprecation, unpublish, retag or manual dist-tag change was performed. The published `1.3.0` and earlier artifacts and registry entries are unchanged.

Rationale: a successful publish is not sufficient evidence by itself; the immutable tag, controlled workflow, registry identity, tarball digests, signatures, provenance, clean install and GitHub release must all agree before the release is called complete. Recording them separately keeps point-in-time candidate evidence distinct from publication evidence.

Consequences:

- `1.4.0` is the latest published release. `1.3.0`, `1.2.1`, `1.2.0` and earlier releases remain available and unchanged.
- Current-state documentation, release notes and contract tests are reconciled with the published state in a later commit; that commit is not part of the immutable tag and does not change the published tarball.
- Corrections use a new version through the same tag-gated workflow; no published artifact is replaced.

## ADR-167 — Complete pinned Pattern method inventory

Status: accepted on 2026-12-13 in the working tree. This is an additive metadata and language-intelligence change for a future MINOR; it selects no version, tag or publication and leaves published `1.4.0` immutable.

Problem: users of `strdl.nvim` reported that `._spectrum()` and other valid Pattern chains had no hover information. The committed catalog indexed 341 Pattern-method names: 265 reference globals flagged by ADR-150 plus 76 static `Pattern` doclets. An independent runtime sweep of all 19 `@strudel` packages with a `1.2.6` release found 1,191 real `Pattern.prototype` names. Three distinct gaps were verified: all 36 instance-scoped `Pattern` doclets were excluded by the `scope === 'static'` rule; 32 documented globals such as `spectrum`, `scope`, `fscope`, `pianoroll`, `pick` and `scale` were registered by packages the generator never imported; and 663 real runtime methods had no reference JSDoc at all, including the six public inline visualizers registered by `@strudel/codemirror/widget.mjs`. Treating reference names as authoritative without runtime corroboration would also invent methods that do not exist: `_fscope`, `_tscope`, `_sound`, `_lpf`, `_gain`, `_crush`, `_coarse`, `_bpf`, `_chorus`, `_distort` and `_duration` are absent from the pinned prototype despite names in the reference docs. REPL-injected names (`p`, `q`, `d1`–`d9`, `p1`–`p9`, `q1`–`q9`) exist only after `evaluate()` and are not static language facts.

Alternatives considered:

- Leave the catalog as published and document the limitation. Rejected: it does not fix the reported hover failure.
- Extend only the already-installed `@strudel/core` extraction and add instance scoping. Rejected: it cannot recover `_spectrum` or any method registered by webaudio, codemirror, tonal, xen, draw, csound or web.
- Add only documented methods and the six inline widgets. Rejected by the user, who requested the complete inventory.
- Add every runtime name with speculative docs or arity. Rejected under ADR-124: runtime presence is not a type, arity, mini-notation or validity claim.

Decision:

- Add 12 exact-pinned `@strudel@1.2.6` dev dependencies (`tonal`, `xen`, `draw`, `webaudio`, `midi`, `osc`, `mqtt`, `serial`, `soundfonts`, `csound`, `codemirror`, `web`) beside the four ADR-014 pins. The generator verifies version, tarball integrity, `AGPL-3.0-or-later` licence and `git+https://codeberg.org/uzu/strudel.git` provenance for all 16 sources before emitting; the 12 new sources have role `pattern-method-input`.
- Replace the in-process core-only prototype read with `scripts/extract-pattern-methods.mjs`, a short-lived child process implementing ADR-124's `module.registerHooks` path. It rewrites exactly `@strudel/core` to the pinned source `index.mjs` and `@kabelsalat/web` to its declared ESM `dist/index.mjs`, imports 25 source modules deterministically, records which names each module adds, and never imports REPL packages. Four Node-incompatible modules (`csound/index.mjs`, `soundfonts/sfumato.mjs`, `web/web.mjs`, `codemirror/codemirror.mjs`) contribute seven names through explicit `Pattern.prototype` / `register` / `registerControl` source assignments with recorded line numbers. No upstream file is patched and no browser shim is used.
- Index every extracted name that has no own reference doclet or canonical alias as a generated method record with `memberOf: 'Pattern'`, `scope: 'static'`, `patternMethod: true`, a `methodFactTier` of `inline-widget`, `plain-variant` or `runtime-only`, and the source package/module. Descriptions reuse the authoritative reference JSDoc of the base name where one exists; inline widgets state that `_` renders inside the editor while the bare form renders to the page background; mechanical variants are labelled internal plain-value variants; undocumented names receive a provenance-only description. No return type, signature, arity, mini-notation position or validity claim is derived from runtime introspection.
- Index all instance-scoped `Pattern` doclets as methods and use the same membership predicate for completion enumeration. Keep documented synonyms as aliases of their canonical record instead of emitting competing runtime records. Remove the stale generic `miniNotationArguments` marker from the `scale` manual entry so ADR-093's double-quoted-literal-only scale fallback is preserved now that `scale` also resolves as a method.
- Emit the large snapshot as typed chunks joined into `JSON.parse(...)` with one explicit `GeneratedMetadataSnapshot` assertion. Inline object literals of this size exceed TypeScript's union limit (TS2590).
- Memoize immutable record documentation, cache the method-record list per database instance, compute the completion replacement range once per request and sort only matching candidates. These keep the larger inventory from multiplying per-candidate work.

Evidence: the extractor produced 1,191 names (1,184 runtime and 7 static), matching an independent tarball-based sweep with one additional static `markcss` registration. The regenerated snapshot contains 1,242 symbols, 960 `patternMethod` facts, 666 tier-tagged runtime records and 16 provenance sources; the method index serves 1,194 names including aliases. `s`, `sound`, `gain`, `spectrum`, `pianoroll`, `pick`, `scale`, `fft` and `_spectrum` resolve as methods; `_fscope`, `_tscope`, `_sound`, `_lpf` and `_gain` do not. The deliberate corpus regeneration moved the catalog to `strudel-1.2.6:49c5ecf8`: 1,646 symbols and 328 unresolved references, down from 1,563 and 416, with parser facts and all range/incremental invariants unchanged. `npm run check`, the full 313-test suite, `npm run validate:corpus`, `npm run docs:api:check`, `npm run benchmark:baseline` and two subsequent `npm run benchmark:check` runs passed on Linux x64 with Node `26.14.0`.

Rationale: ADR-150 established that pinned runtime registration is the authoritative seam for deciding _whether_ a name is a Pattern method. This decision applies that seam across the whole pinned ecosystem while keeping reference JSDoc as the only source of semantics. Distinct tiers make the limits of each hover fact explicit rather than presenting generated aliases as documented API.

Consequences:

- Completion, hover, signature help and diagnostics recognise the full pinned method inventory; no capability, trigger, configuration key, diagnostic code, severity or protocol change is made.
- Completion candidate counts grow from 341 to 1,194 Pattern-method names including aliases. Measured p50/p95/p99 for `completion-medium` rose from 0.148/0.181/0.202 ms to approximately 0.391/0.422/0.430 ms; only the `completion-medium` baseline was deliberately re-established through measurement, with an advisory note in `docs/PERFORMANCE.md`; the other 19 workload values and two advisory entries are unchanged. No blocking latency SLA is claimed.
- The generated snapshot format changes from inline `satisfies` to typed JSON parsing; the reproducibility test still requires byte equality with the committed artifact.
- Documentation is regenerated deliberately; ADR-150, phase and release evidence remain point-in-time and are not rewritten.
- Hydra facts remain in the separate ADR-156/157 layer and are not Pattern methods.
- Publication requires a separate decision naming an exact version, tag and operator; this decision does not bump the manifest, create a tag or publish.

## ADR-168 — Phase 34 authorization for the complete Pattern method inventory

Status: accepted on 2026-12-13. This ADR records phase-specific authorization only.

Problem: the roadmap requires phase-specific authorization before implementation, and ADR-167 changes the generated language database and developer dependencies.

Evidence: the user explicitly requested a complete sweep of the Strudel ecosystem, inclusion of every missing method in the next MINOR, pinned-package extraction, implementation in the working tree and no release action at this time. ADR-063 classifies compatible additive metadata as a MINOR under the frozen v1 contract.

Decision:

- Authorize Phase 34 implementation, validation and release preparation bounded by ADR-167 and the Phase 34 roadmap tasks. Implementation was performed in the working tree under this authorization.
- Keep every evidence gate in force: frozen capability, configuration, diagnostic-code and protocol contracts; a failing regression before the fix; pinned provenance and licence checks; deliberate regeneration of `generated.ts` and the corpus report; full tests, `npm run check`, corpus validation, API documentation check and measured benchmark rebaselining.
- Do not accept the phase, select a version, change the manifest version, create a tag, commit, push, publish or alter the registry. Phase acceptance and release authorization require separate explicit decisions.

Rationale: the user's instruction satisfies the phase gate while the repository's release and Git rules still require separate, per-action approval.

Consequences: `docs/ROADMAP.md` records Phase 34 as authorized with implemented tasks and acceptance pending. No published artifact changes.

## ADR-169 — Phase 34 acceptance

Status: accepted on 2026-12-13. This decision accepts Phase 34 only; it does not publish a release.

Problem: Phase 34 recorded complete implementation but remained unaccepted. The user explicitly asked to accept it while preparing the next MINOR.

Evidence: every Phase 34 task and exit criterion is recorded as complete in `docs/ROADMAP.md`. `npm run check` passed typecheck, lint, formatting, 300 API-documentation pages and 313 tests. `npm run validate:corpus` passed 484 examples, 482 clean parses, two upstream gaps, two error nodes and zero invariant failures against catalog `strudel-1.2.6:49c5ecf8`, with 1,646 symbols and 328 unresolved references. `npm run docs:api:check` and two `npm run benchmark:check` runs passed. The frozen capability, configuration, diagnostic-code and protocol contracts are unchanged.

Decision:

- Accept Phase 34, "Complete pinned Pattern method inventory", with the recorded evidence.
- Record the phase as accepted in `docs/ROADMAP.md`; do not rewrite historical phase or release evidence.
- Keep release identity, tag creation, publication and registry actions under the separate authorization in ADR-170.

Rationale: acceptance follows verified exit criteria and the user's explicit instruction; it changes no runtime behaviour beyond the implementation already recorded in ADR-167.

Consequences: no contract, dependency, generated artifact or published version changes because of this acceptance alone.

## ADR-170 — `1.5.0` release candidate authorization

Status: accepted on 2026-12-13. This decision prepares an exact release candidate only. It does not publish, tag, push a tag, mutate a registry or create a GitHub release.

Problem: the completed Phase 34 metadata work needs a controlled additive MINOR. The user requested that everything be committed and pushed so publication can be performed on a different machine that holds the npm credentials. Pushing a `v*` tag would trigger the repository's controlled OIDC workflow and publish immediately, bypassing that machine.

Evidence: the user explicitly named `1.5.0`, `v1.5.0` and `pedrozappa` as the exact release identity; explicitly chose no tag at this time; and explicitly asked for commit and push of the prepared branch. ADR-063 classifies compatible additive metadata as MINOR under the frozen v1 contract. `.github/workflows/release.yml` publishes on any pushed `v*` tag, so no tag may be pushed in this phase.

Decision:

- Select exact `strudel-lsp-server@1.5.0`, exact tag `v1.5.0` and operator `pedrozappa` for a candidate prepared in the working tree.
- Bump `package.json` and `package-lock.json` to `1.5.0`; publish a `[1.5.0]` CHANGELOG section and `.github/RELEASE_NOTES_v1.5.0.md` as candidate-only artifacts that do not claim publication.
- Commit all release-preparation artifacts and push branches to `origin`. Do not create a local tag, push a tag, create a GitHub release, change an npm dist-tag, publish or run the release driver with mutation flags.
- The publishing machine must check out the exact pushed commit, create annotated tag `v1.5.0` there, run `RELEASE_TAG=v1.5.0 RELEASE_OPERATOR=pedrozappa npm run verify:release`, and publish only after that gate passes. If `v1.5.0` is already registered, no further action is authorized.
- Keep the exact tag policy, provenance verification and controlled workflow available for the publishing machine; this decision grants no credential or OIDC authority here.

Rationale: the repository requires an exact version, tag and operator before release work, and keeps Git and publication mutations separately authorized. Deferring tag creation preserves the user's chosen publication path and avoids an unintended workflow-triggered publish.

Consequences:

- Published `1.4.0` and earlier artifacts remain immutable; `1.5.0` is not published by this decision.
- The pushed branch contains the candidate manifest, changelog, notes, generated metadata and validation evidence; no remote tag exists from this work.
- Acceptance and registry evidence for `1.5.0` require a separate decision after publication.

## ADR-171 — `v1.5.0` controlled publication and prototype-client audit exception

Status: accepted on 2026-12-13. This decision authorizes publication of the exact, already-pushed immutable tag `v1.5.0` through an explicitly added manual-dispatch path. It does not authorize a local npm publish, a retag, a replacement tarball, a dist-tag change, deprecation, unpublishing or any change to the already-published `1.4.0` and earlier artifacts.

Problem: ADR-170 prepared and selected `strudel-lsp-server@1.5.0`, tag `v1.5.0` and operator `pedrozappa`, but deliberately withheld tag creation and publication in that repository state. The user then explicitly authorized publication from this machine. The local annotated tag `d35366d5978f873cde7ce91498d57942c78cfefe` on candidate commit `5ed9a785b98fb17f706e9eb9f440722d274f2039` was audited with exact `v1.5.0` deployment tag policy `70787869`, and `RELEASE_TAG=v1.5.0 RELEASE_OPERATOR=pedrozappa npm run verify:release` passed pack/publish dry-run parity with shasum `960c44d376c55f6abc1e171fc832a0b7dbda7362`. Pushing the tag triggered controlled workflow run `49135500897`, which passed every correctness gate, package and consumer check, advisory benchmark check, runtime audit and full audit, then failed only the blocking `npm audit --prefix client` step.

Evidence: the failure is advisory `GHSA-3924-r96c-gp9w` (low severity) against `minimatch@11.0.9` in `client/package-lock.json`. The client lockfile is byte-identical between tag `v1.4.0` and the `1.5.0` candidate, so the finding is a newly published advisory in an unchanged, quarantined prototype dependency tree rather than a regression from Phase 34. ADR-128 excludes that tree from the published tarball; ADR-129 records the blocking client audit and requires separate authorization to change it. The server runtime audit reported zero vulnerabilities, `npm run check` passed 332/332 tests, corpus validation passed 484 examples with zero invariant failures, all 20 benchmark baselines were within thresholds, and `npm run verify:contents`, `verify:package` and `verify:consumer` each passed on the exact commit. A dry-run lockfile-only remediation resolves the advisory through `minimatch@11.0.13`, but the pushed tag and its tree are immutable under ADR-125 and the tag protection ruleset.

Decision:

- Authorize exact `strudel-lsp-server@1.5.0` from immutable tag `v1.5.0` at commit `5ed9a785b98fb17f706e9eb9f440722d274f2039` with operator `pedrozappa`.
- Add an input-restricted `publish-dispatch` job to the trusted `.github/workflows/release.yml` that checks out the exact `v1.5.0` tag, re-runs `verify:release` and publishes through OIDC trusted publishing in the `npm-release` environment; the existing `validate` job supplies the full correctness gate for the dispatch. A separate dispatch workflow path was attempted first and rejected by npm trusted publishing with `404` on the registry PUT, confirming that the authorized workflow path is part of the publisher identity; that file was removed. Add an exact `main` deployment policy to the environment so the dispatch run can be admitted; do not rely on the wildcard `v*` branch policy and do not change any tag policy.
- Record the prototype-client audit as an advisory, non-blocking check **for this release only** through a `continue-on-error` expression on the `release.yml` validation step, active only for the exact dispatch inputs; with the advisory identity and rationale visible in the workflow comment and this decision. Every correctness gate, `verify:release`, package verification and the runtime audit remain blocking. This supersedes the blocking client-audit step of ADR-129 only for this one publication.
- Publish only after that dispatch validation succeeds. Do not run `scripts/publish-release.mjs` with mutation flags, publish locally, deprecate, unpublish, retag, change a dist-tag or replace the immutable tarball. If `1.5.0` is already registered, take no further action.
- Record the exact candidate audit in ADR-172 and the registry, provenance, signature, install and GitHub-release evidence in ADR-173. Reconcile current-state documentation in a later commit that is not part of the immutable tag.

Rationale: the immutable tag prevents amending the client lockfile, and weakening or removing a blocking correctness gate would be inappropriate. A one-off, explicitly authorized dispatch path preserves OIDC-controlled publication from the audited tree, keeps the runtime gate blocking and makes the dev-only advisory exception auditable.

Consequences:

- `1.5.0` is published only if the dispatch validation job succeeds; `1.4.0` and earlier artifacts stay immutable.
- The prototype-client advisory remains a known, documented, dev-only finding; the permanent policy in ADR-129 is unchanged for later releases.
- The exact `main` environment policy and dispatch workflow are repository changes, not published-package content.
- Acceptance and registry evidence for `1.5.0` are recorded separately; this decision alone does not claim publication.

## ADR-172 — Exact `v1.5.0` candidate audit

Status: accepted on 2026-12-13. This ADR records the exact local annotated tag audit and exact `npm-release` tag-policy state for ADR-171's publication. It is not a second publication authorization, a legal opinion or post-publication evidence. It was written after tag creation, so it is not part of the tagged tree; the tag object and target were not changed.

Evidence:

- Tag and tree identity: annotated tag object `d35366d5978f873cde7ce91498d57942c78cfefe` points to candidate commit `5ed9a785b98fb17f706e9eb9f440722d274f2039`, tree `5c4f437f01c62fcfff0e7b0cbade972a0a02a51c` and parent `8ee42c4d25da56374ba5fdf850c1716a664f12de`; `git rev-parse v1.5.0^{commit}` and `git rev-parse HEAD` agreed at audit time. `git status --short --branch` showed a clean `main...origin/main`. `git ls-remote --tags origin refs/tags/v1.5.0` returned no remote tag before the audited push, `npm view strudel-lsp-server@1.5.0 version --prefer-online` returned `E404`, and the GitHub release lookup returned `404`.
- Exact-commit gate: `npm run check` passed strict typecheck, ESLint, Prettier, typeref API check and 332/332 tests on darwin-arm64 with Node `26.8.2` and npm `11.19.1`. `npm run validate:corpus` passed 484 examples with 482 clean parses, two known gaps and zero invariant failures. `npm run benchmark:check` passed all 20 baseline workloads with two advisory workloads. `npm run verify:contents`, `verify:package` and `verify:consumer` passed, with an 186-file tarball. `RELEASE_TAG=v1.5.0 RELEASE_OPERATOR=pedrozappa npm run verify:release` identified release `1.5.0`, tag `v1.5.0` and commit `5ed9a785b98fb17f706e9eb9f440722d274f2039`, verified the manifest, AGPL-3.0-only licence, shebang and 186-file allowlist, and reported pack/publish dry-run parity with shasum `960c44d376c55f6abc1e171fc832a0b7dbda7362` without publishing. `git diff --check` was clean.
- Artifact identity: `package.json` and both root lockfile fields declare `1.5.0`; `CHANGELOG.md` had an empty `[Unreleased]` section and a candidate-only `[1.5.0] - 2026-12-13` section; `.github/RELEASE_NOTES_v1.5.0.md` contained no publication record. The parser pin is exact `2.1.1`, the generated snapshot is `strudel-1.2.6:49c5ecf8`, and no advertised capability, configuration key, diagnostic code, severity or platform floor changed relative to published `1.4.0`.
- Tag policy: a read-only check showed the `v*` branch policy and exact tag policies through `v1.4.0` but no `v1.5.0` policy. With the operator named in ADR-170 and ADR-171, the exact `v1.5.0` tag policy was created through `gh api` with id `70787869`; the exact `main` branch policy needed by the dispatch run was created with id `70788913`. Read-only follow-up checks returned both entries. The wildcard branch policy alone remains insufficient under ADR-125.
- Initial publication attempts: the first push-triggered workflow run `49135500897` passed all correctness gates and failed only the blocking prototype-client audit (`GHSA-3924-r96c-gp9w`, `minimatch@11.0.9`); the first dispatch run `49136654455` passed validation and failed at `npm publish` with a registry `404` because npm trusted publishing did not recognize the unconfigured workflow path `.github/workflows/release-dispatch.yml`. Neither run published a version.

Rationale: these checks establish that the artifact referenced by the immutable local tag is the audited candidate and that the protected environment admits the exact tag. Keeping this record separate preserves point-in-time candidate evidence.

Consequences:

- Pushing `v1.5.0` was the publication trigger and remains a separately approved command; the exact tag and branch policies now exist.
- No claim is made here about registry metadata, signatures, provenance, installed-package behaviour or a GitHub release for `1.5.0`.
- `1.4.0` remains the latest published release at the time of this audit and its evidence is unchanged.
- The publication evidence belongs in ADR-173.

## ADR-173 — `v1.5.0` publication evidence

Status: accepted on 2026-12-13 as the final publication record for ADR-170 and ADR-171. It records completed publication and smoke evidence after ADR-172's exact tag audit. It does not authorize another publication, a patch release, a deprecation, an unpublish, a retag, a dist-tag change or any other registry mutation.

Evidence:

- Driver and workflow: the exact annotated tag `v1.5.0` was pushed manually after the ADR-172 audit rather than through `scripts/publish-release.mjs`, so no driver-generated report exists. Controlled dispatch workflow run `49138012652` at commit `5ed9a785b98fb17f706e9eb9f440722d274f2039` completed with validation job `151156172437` and dispatch publish job `151156789090` both successful. The publish job used the `npm-release` environment with OIDC trusted publishing and no npm token, from the trusted `.github/workflows/release.yml` path. The earlier failed runs are recorded in ADR-172; neither published a version.
- Registry identity: `dist-tags.latest` is `1.5.0`, `gitHead` is `5ed9a785b98fb17f706e9eb9f440722d274f2039`, the licence is AGPL-3.0-only, the package is 186 files with shasum `960c44d376c55f6abc1e171fc832a0b7dbda7362` and integrity `sha512-wbFTOPQRXxqoJHCv+1A7x2D57k3qhxdo4usEVswp7GsAtJc+b/p58W6x7rE6Kv21954fhwWhGL2uEIRxx/+8lQ==`. The registry records publication time `2026-12-13T17:08:47.079Z`; the workflow's visibility wait succeeded on attempt 11.
- Provenance and signatures: the SLSA v1 attestation subject is `pkg:npm/strudel-lsp-server@1.5.0` with ref `refs/tags/v1.5.0`, repository `https://github.com/PedroZappa/strudel-lsp-server` and workflow path `.github/workflows/release.yml`. A clean public-registry install reported 12 verified signatures and 3 verified attestations. The workflow's validation job ran the full correctness gate, package and consumer checks and the blocking runtime audit on the immutable tag; the prototype-client audit was advisory only under ADR-171.
- Release boundary: GitHub release `v1.5.0` was created from the exact tag at `2026-12-13T17:15:43Z`; `validation/release-1.5.0.json` records the evidence. No local publish, republish, deprecation, unpublish, retag or manual dist-tag change was performed. Published `1.4.0` and earlier artifacts and registry entries are unchanged.

Rationale: a successful publish is not sufficient evidence by itself; the immutable tag, controlled workflow, registry identity, tarball digests, signatures, provenance, clean install and GitHub release must all agree before the release is called complete.

Consequences:

- `1.5.0` is the latest published release. `1.4.0` and earlier releases remain available and unchanged.
- Current-state documentation and contract tests are reconciled with the published state in a later commit; that commit is not part of the immutable tag and does not change the published tarball.
- Corrections use a new version through the same tag-gated workflow; no published artifact is replaced.

## ADR-174 — Prototype client lockfile remediation after `1.5.0`

Status: accepted on 2026-12-13. This is a development-only lockfile remediation on `main` after publication. It does not create a version, tag, release or registry mutation and does not change the immutable `1.5.0` tarball.

Problem: advisory `GHSA-3924-r96c-gp9w` against `minimatch@11.0.9` in `client/package-lock.json` made the ordinary `main` CI gate fail after `1.5.0` was published. The immutable tag could not be amended, and ADR-171's advisory exception applied only to the exact dispatch inputs of that one publication.

Evidence: `npm audit --prefix client` reported one low-severity finding in the quarantined prototype client tree (ADR-128); that tree is excluded from the published file allowlist under ADR-040 and `scripts/verify-release.mjs`. A lockfile-only remediation moved `minimatch` to `11.0.13`, after which `npm audit --prefix client` reported zero vulnerabilities. The published `1.5.0` registry entry retains shasum `960c44d376c55f6abc1e171fc832a0b7dbda7362` with 186 files.

Decision:

- Apply `npm audit fix --prefix client --package-lock-only` on `main` and record it as a development-only remediation, not a new package version.
- Keep the ADR-129 blocking client-audit policy and the ADR-171 one-off dispatch exception unchanged; do not weaken either workflow.
- Verify that the published package allowlist, file count and tarball digest are unchanged; corrections to published content require a new version through the tag-gated workflow.

Rationale: the client tree is not shipped, so a non-breaking dev-lockfile update restores CI correctness without touching the released artifact.

Consequences:

- Ordinary CI on `main` can pass again; the development lockfile differs from the candidate tree but the published tarball does not.
- No capability, configuration, diagnostic code, runtime dependency, npm version or registry state changes.

## ADR-175 — Upgrade pinned Strudel metadata to the 1.3.0/1.4.0 family

Status: accepted on 2026-12-21 in the working tree. This is an additive metadata refresh for a future MINOR. It selects no LSP version, tag or publication and leaves published `1.5.0` immutable.

Problem: the project targets the latest stable Strudel release, but all metadata pins stayed in the January 2026 `1.2.6` family. The registry now contains two later waves: a January `1.3.0` browser/audio family that still depends on core `1.2.6`, and a December 2026 family where `@strudel/pattern@1.3.0` was split out of core, core-family packages reached `1.3.0`, and the already-bumped audio/web packages reached `1.4.0`. There is no single "latest version" to pin. `@strudel/reference@1.2.2` remains the latest published JSDoc source.

Alternatives considered:

- Keep `1.2.6` pins and record the registry findings. Rejected by the user, who asked to update the LSP to the new version.
- Upgrade only the January audio/web `1.3.0` family. Rejected: it adds no Pattern registrations and leaves the supported snapshot stale.
- Upgrade to the coherent December family. Accepted with the changes recorded below.

Decision:

- Pin exact `@strudel/core`, `mini`, `transpiler`, `tonal`, `xen`, `draw`, `mqtt`, `serial`, `hydra` and `pattern` at `1.3.0`, and `webaudio`, `midi`, `osc`, `soundfonts`, `csound`, `codemirror`, `web` and `repl` at `1.4.0`. Keep `@strudel/reference` at `1.2.2`; it is still authoritative for JSDoc descriptions, parameters and return annotations. All 19 sources are verified for version, tarball integrity, `AGPL-3.0-or-later` licence and Codeberg provenance before generation.
- Extend the ADR-124/ADR-167 extractor for the `@strudel/pattern` split: rewrite both `@strudel/core` and `@strudel/pattern` to their declared ESM source entry points, rewrite `@kabelsalat/web` only when that older transitive package is installed, import pattern source modules in place of the removed core modules, and recover browser-only registrations from explicit source assignments. Increase the extractor revision to 2.
- Change the generated snapshot identity to `strudel-1.3.0` / `1.3.0`, denoting the core-family generation; the audio/web `1.4.0` packages and unchanged reference `1.2.2` are listed with exact provenance in the snapshot. Derive Pattern membership, Pattern-returning names and registered globals from `@strudel/pattern@1.3.0` and `@strudel/core@1.3.0` sources. Preserve the existing tier labels: runtime presence still does not invent types, arity, mini-notation positions, validity verdicts or sample completeness.
- Re-derive the separate fact layers: Hydra facts keep the same surface because `@strudel/hydra@1.3.0` changes only its manifest version and internal core/draw dependencies; provenance moves to `1.3.0`. Strudel runtime facts move to `@strudel/repl@1.4.0` / `@strudel/web@1.4.0`, update the `s_polymeter` alias line to `dist/index.mjs:2826`, and add the genuinely new `_print` widget. `_spiral` and `_spectrum` are not duplicated into runtime facts because their generated inline-widget documentation is more informative. `compileKabel`, removed in `1.4.0`, was never a recorded fact.
- Keep `hydra-synth@1.4.0` fixed despite `@strudel/hydra` declaring `^1.3.29`, and retain the recorded generic-`AGPL` manifest versus bundled AGPL-3.0 licence discrepancy.

Evidence: all candidate tarballs were integrity-verified. The new extractor produced 1,249 method names (1,239 runtime and 10 static), 62 additions and 7 removals relative to the `1.2.6` inventory; confirmed removals include `_density`, `_log2`, `delayspeed`, `dough` and `supradough`, and confirmed additions include `onSchedule`, `cycleStruct`, `flux`, `fTranspose`, `stackCut`, `superdirt`, `print` and `_print`. `@strudel/mini@1.3.0` still contains `krill.pegjs` with unchanged cited token rules. The generated snapshot contains 1,301 symbols and 17 provenance sources. The deliberately regenerated corpus is `strudel-1.3.0:e760e616` with 1,645 symbols, 2,031 references (329 unresolved) and 473 mini-notation arguments; parser facts and all range/incremental invariants are unchanged. Full validation is recorded in `docs/TESTING_STRATEGY.md`.

Rationale: the pattern split is the authoritative source seam for method membership and Pattern identity. Keeping JSDoc from `reference@1.2.2` avoids inventing descriptions for the December API, while tier-tagged runtime records keep new names honest about their provenance.

Consequences:

- Completion, hover, signature help and diagnostics now cover the modern Strudel family, including newly registered methods and the `_print` inline widget.
- Names removed from the runtime, such as `_density`, `_log2` and `delayspeed`, are no longer indexed as Pattern methods; genuinely unknown chains still produce the existing informational finding.
- The frozen capability, configuration, diagnostic-code and protocol contracts are unchanged. No Strudel package is imported or executed by the published server.
- Published `1.5.0` remains immutable. A version, tag, changelog release section and publication require separate explicit authorization.

## ADR-176 — Phase 35 authorization for the Strudel metadata upgrade

Status: accepted on 2026-12-21. This ADR records phase-specific authorization only.

Evidence: the user explicitly asked to check for Strudel package updates and update the LSP to the new version, selected the full modern set, and chose implementation and validation without commit, tag or push.

Decision: authorize Phase 35 implementation and validation bounded by ADR-175. Keep every evidence gate in force: pinned provenance, a failing regression before the fix, deliberate metadata and corpus regeneration, full tests, `npm run check`, corpus and API-doc validation, benchmark recheck and package-contents verification. Do not accept the phase, select an LSP version, commit, tag, push or publish under this authorization.

Rationale: the repository requires phase-specific authorization and separate release authorization; the user's instruction satisfies the former only.

Consequences: `docs/ROADMAP.md` records Phase 35 as authorized with implementation complete and acceptance pending. No published artifact changes.

## ADR-177 — Phase 35 acceptance

Status: accepted on 2026-12-21. This decision accepts Phase 35 only; it does not publish a release.

Problem: Phase 35 recorded complete implementation and verification but remained unaccepted while release preparation was requested.

Evidence: every Phase 35 task and exit criterion is recorded as complete in `docs/ROADMAP.md`. `NO_COLOR=1 make check` passed typecheck, lint, formatting, 300 API-documentation pages and 336 tests. `npm run validate:corpus` passed 484 examples, 482 clean parses, two upstream gaps, two error nodes and zero invariant failures against catalog `strudel-1.3.0:e760e616`, with 1,645 symbols and 329 unresolved references. `npm run benchmark:check` and `npm run verify:contents` passed. The frozen capability, configuration, diagnostic-code and protocol contracts are unchanged.

Decision:

- Accept Phase 35, "Upgrade pinned Strudel metadata to the 1.3.0/1.4.0 family", with the recorded evidence.
- Record the phase as accepted in `docs/ROADMAP.md`; do not rewrite historical phase, release or ADR-175 evidence.
- Keep release identity, tag creation, publication and registry actions under the separate authorization in ADR-178.

Rationale: acceptance follows verified exit criteria and the user's explicit instruction; it changes no runtime behaviour beyond the metadata already recorded in ADR-175.

Consequences: no contract, dependency pin, generated artifact or published version changes because of this acceptance alone.

## ADR-178 — `1.6.0` release candidate authorization

Status: accepted on 2026-12-21. This decision prepares an exact release candidate only. It does not publish, tag, push a tag, mutate a registry or create a GitHub release.

Problem: the accepted Phase 35 metadata upgrade needs a controlled additive MINOR. The user requested that everything be committed and pushed so publication can be performed on a different machine that holds the npm credentials. Pushing a `v*` tag would trigger the repository's OIDC workflow and publish immediately, bypassing that machine.

Evidence: the user explicitly confirmed preparation of the `1.6.0` / `v1.6.0` release candidate with `pedrozappa` as operator, with commit and push of the branch but no tag or publication from this machine. ADR-063 classifies compatible additive metadata as MINOR under the frozen v1 contract. `.github/workflows/release.yml` publishes on any pushed `v*` tag, so no tag may be pushed in this phase.

Decision:

- Select exact `strudel-lsp-server@1.6.0`, exact tag `v1.6.0` and operator `pedrozappa` for a candidate prepared in the working tree.
- Bump `package.json` and `package-lock.json` to `1.6.0`; publish a `[1.6.0]` CHANGELOG section and `.github/RELEASE_NOTES_v1.6.0.md` as candidate-only artifacts that do not claim publication.
- Commit all release-preparation artifacts and push branches to `origin`. Before pushing, stage all changes, run `NO_COLOR=1 make check` against the staged tree and `git diff --cached --check`. Do not create a local tag, push a tag, create a GitHub release, change an npm dist-tag, publish or run the release driver with mutation flags.
- The publishing machine must check out the exact pushed commit, create annotated tag `v1.6.0` there, run `RELEASE_TAG=v1.6.0 RELEASE_OPERATOR=pedrozappa npm run verify:release`, and publish only after that gate passes. If `v1.6.0` is already registered, no further action is authorized.
- Keep the exact tag policy, provenance verification and controlled workflow available for the publishing machine; this decision grants no credential or OIDC authority here.

Rationale: the repository requires an exact version, tag and operator before release work, and keeps Git and publication mutations separately authorized. Deferring tag creation preserves the user's chosen publication path and avoids an unintended workflow-triggered publish.

Consequences:

- Published `1.5.0` and earlier artifacts remain immutable; `1.6.0` is not published by this decision.
- The pushed branch contains the candidate manifest, changelog, notes, generated metadata and validation evidence; no remote tag exists from this work.
- Acceptance and registry evidence for `1.6.0` require a separate decision after publication.

## ADR-179 — `v1.6.0` controlled publication from this machine

Status: accepted on 2026-12-21. This decision authorizes the exact publication prepared by ADR-178 and supersedes only that decision's deferral of tag creation and publication to another machine. It authorizes no local npm publish, workflow change, deprecation, unpublish, retag or dist-tag change.

Problem: ADR-178 deliberately left the exact `1.6.0` / `v1.6.0` candidate unpublished so that a separate machine could publish it. The user then explicitly asked to release `v1.6.0` from this machine. Two preflight gaps had to be closed first: the blocking prototype-client audit failed on a newly published `semver@7.7.2` advisory (`GHSA-rfgr-cjwv-66j6`, moderate), and the `npm-release` environment had no exact `v1.6.0` deployment tag policy. The local `node_modules` also still held the previous `1.2.6` Strudel pins, so the pinned-input reproducibility test failed until dependencies were restored from the committed lockfile.

Evidence: read-only checks showed `HEAD` and `origin/main` at `079a1c240cbb8d44accd1a8ad6aea4c2f8e7fc49`, a clean tracked tree, `npm view strudel-lsp-server@1.6.0` returning `E404`, `dist-tags.latest` at `1.5.0`, no remote `v1.6.0` tag and no GitHub release. `gh auth status` showed `PedroZappa` while `npm whoami` returned `E401`, confirming that publication must use the workflow's OIDC trusted publishing rather than a local npm token. A lockfile-only `npm audit fix --prefix client --package-lock-only` moved `semver` to `7.8.6` and synced the stale root `license` field; `npm audit --prefix client` then reported zero vulnerabilities. After `npm ci --ignore-scripts` restored the pinned tree, `NO_COLOR=1 make ci` passed the full local gate: typecheck, lint, formatting, API-documentation check, 337/337 tests, corpus validation (484 examples, zero invariant failures), package verification, offline install, advisory benchmarks and the prototype-client audit.

Decision:

- Authorize exact `strudel-lsp-server@1.6.0` from exact annotated tag `v1.6.0` at the final candidate commit with operator `pedrozappa`.
- Keep the ADR-129 blocking prototype-client audit and the ADR-171 one-off exception unchanged; use the dev-only lockfile remediation instead of weakening any gate. The `client/` tree is excluded from the published tarball.
- Create the exact `v1.6.0` deployment tag policy in the `npm-release` environment under the ADR-125 preflight; keep the required reviewer and all other environment protections intact.
- Create the annotated tag locally, run `RELEASE_TAG=v1.6.0 RELEASE_OPERATOR=pedrozappa npm run verify:release`, and only then push the exact tag to trigger the controlled workflow. Do not publish locally, run `scripts/publish-release.mjs` with mutation flags, change a dist-tag, deprecate, unpublish, retag or replace the immutable commit.
- Record exact tag, registry, provenance, signature and GitHub-release evidence in a separate decision after publication; reconcile current-state documentation in a later commit that is not part of the immutable tag.

Rationale: the user's explicit release instruction supplies the separate authorization ADR-178 withheld. A dev-only lockfile fix restores the blocking CI gate without weakening it or changing the published artifact, and the exact tag policy prevents a predictable blocked publish job.

Consequences:

- `1.5.0` and earlier artifacts remain immutable. `1.6.0` is published only if every controlled workflow gate succeeds.
- The candidate commit gains one follow-up commit containing only the dev lockfile remediation and this authorization; the published tarball allowlist remains `dist/src` and `LICENSE`.
- Pushing `v1.6.0` is the irreversible publication trigger and stays a separately confirmed command.

## ADR-180 — `v1.6.0` publication evidence

Status: accepted on 2026-12-21 as the final publication record for ADR-178 and ADR-179. It records publication, registry, provenance and smoke evidence. It does not authorize another publication, a patch release, a deprecation, an unpublish, a retag, a dist-tag change or any other registry mutation.

Evidence:

- Tag and preflight: the annotated tag object `51af99ff22ecb4143d6af722d8cc7ffa04801c04` points to candidate commit `ed0e61f1a669b863ac3842e87422189833259b7d`; `HEAD` and the tag commit agreed, the tracked tree was clean and `git ls-remote` showed no remote tag before the push. The exact `v1.6.0` deployment tag policy was created with id `71959715`, and `npm view strudel-lsp-server@1.6.0` returned `E404` before publication.
- Local gate: `NO_COLOR=1 make ci` passed typecheck, lint, formatting, API documentation, 337/337 tests, corpus validation, package and consumer checks, advisory benchmarks and the prototype-client audit. `RELEASE_TAG=v1.6.0 RELEASE_OPERATOR=pedrozappa npm run verify:release` passed pack/publish dry-run parity with shasum `f0a3f499de80b57d87302ca6dcecf31d1d83a8c0` and 186 files. The dev-only client lockfile remediation moved `semver` from `7.7.2` to `7.8.6` and synced the root `license` field; `npm audit --prefix client` then reported zero findings.
- Workflow: run `50811334902` passed every validation job and the publish job reported `+ strudel-lsp-server@1.6.0` with the same shasum, signed a SLSA provenance statement to transparency-log index `4528052330`, then failed only the bounded visibility wait after 12 polls. The subsequent signature-verification step was skipped. Independent bounded polling confirmed registry visibility on attempt 7 after the workflow ended, and `time` records `1.6.0` at `2026-12-21T13:39:06.522Z`.
- Registry identity: `dist-tags.latest` is `1.6.0`, `gitHead` is `ed0e61f1a669b863ac3842e87422189833259b7d`, the licence is `AGPL-3.0-or-later`, the package has 186 files, shasum `f0a3f499de80b57d87302ca6dcecf31d1d83a8c0` and integrity `sha512-xC/FP2pzMYWrBwplp2u0uI40RWUwShDtiKSXWi2lyMyT2qqRsQKCiT1IuwdKUjgWbZjfZrzj/cAd98oVM5ZImA==`.
- Provenance and smoke: the SLSA v1 subject digest is `c42fc53f6a733185ab070a65a76bb4b88e344565304a10ed88a4975a2da5c8cc93daaa91b10282893d48bb074a5238166d98df66bce3fdc01df7ca1533964898`, with ref `refs/tags/v1.6.0`, repository `https://github.com/PedroZappa/strudel-lsp-server` and path `.github/workflows/release.yml`. A tarball fetched from the public registry reproduced the shasum and integrity exactly. A clean install with `--ignore-scripts` reported 12 verified registry signatures and 3 verified attestations. The GitHub release was created from the exact tag with reconciled notes.

Rationale: a successful publish is not sufficient evidence by itself; the immutable tag, controlled workflow, registry identity, tarball digests, provenance, clean install and GitHub release must all agree before the release is called complete. The failed visibility step is a registry-propagation race, not a failed publication, and no republish was attempted.

Consequences:

- `1.6.0` is the latest published release. `1.5.0` and earlier artifacts remain available and immutable.
- Current-state documentation, the candidate artifacts and contract tests are reconciled in a later commit that is not part of the immutable tag; the published tarball is unchanged.
- Corrections use a new version through the same tag-gated workflow; no published artifact is replaced.

## ADR-181 — Upgrade the parser pin to 2.2.1

Status: accepted on 2026-12-22 in the working tree. This is a pinned parser upgrade for a future release. It selects no LSP version, tag or publication and leaves published `1.6.0` immutable on `2.1.1`.

Problem: `tree-sitter-strudel@2.2.1` was published on 2026-12-22 with upstream mini-notation grammar improvements and corrected licence metadata. The working tree pinned `2.1.1`, which rejects sequenced Euclidean forms such as `s("bd(3 5,8 16)")` and declared `AGPL-3.0-only` while bundling AGPL-3.0 text.

Evidence: both npm tarballs were integrity-verified. `2.2.1` integrity is `sha512-t1GhgoyQPShLK0emqig5SdhCXmnWBccZ1Zwuhh5Ol8k+B2i80oBmlzwcSfLVVEQAAf+uss2soo6y+0qbCvwTWA==` and SHA-1 `f5e6b7188cc82b5d08c3a0bd3d84a4f443657025`; the repository remains `https://github.com/PedroZappa/tree-sitter-strdl` and the declared licence is now `AGPL-3.0-or-later`, matching the bundled AGPL `LICENSE` and this project's licence. The tarball contains the same 26 files, all six platform prebuilds and byte-identical `queries/highlights.scm` and `queries/locals.scm`. `src/node-types.json` keeps all 112 public node types, token literals and fields; the only grammar delta is inside `mini_euclidean` (`_mini_euclidean_argument`, `_mini_euclidean_sequence`, optional commas and sequence-valued `pulse`/`step`/`rotation`, with `step` no longer required), plus removal of six GLR conflicts and regeneration of `parser.c` and `array.h` with tree-sitter-cli `0.27.3`. `LANGUAGE_VERSION` stays 15, inside `tree-sitter@0.25.1`'s compatible 13–15 range, and loading, parsing and query compilation succeed on Linux x64. The `%` modulo and `??` nullish-coalescing gaps are unchanged.

Decision:

- Upgrade exact runtime dependency `tree-sitter-strudel` from `2.1.1` to `2.2.1`; keep `tree-sitter@0.25.1` and the ADR-141 stable `SyntaxKind` projection unchanged.
- Upgrade `EXPECTED_PARSER_VERSION` in `scripts/validate-corpus.mjs` to `2.2.1` and deliberately regenerate `validation/real-corpus.json`.
- Add a parser regression asserting that sequenced Euclidean forms introduced by `2.2.1` parse cleanly while the two accepted host-operator gaps remain rejected.
- Update current-state parser provenance in `docs/PARSER_INTEGRATION.md`, `docs/PROJECT_SPEC.md`, `README.md` and `validation/README.md`; keep historical ADR-122/141/152 evidence immutable.

Consequences:

- Validated corpus under `2.2.1` is unchanged: catalog `strudel-1.3.0:e760e616`, 484 examples, 482 clean parses, two accepted upstream gaps (`register` → `??`, `filterHaps` → `%`), two error nodes, 1,645 symbols, 329 unresolved references and zero range/incremental invariant failures.
- The stable syntax contract is unchanged: no public node types, query captures or `SyntaxKind` values were added or removed. Sequenced Euclidean mini-notation now parses without errors; the server's recovery-oriented mini AST still makes no runtime `seg` semantics claim.
- The parser licence declaration now agrees with its bundled licence text and the project's `AGPL-3.0-or-later` licence.
- No advertised capability, configuration key, diagnostic code, severity or protocol field changes. Published `1.6.0` retains `2.1.1` and its earlier licence declaration. Any release of this upgrade requires a separate decision naming an exact version, tag and operator.

## ADR-182 — Phase 36 acceptance for the parser pin 2.2.1 upgrade

Status: accepted on 2026-12-22. This decision accepts the parser upgrade recorded in ADR-181 only; it does not publish a release.

Problem: ADR-181 upgraded the working-tree parser pin to `tree-sitter-strudel@2.2.1` with full validation evidence, but the upgrade remained unaccepted while release preparation was requested.

Evidence: every ADR-181 verification gate passed on Linux x64 with Node `26.15.1` and `tree-sitter@0.25.1`: `NO_COLOR=1 make check` (typecheck, lint, formatting, 300 API-documentation pages, 339 tests), `npm run validate:corpus` (catalog `strudel-1.3.0:e760e616`, 484 examples, 482 clean parses, two upstream gaps, two error nodes, zero invariant failures), `npm run benchmark:check`, `npm run docs:api:check`, `npm run verify:contents` and `npm run verify:package` including clean ignore-scripts install, native prebuild load and stdio handshakes. The 112 public node types, query captures, stable `SyntaxKind` contract and frozen capability/configuration/diagnostic-code contracts are unchanged. The `2.2.1` licence declaration now matches its bundled AGPL-3.0 text and this project's `AGPL-3.0-or-later` licence.

Decision:

- Accept the `tree-sitter-strudel@2.2.1` parser pin upgrade recorded in ADR-181 as an additive MINOR syntax improvement under ADR-065.
- Record the acceptance in `docs/ROADMAP.md` as Phase 36 without rewriting historical ADR-122, ADR-141 or ADR-152 evidence.
- Keep release identity, tag creation, publication and registry actions under the separate authorization in ADR-183.

Rationale: acceptance follows verified exit criteria and the user's explicit instruction; it changes no capability contract beyond the upstream syntax the pinned parser now accepts.

Consequences: no source behaviour, generated metadata or corpus fact changes because of this acceptance alone. Published `1.6.0` remains immutable on `2.1.1`.

## ADR-183 — `1.7.0` release candidate authorization

Status: accepted on 2026-12-22. This decision prepares an exact release candidate only. It does not publish, tag, push a tag, mutate a registry or create a GitHub release.

Problem: the accepted `2.2.1` parser pin needs a controlled additive MINOR. The user requested preparation of the `v1.7.0` release candidate. Pushing a `v*` tag would trigger the repository's OIDC workflow and publish immediately, bypassing the user's chosen publishing machine.

Evidence: the user explicitly asked for the `1.7.0` / `v1.7.0` release candidate; the project's operator is `pedrozappa`. ADR-065 classifies a compatible parser/metadata upgrade as MINOR under the frozen v1 contract. `.github/workflows/release.yml` publishes on any pushed `v*` tag, so no tag may be pushed in this phase.

Decision:

- Select exact `strudel-lsp-server@1.7.0`, exact tag `v1.7.0` and operator `pedrozappa` for a candidate prepared in the working tree.
- Bump `package.json` and `package-lock.json` to `1.7.0`; publish a `[1.7.0]` CHANGELOG section and `.github/RELEASE_NOTES_v1.7.0.md` as candidate-only artifacts that do not claim publication.
- Commit all release-preparation artifacts and push branches to `origin`. Before pushing, stage all changes, run `NO_COLOR=1 make check` against the staged tree and `git diff --cached --check`. Do not create a local tag, push a tag, create a GitHub release, change an npm dist-tag, publish or run the release driver with mutation flags.
- The publishing machine must check out the exact pushed commit, create annotated tag `v1.7.0` there, run `RELEASE_TAG=v1.7.0 RELEASE_OPERATOR=pedrozappa npm run verify:release`, and publish only after that gate passes. If `v1.7.0` is already registered, no further action is authorized.

Rationale: the repository requires an exact version, tag and operator before release work, and keeps Git and publication mutations separately authorized. Deferring tag creation preserves the user's chosen publication path and avoids an unintended workflow-triggered publish.

Consequences:

- Published `1.6.0` and earlier artifacts remain immutable; `1.7.0` is not published by this decision.
- The pushed branch contains the candidate manifest, changelog, notes, parser pin and validation evidence; no remote tag exists from this work.
- Acceptance and registry evidence for `1.7.0` require a separate decision after publication.

## ADR-184 — Make post-publish registry visibility wait non-blocking on timeout

Status: accepted on 2026-12-22 in the working tree. This decision fixes a CI release-workflow failure mode; it does not publish, republish, retag or change a dist-tag.

Problem: the controlled workflow's "Wait for published version to become visible" step polled `npm view` only 12 times at 15-second intervals (3 minutes) and failed the entire publish job when npm's registry propagation took longer. This occurred after successful publications in `1.2.0` (ADR-144), `1.6.0` (ADR-180) and `1.7.0` (workflow run `51039891759`, attempt 2). In the `1.7.0` run the `Publish with trusted publishing` step succeeded with shasum `8913f69a83585c26a7b8ad39421fc52c8fd346c0`, the visibility step exhausted its 12 polls, and `strudel-lsp-server@1.7.0` became visible at `2026-12-22T11:17:07.278Z` with the exact same shasum, integrity `sha512-Et82XDdRUgdXsv94AyT/VeqKlYDUHk9niMzW+zG5/2du8kKZu/t7aF4MfdiNXagZJBqBMPVm6cAWvEOmb4mlvg==` and `gitHead` `88bc8cabc4c11479818038b15ed9b31872977e36`. The workflow's signature verification step was skipped and no GitHub release was created by that run.

Decision:

- In both publish jobs in `.github/workflows/release.yml`, align the visibility wait with `scripts/publish-release.mjs`: 40 polls at 15-second intervals (10 minutes), each using a fresh temporary npm cache directory with `--prefer-online` so cached 404 responses cannot mask propagation. Raise the publish job timeout to 30 minutes.
- Emit `visible=true`/`visible=false` outputs. On an exhausted window, emit a GitHub Actions warning and complete the visibility step successfully instead of failing the publish job; gate "Verify published signatures and attestations" on `visible == 'true'`. `npm publish --access public` remains the authoritative proof that publication succeeded; visibility timing is a propagation concern, not a publication correctness failure.
- Keep all pre-publication verification, the `npm-release` environment protection and the signature/attestation check intact whenever the package is visible. When propagation exceeds 10 minutes, a person verifies signatures independently against the immutable registry artifact.

Rationale: ADR-070's bounded wait fixed an immediate `ETARGET` race, but a 3-minute ceiling is shorter than observed npm propagation. Treating a visibility timeout as a warning removes repeated false failures while preserving honest reporting of skipped verification.

Consequences:

- Future tag-triggered publications no longer fail solely because registry propagation exceeds 3 minutes; signature verification still runs whenever the package becomes visible within the bounded window.
- ADR-070, ADR-144 and ADR-180 historical failure evidence is unchanged.
- This workflow fix is a working-tree change after `v1.7.0` was published; it does not alter the immutable `1.7.0` artifact or tag.

## ADR-185 — `v1.7.0` publication evidence and visibility-wait correction

Status: accepted on 2026-12-22 as the final publication record for ADR-183 and the workflow correction recorded in ADR-184. It does not authorize another publication, a patch release, a deprecation, an unpublish, a retag or a dist-tag change.

Evidence:

- Tag and preflight: the annotated tag object `74684e0fc554f45bdfa053ab0fe1392f4e5b595d` points to candidate commit `88bc8cabc4c11479818038b15ed9b31872977e36`; `HEAD` and the tag commit agreed, the tracked tree was clean, `npm view strudel-lsp-server@1.7.0` returned `E404` before publication, and no remote `v1.7.0` tag existed. `gh auth status` showed `PedroZappa` while `npm whoami` returned `ENEEDAUTH`, confirming controlled OIDC publication. The exact `v1.7.0` deployment tag policy was created (branch-type policy `72108955` was replaced with tag-type policy `72109611`), `NO_COLOR=1 make ci` passed all local gates including the prototype-client audit, and `RELEASE_TAG=v1.7.0 RELEASE_OPERATOR=pedrozappa npm run verify:release` passed pack/publish dry-run parity with shasum `8913f69a83585c26a7b8ad39421fc52c8fd346c0` and 186 files.
- Workflow: pushing `v1.7.0` triggered run `51039891759`. Attempt 1 was rejected by the environment branch policy because the initial policy had `type: branch` instead of `type: tag`. After replacing that policy with a tag-type policy and rerunning, attempt 2 passed every validation job and `Publish with trusted publishing` with shasum `8913f69a83585c26a7b8ad39421fc52c8fd346c0`, then failed only `Wait for published version to become visible` after 12 polls (3 minutes). A required-reviewer approval was issued via `POST /actions/runs/51039891759/pending_deployments`. Independent confirmation found `1.7.0` visible at `2026-12-22T11:17:07.278Z` with the exact same shasum. ADR-184 replaced the 3-minute hard-fail wait with a bounded 10-minute fresh-cache wait whose exhaustion emits a warning instead of failing the publish job.
- Registry identity: `dist-tags.latest` is `1.7.0`, `gitHead` is `88bc8cabc4c11479818038b15ed9b31872977e36`, licence `AGPL-3.0-or-later`, 186 files, shasum `8913f69a83585c26a7b8ad39421fc52c8fd346c0`, integrity `sha512-Et82XDdRUgdXsv94AyT/VeqKlYDUHk9niMzW+zG5/2du8kKZu/t7aF4MfdiNXagZJBqBMPVm6cAWvEOmb4mlvg==`. A registry tarball download reproduced both digests.
- Provenance and smoke: a clean public-registry install reported 12 verified signatures and 3 verified attestations. The SLSA v1 provenance subject digest is `12df365c3751520757b2ff780324ff55ea8a9580d41e4f6788ccd6fb31b9ff676ef24299bbfb7b685e0c7dd88d5da819241a8130f566e9c016bc43a66f89a5be`, with ref `refs/tags/v1.7.0`, repository `https://github.com/PedroZappa/strudel-lsp-server`, path `.github/workflows/release.yml` and invocation `https://github.com/PedroZappa/strudel-lsp-server/actions/runs/51039891759/attempts/2`. GitHub release `v1.7.0` was created from the exact tag with reconciled notes.

Rationale: the publication succeeded and all artifact, signature and provenance checks agree; the failed visibility step was a registry-propagation race already addressed by ADR-184. A successful publish is not sufficient evidence by itself, so independent registry, signature and provenance verification was completed before recording this decision.

Consequences:

- `1.7.0` is the latest published release; `1.6.0` and earlier artifacts remain immutable.
- Current-state documentation, candidate artifacts and contract tests are reconciled in a later commit that is not part of the immutable tag; the published tarball is unchanged.

## ADR-186 — Upgrade the pinned formatter to `strudel-formatter@0.2.0`

Status: accepted on 2026-12-23 in the working tree. This dependency upgrade is implemented and validated but not accepted as a phase or released; it selects no LSP version, tag or publication and leaves published `1.7.0` immutable on `0.1.0`.

Problem: `strudel-formatter@0.1.0` declared `AGPL-3.0-only` while bundling AGPL-3.0 text and depended on `tree-sitter-strudel@2.0.3`, so the installed tree carried two parser versions after ADR-181/182 upgraded the server to `2.2.1`. `strudel-formatter@0.2.0` was published on 2026-12-22 to align both.

Evidence: registry integrity `sha512-CrTaoBf1zgZp2npVRxslsY8T0OEBRdfWq988qfqMKsaHL4K2j2VdczhgDaSHUqHfOd3DS5QlHFOcuCJLYobIbg==`, shasum `6eb5b4249620d66eeda20b2bb3bc537dacff8a62`, 134 files, SLSA v1 attestation matching that integrity, `AGPL-3.0-or-later`, repository `https://github.com/PedroZappa/strudel-formatter`, runtime dependencies `tree-sitter@0.25.1` and `tree-sitter-strudel@2.2.1`. Only three runtime JS files changed relative to `0.1.0` (parser CST error-suppression traversal and error-region skipping for `mini_*` subtrees); exports, `createFormatter`, `format`, `formatRange`, `check`, LSP helpers, eight diagnostic codes, error policies, config defaults and `.d.ts` API are otherwise unchanged. Differential probes over 55 well-formed and malformed cases found byte-identical formatted output and diagnostics on all well-formed code; differences were confined to conservatively preserving statements with temporarily malformed mini notation inside strings/templates under parser `2.2.1`. No source change to `src/features/formatting.ts` was needed.

Decision:

- Upgrade exact runtime dependency `strudel-formatter` from `0.1.0` to `0.2.0` in `package.json` and `package-lock.json`; keep `tree-sitter-strudel@2.2.1` shared by server and formatter.
- Update the formatter pin assertions in `test/compatibilityPolicy.test.ts` and `test/releaseWorkflow.test.ts`, and update current-state formatter references in documentation without rewriting historical ADR-139/140/144 evidence.
- Keep the frozen capability, configuration and diagnostic-code contracts unchanged; formatter adapter logic stays in `src/features/formatting.ts`.

Consequences:

- One parser version (`2.2.1`) and one licence declaration (`AGPL-3.0-or-later`) now cover the server, formatter and parser.
- Well-formed Strudel formatting behaviour is unchanged. On temporarily malformed mini notation inside strings or templates, the formatter conservatively preserves the statement and emits parser diagnostics instead of applying an edit; this is consistent with the live-coding quiet-diagnostics policy and does not crash the server.
- The formatter's `mini_*` error-suppression fix is recorded from its changelog; the differential probes did not observe an output difference against released `0.1.0`, so no such claim is made here.
- Published `1.7.0` remains immutable on `0.1.0`. Any release of this upgrade requires a separate decision naming an exact LSP version, tag and operator.

## ADR-187 — Web-REPL language-fact sweep, full Hydra surface and curated upstream-commit Strudel facts

Status: accepted on 2026-12-24 in the working tree. Implemented and validated but not accepted as a phase or released; it selects no LSP version, tag or publication and leaves published `1.7.0` immutable. The operator explicitly chose curated facts pinned to the upstream commit for names absent from published npm packages and the full `hydra-synth@1.4.0` Hydra surface.

Problem: `gradient()` and `.thresh()` did not resolve in the LSP although they work in the web REPL. They are Hydra facts from `hydra-synth@1.4.0` (`src/glsl/glsl-functions.js:200`, `:910`) omitted by the bounded ADR-156/159 Hydra surface (5 of 7 generators, 17 of 44 chain methods). A wider sweep found additional Strudel names that the web REPL exposes but the pinned `@strudel/reference@1.2.2` JSDoc snapshot does not record, plus four stepwise methods added on upstream `main` after the pinned `ef38980b` npm release family.

Evidence:

- Upstream `https://codeberg.org/uzu/strudel.git` `main` at commit `23e2663873b34a554453d562d0e5c685e52e040f` (2026-12-24 10:53:08 +0100), 311 commits after the tag commit `ef38980b1219891f536a756d5a16a15596c106e8` that produced all pinned `@strudel/*@1.3.0/1.4.0` packages. Latest published npm versions remain `@strudel/core@1.3.0`, `@strudel/reference@1.2.2` and `@strudel/repl@1.4.0`.
- The web REPL (`https://strudel.cc/`) embeds 624 generated documentation records from that upstream commit. Comparing those records and the upstream registered-name inventory against the 1,301-symbol generated catalog and 64-fact Hydra layer isolated the missing user-facing names.
- `hydra-synth@1.4.0` is an already installed exact-pinned build-time input (integrity `sha512-suKn8wjx5Kqvj5Ev0aTByNzpT+7PTX2Qu83h9mIp7CArFn14VVNxlm6hBS0T/O4GG2E9P9SHvhyN2Ue0f1jH5A==`, manifest licence `AGPL`, bundled `AGPL-3.0` text). `GeneratorFactory._addMethod` publishes every `type: 'src'` entry as a bare global (`noise`, `voronoi`, `osc`, `shape`, `gradient`, `src`, `solid`, `prev`) and every other entry as a chain method; `hydra-synth.js:360-378` publishes `o0`–`o3` and `s0`–`s3`. Licence evidence and no-vendoring rules from ADR-156 remain unchanged.
- Pinned package sources already in `package-lock.json` establish the old-missing Strudel names: `@strudel/pattern@1.3.0` (`signal`, `steady`, `base`, `chooseIn`, `setDefaultJoin`, `isquare`, `isquare2`, `nothing`, `secondsPer`, `sper`, `open`, `close`), `@strudel/core@1.3.0` (`all`, `setcpm`, `setcps`, `backgroundImage`, `cleanupUi`, `p`, `q`, `p1`–`p9`, `d1`–`d9`, `q1`–`q9`), `@strudel/edo@0.2.0` (`edoScale` global and method), `@strudel/xen@1.3.0` (`edo`), `@strudel/repl@1.4.0` (`piano`).
- Upstream-main-only names are pinned to commit `23e2663873b3`: `fairShare`, `stepearly`, `steplate`, `withStep` (`packages/pattern/stepwise.mjs`) and the web-REPL-dough controls `dough`, `initDough`, `group`, `voices`, `glide`, `groupmod`, `gmod` (`packages/dough/dough.mjs`, `packages/dough/lib.mjs`; loaded by `website/src/repl/util.mjs:102`). `@strudel/dough` is a private workspace package, so no npm dependency can be pinned for it.

Decision:

- Supersede ADR-159's bounded Hydra surface with the complete `hydra-synth@1.4.0` fact surface in `src/languageDatabase/hydra.ts`: 8 global generators, 45 chain methods (44 GLSL transforms plus `out`), `o0`–`o3` output sources, `s0`–`s3` input sources, `initHydra`, `clearHydra` and `H` (19 global facts + 45 chain facts). Keep the separate, provenance-tagged, offline fact layer and form-based collision rule from ADR-156/157; no Hydra package is imported by the published server.
- Add `src/languageDatabase/strudelUpstream.ts` as a separate curated offline fact layer with provenance on every entry, merged after `STRUDEL_RUNTIME_FACTS` in `createDefaultLanguageDatabase`. Leave `src/languageDatabase/generated.ts`, its 17 pinned sources and the extractor unchanged.
- Add no new dependencies, settings, capabilities, diagnostic codes, filetypes, runtime imports or telemetry. Genuinely unknown names keep the existing informational diagnostics.

Consequences:

- `gradient()` and `.thresh()` now resolve in completion, hover, signature help and diagnostics; 52 GLSL functions and all 8 Hydra source slots are covered and checked against the pinned source in `test/metadata/hydraFacts.test.ts`.
- All user-facing pattern-language names in the web REPL's 624 documentation records and all upstream registered pattern names now resolve; 71 remaining documentation names are internal helpers, class internals or host website API functions outside the Strudel pattern language.
- `validation/real-corpus.json` is deliberately refreshed to catalog `strudel-1.3.0:1d2dc3ec` with zero invariant failures. The frozen capability, configuration, diagnostic-code and protocol contracts remain intact.
- Published `1.7.0` remains immutable. Any release carrying this increment requires a separate version, tag and explicit publication authorization.

## ADR-188 — Web-REPL signature and deprecation precision overrides

Status: accepted on 2026-12-25 in the working tree. Implemented and validated but not accepted as a phase or released; it selects no LSP version, tag or publication and leaves published `1.7.0` immutable.

Problem: ADR-187 closed the web-REPL name-coverage gap, but `@strudel/reference@1.2.2` still supplied stale signatures and deprecation flags for shared names compared with the upstream `main` documentation served by `https://strudel.cc/`. Twenty-four shared names had differing parameter lists, upstream marked `loopAtCps`, `midi2note` and `tune` deprecated, and upstream `op_bjorklund` added a single-argument Euclidean form.

Evidence: web REPL docs and source at commit `23e2663873b34a554453d562d0e5c685e52e040f`, including `packages/pattern/pattern.mjs:405` (`queryArc(begin, end, controls = {})`), `packages/pattern/register.mjs:55` (config object and rest args), `packages/superdough/superdough.mjs:141` (`aliasBank(...args)`), `packages/draw/pianoroll.mjs:80`, `packages/draw/pitchwheel.mjs:165`, `packages/draw/spiral.mjs:157`, `packages/webaudio/scope.mjs:114`, `packages/core/controls.mjs:3652/3709/3746`, `packages/midi/midi.mjs:307` (options-object signatures), plus authoritative parameter renames in `packages/pattern/composers.mjs:139`, `packages/pattern/drawLine.mjs:28`, `packages/pattern/misc.mjs:55/78`, `packages/pattern/pattern.mjs:46/116`, `packages/pattern/signal.mjs:335/546/572` and `packages/superdough/superdough.mjs:50/89`. The pinned `cpm` deprecation (`@strudel/pattern@1.3.0 pattern.mjs:2549`) is deliberately retained because the web REPL docs omit `cpm` and existing contract tests assert that pinned flag.

Decision:

- Add an optional `deprecated` override to `ManualSemanticEntry` and honour it in `generatedRecord`, keeping `generated.ts` and all 17 pinned sources unchanged. Add curated deprecations for `Pattern.loopAtCps`, `midi2note` and `Pattern.tune`.
- Add 22 curated signature overrides with upstream-commit provenance covering arity extensions (`queryArc`, `register`, `aliasBank`, `Pattern`), options-object documentation (`lfo`, `env`, `bmod`, `pianoroll`, `pitchwheel`, `spiral`, `fscope`, `midi`) and authoritative parameter-name corrections (`slowcatPrime`, `drawLine`, `partials`, `phases`, `appWhole`, `useRNG`, `brandBy`, `irand`, `setMaxPolyphony`, `setGainCurve`).
- Update `TOKEN_DESCRIPTIONS.euclid` in `src/miniNotation/documentation.ts` to document the single-argument `a(3)` form alongside `a(3,8)` and `a(3,8,1)`.

Consequences:

- Hover, completion and signature help for the 22 refined names now reflect upstream parameter names and options-object arity; `loopAtCps`, `midi2note` and `tune` surface the upstream deprecation note. Genuinely unknown names and the frozen capability, configuration, diagnostic-code and protocol contracts are unchanged.
- `validation/real-corpus.json` is deliberately refreshed to catalog `strudel-1.3.0:4eb150ae` with zero invariant failures. Published `1.7.0` remains immutable.
- Runtime-loaded sample/bank names fetched by the web REPL from remote JSON remain outside this offline fact layer and are assessed separately.

## ADR-189 — Offline, name-only curated sample-name facts

Status: accepted on 2026-12-25 in the working tree. Implemented and validated but not accepted as a phase or released; it selects no LSP version, tag or publication and leaves published `1.7.0` immutable. The operator explicitly accepted unlicensed third-party sample lists as name-only curated metadata with pinned commits.

Problem: the web REPL's `s("...")` completions include code-defined synth and soundfont names plus remote JSON sample maps that were absent from the LSP. ADR-088's completeness gate still prevents a global `unknown-sample` diagnostic, but spelling suggestions and hover provenance can be offered offline without claiming runtime availability.

Evidence:

- Exact-pinned AGPL packages already in `package-lock.json`: `superdough@1.4.0` (`sha512-AGcPub70kcY2ZckoC57xJU3QzKSKJVnXt5T2Yqje0uvy2FYJd9KPc78WNrQ/Euq1v2XePatii1GSp5Xo6OTc0w==`, `synth.mjs:23` 6 waveforms, `helpers.mjs:7` 4 noises, `zzfx.mjs:82` 7 zzfx sounds) and `@strudel/soundfonts@1.4.0` (`sha512-j0+kMnO7HPULDXbDDGbCCYXWOXrmGMblihP8OAwU3gB0iKJPmh4gCgKu+Wj0/0dIj/RUaoXYFxz91DmQIA9wog==`, `gm.mjs` 125 GM instrument names). Both declare `AGPL-3.0-or-later` and Codeberg provenance.
- Web REPL sample maps from `packages/repl/prebake.mjs:57-65` and `website/src/repl/util.mjs`, pinned to exact commits with SHA-256 digests of the fetched JSON: `felixroos/dough-samples@9eacfc86ec43` (`tidal-drum-machines.json` 683 keys, `piano.json` 1, `Dirt-Samples.json` 9, `vcsl.json` 128, `mridangam.json` 13; no repo licence, mixed per-sample licences in README), `tidalcycles/uzu-drumkit@2f3e05c70ab4` (`strudel.json` 16; Unlicense) and `todepond/samples@f58b31730819` (`tidal-drum-machines-alias.json` 67 bank aliases; no licence). Only the `_base` metadata keys are excluded; no audio, bass URLs, JSON maps or sample data are vendored.
- `scripts/generate-sample-names.mjs` verifies the pinned package versions, integrities and licences, fetches only the pinned commit URLs, records SHA-256 digests and emits `src/languageDatabase/sampleNames.ts` with 1,059 deduplicated, sorted names.

Decision:

- Add `src/languageDatabase/sampleNames.ts`, `src/languageDatabase/strudelSamples.ts` and `scripts/generate-sample-names.mjs` (`npm run generate:samples`, `make generate-samples`). Merge `STRUDEL_SAMPLE_FACTS` as `kind: 'sample'` runtime facts in `createDefaultLanguageDatabase`; no dependency, runtime import or network access is introduced.
- Every fact describes itself as a name-only offline snapshot whose runtime availability depends on the active session. No `unknown-sample` diagnostic, new severity, capability or configuration key is introduced; ADR-088's frozen diagnostic contract remains intact.
- Keep mini-notation hover authoritative for literal `samples({...})` keys and documented examples even when a builtin sample symbol resolves, and filter/sort sample candidates by prefix before materialising documentation to keep completion responsive at this catalog size.

Consequences:

- Mini-notation `s("...")` / `sound("...")` completion and hover now cover 1,059 curated spellings, including `bd`, `casio`, `gm_piano`, `sine`, `balafon` and bank aliases such as `AJKPercusyn`. Names containing `_` remain subject to the mini-notation weight operator; bank aliases support the colon form.
- Licensing observations are preserved verbatim in `STRUDEL_SAMPLE_PROVENANCE` without claiming compatibility for unlicensed third-party lists; the accepted scope is short name strings only.
- `validation/real-corpus.json` is deliberately refreshed to catalog `strudel-1.3.0:ab7c1e9e` (1,719 symbols, 2,105 references, 329 unresolved, zero invariant failures); the 22-layer benchmark check stayed within advisory thresholds. Published `1.7.0` remains immutable.

## ADR-190 — Full-repo audit remediation (correctness, performance, security and test confidence)

Status: accepted on 2026-12-25 in the working tree. Implemented and validated but not accepted as a phase or released; it selects no LSP version, tag or publication and leaves published `1.7.0` immutable.

Problem: a full audit across security, correctness, performance and test/CI quality identified two high-severity semantic-analysis defects, two measured quadratic hot paths, one transport crash path on configuration errors, one unbounded stdin framing surface inherited from `vscode-jsonrpc`, mid-word completion range corruption, and weaker test/provenance assertions introduced with ADR-187/188/189.

Evidence:

- Correctness reproductions on compiled `dist/`: `s("hh*8").sometimes(x=>x.speed("0.5"))` produced an unresolved `x` and skipped the entire arrow body; `const pat = s;\npat("bd*4")` produced no reference to `s` and left `pat` untyped; `s("bd").fas|t(2)` completed `fast` with a `[8,11]` range covering only `fas` (yielding `fastt(2)`).
- Performance probes and V8 CPU profiles before the fix: `offsetToPosition` accounted for 72–83% of samples in semantic analysis and 75.3% in bare completion; 400-statement analysis p50 was 94.230 ms and 16.7 KB bare completion p50 was 19.482 ms.
- Security inspection confirmed `refreshConfiguration` awaited `connection.workspace.getConfiguration` outside `guardAsync` with `void` callers (unhandled rejection terminates Node 24/26), and `vscode-jsonrpc@10.0.1` parses `Content-Length` with `parseInt` and no body-size or pending-buffer quota.
- `npm audit --json` reported 4 dev-only advisories (`ws` high, `osc`/`@strudel/osc` moderate, `minimatch` low); `npm audit --omit=dev` reported 0 runtime advisories.

Decision:

- **Semantic correctness** (`src/semantic/statementAnalyzer.ts`, `src/semantic/analyzer.ts`, `src/semantic/model.ts`): select arrow parameters and bodies by grammar position rather than excluding `formalParameters`; select variable initializers as the second named child; infer ternary conditions, subscript indices, constructors and computed property keys; plan only top-level assignments as globals; index global scope symbol IDs and names with `Set`/`Map`; deduplicate `globalScope.childIds`.
- **Completion and protocol correctness** (`src/features/completion.ts`, `src/features/importPathCompletion.ts`, `src/server.ts`, `src/lsp/documentAnalysis.ts`): replacement ranges now cover the full identifier/specifier token while filtering by the pre-cursor prefix; bare completion uses the ordinal comparator; same-version `didChange` notifications are ignored.
- **Performance** (`src/syntax/textCoordinates.ts`, `src/syntax/treeSitterSyntaxAdapter.ts`, `src/features/metadata.ts`, `scripts/benchmark.mjs`): cache `TextLineIndex` per document text (bounded to 8 entries) so all `offsetsToRange`/`positionToOffset` callers use binary search; gate `findLiteralSpans` on error children and skip sorting when no fragments are restored; WeakMap-cache `listGlobalRecords`; add four advisory benchmark workloads for bare completion, sample completion, Hydra facts and 200-statement scaling without repointing `benchmarks/baseline.json`.
- **Security and reproducibility** (`src/server.ts`, `src/lsp/boundedStdio.ts`, `src/lsp/workspaceFiles.ts`, `scripts/generate-sample-names.mjs`, `.github/workflows/ci.yml`): guard `refreshConfiguration` rejections; validate stdin `Content-Length` strictly (`/^[0-9]+$/`, 16 MB cap) via `createBoundedStdin`; cap workspace scans at 2,000 `readdir` calls and 32 root URIs; pin exact SHA-256 digests, key counts, 2 MB response cap and key character set in the sample-name generator with `--check` wired into CI.
- **Test confidence**: add regression tests for every confirmed fix; tighten `isMiniNotationSoundCandidate` to require literal-key context and snapshot membership; assert exact sample fact count/uniqueness/sortedness and upstream provenance strings; add bounded-stdin and configuration-error protocol tests.

Consequences:

- 362/362 tests pass, corpus validation passes with zero invariant failures and improved coverage (1,803 symbols, 2,165 references, 292 unresolved, 485 mini-notation arguments), and all 20 baseline benchmarks remain within thresholds with 6 advisory workloads.
- Measured after the fix: 400-statement analysis p50 94.230 → 3.655 ms; padding-isolated mini-notation analysis no longer degrades with preceding text; 16.7 KB bare completion p50 19.482 → 1.121 ms; `parse-analyze-real-corpus` p50 4.93 → 4.02 ms (benchmark:check) and p95 6.54 → 4.28 ms.
- Accepted residual risks (documented, not fixed in this decision): dev-only `ws`/`osc`/`@strudel/osc`/`minimatch` advisories pending upstream upgrades with explicit approval; theoretical TOCTOU symlink race requiring concurrent local workspace writes; unbounded open-document/result quotas under hostile clients; recursive AST `descendants` traversal on adversarial deep nesting; alias variables do not inherit mini-notation parameter positions from their initializer symbol.
- Published `1.7.0` remains immutable. Any release requires a separate version, tag and explicit publication authorization.

## ADR-191 — Remediate development-only npm advisories

Status: accepted on 2026-12-25 in the working tree. Implemented and validated but not accepted as a phase or released; it selects no LSP version, tag or publication and leaves published `1.7.0` immutable. The operator explicitly requested fixing the dev npm advisories and authorized `npm ci` to clear the stale nested install.

Problem: `npm audit --json` reported four development-only advisories (one high `ws` memory-exhaustion DoS, two moderate `osc`/`@strudel/osc`, one low `minimatch` cache poisoning). Runtime `npm audit --omit=dev` was already clean, and CI's full audit is advisory, but the build-time metadata environment should not carry known-vulnerable packages.

Evidence: `@strudel/osc@1.4.0` declares `ws: ^8.18.3` (resolved to `8.23.4`), while its transitive `osc@2.4.5` pins exact `ws: 8.18.0`, creating a nested vulnerable copy. `npm audit fix --force` proposed downgrading `@strudel/osc` to `1.2.10` (SemVer-major), which would break the pinned 1.3.0/1.4.0 metadata family. `@typescript-eslint/typescript-estree@8.74.0` allows `minimatch: ^11.0.1` (vulnerable `11.0.9`); `eslint@9.33.0` requires `minimatch@3.1.5`, so a blanket minimatch override would be unsafe. `ws@8.23.4` is MIT and `minimatch@11.0.23` is BlueOak-1.0.0.

Decision:

- Add exact scoped `overrides` in `package.json`: `"ws": "8.23.4"` (dedupes `osc`'s exact `8.18.0` pin onto the patched 8.x release) and `"@typescript-eslint/typescript-estree": { "minimatch": "11.0.23" }` (leaves `minimatch@3.1.5` for eslint untouched).
- Regenerate `package-lock.json` with `npm install`, then reinstall from it with `npm ci` to remove the stale nested `node_modules/osc/node_modules/ws@8.18.0`. Keep all direct dependency pins and `@strudel/osc@1.4.0` unchanged.
- Update the two historical tests that asserted `packageJson.overrides === undefined` and add an ADR-191 contract test for the exact overrides and lockfile resolutions.

Consequences:

- `npm audit --json` and `npm audit --omit=dev` both report **0 vulnerabilities** after a clean `npm ci`. No downgrade of the Strudel metadata family or runtime dependency changes occurred.
- `npm run check` (363 tests), `npm run validate:corpus`, `npm run benchmark:check`, `npm run generate:samples -- --check` and `npm run verify:package` passed. Published `1.7.0` remains immutable; any release requires separate authorization.

## ADR-192 — Accept Phases 37–41 and select the exact `1.8.0` release candidate

Status: accepted on 2026-12-25 in the working tree. This decision accepts the completed working-tree phases as an additive MINOR and selects the exact `1.8.0` / `v1.8.0` candidate with `pedrozappa` as the intended operator. It does **not** authorize a commit, tag, push, registry mutation, GitHub release or publication, and leaves published `1.7.0` immutable.

Problem: Phases 37–41 (formatter 0.2.0 upgrade, web-REPL fact sweep, precision overrides, offline sample-name layer and full-repo audit remediation), together with the development-only advisory remediation (ADR-191), are implemented and validated in the working tree but have no acceptance or candidate version.

Evidence:

- Phase 37 (ADR-186): `strudel-formatter@0.2.0` aligns with `tree-sitter-strudel@2.2.1` and `AGPL-3.0-or-later`; well-formed formatting output unchanged.
- Phase 38 (ADR-187, ADR-188): full `hydra-synth@1.4.0` fact surface including `gradient()` and `.thresh()`, curated web-REPL name and precision facts pinned to upstream commit `23e2663873b3`, and 22 curated signature overrides plus three deprecations.
- Phase 39 (ADR-189): 1,059 name-only offline sample spellings from pinned AGPL packages and commit-pinned web-REPL JSON maps, with exact SHA-256 digests and `--check` in CI.
- Phase 40 (ADR-190): semantic-analysis, completion-range, same-version `didChange`, configuration-refresh, bounded-stdin, workspace-budget, performance and test-confidence fixes; measured 400-statement analysis 94.2 → 3.66 ms and 16.7 KB bare completion 19.5 → 1.12 ms.
- ADR-191: exact scoped overrides (`ws@8.23.4`, `@typescript-eslint/typescript-estree` → `minimatch@11.0.23`) clear all four development-only npm advisories with zero runtime-dependency change.
- Candidate gate: `npm run check` (363/363), `npm run validate:corpus` (catalog `strudel-1.3.0:ab7c1e9e`, 1,803 symbols, 2,165 references, 292 unresolved, 485 mini-notation arguments, 0 invariant failures), `npm run benchmark:check` (20/20 baseline and 6 advisory workloads), `npm run generate:samples -- --check`, `npm audit --json` (0 vulnerabilities), `npm run verify:package`, `npm run verify:release` pre-publication dry-run parity, and `git diff --check`.

Decision:

- Accept Phases 37–41 as additive MINOR increments under ADR-063/ADR-065. The advertised capability matrix, trigger characters, configuration keys and defaults, seven diagnostic codes and severities, protocol version and supported platform floor remain unchanged.
- Select exact candidate `strudel-lsp-server@1.8.0` / tag `v1.8.0` with `pedrozappa` as the intended operator, and prepare `CHANGELOG.md`, `.github/RELEASE_NOTES_v1.8.0.md` and `validation/release-1.8.0.json` (`status: candidate-prepared`, `published: false`).
- Publication remains a separate explicit authorization (ADR-193 or later) naming the exact version, tag, commit, operator and controlled workflow. No tag, push or publish occurs under this decision.

Consequences:

- `1.8.0` is a candidate only; published `1.7.0` remains the latest immutable release until a separate publication authorization and controlled workflow complete.
- The release carries ADR-186 through ADR-192, the curated offline metadata layers, the audit fixes and the scoped dev-dependency overrides. No new runtime dependency is introduced beyond the ADR-186 formatter upgrade.

## ADR-193 — `1.8.0` release candidate authorization

Status: accepted on 2026-12-25. This decision authorizes an exact release candidate and its branch commit/push. It does **not** create or push a tag, publish to npm, create a GitHub release or mutate an npm dist-tag; those require a separate decision after the exact pushed commit is audited.

Problem: ADR-192 accepted Phases 37–41 and selected `1.8.0` / `v1.8.0` / `pedrozappa` as candidate, with all validation gates passing in the working tree. The user asked to carry out the release recommendation and add the optional hardening items to the future roadmap. Because `.github/workflows/release.yml` publishes on any pushed `v*` tag, tag creation and publication stay out of this phase.

Evidence: the exact candidate gate recorded in `docs/TESTING_STRATEGY.md` passed on Linux x64 with Node `26.15.1` and npm `11.21.3`: `NO_COLOR=1 make ci`, `RELEASE_VERSION=1.8.0 RELEASE_OPERATOR=pedrozappa npm run verify:release` (198-file pack/publish dry-run parity), `npm run generate:samples -- --check`, `npm audit --json` (0 vulnerabilities) and `npm run benchmark:e2e`. Published `1.7.0` remains immutable on `strudel-formatter@0.1.0`.

Decision:

- Select exact `strudel-lsp-server@1.8.0`, exact tag `v1.8.0` and operator `pedrozappa` for the release candidate prepared under ADR-192.
- Commit all release-preparation artifacts and push branches to `origin` after staging all changes, running `NO_COLOR=1 make check` against the staged tree and `git diff --cached --check`.
- Do not create a local tag, push a tag, create a GitHub release, change an npm dist-tag, publish or run the release driver with mutation flags in this phase.
- The publishing decision must name the exact pushed commit, run the exact-tag audit and `RELEASE_TAG=v1.8.0 RELEASE_OPERATOR=pedrozappa npm run verify:release`, and authorize the controlled OIDC workflow publication separately.

Rationale: the project requires an exact version, tag, operator and commit before release work, and keeps Git and publication mutations separately authorized. Deferring tag creation avoids an unintended workflow-triggered publish before the exact candidate commit is audited.

Consequences:

- `1.8.0` becomes a committed, pushed release candidate; `v1.8.0` is not created or pushed and `1.7.0` remains the latest published release.
- Optional hardening items from the audit are recorded as uncommitted proposals in `docs/ROADMAP.md` and do not delay this additive MINOR.

## ADR-194 — `v1.8.0` publication evidence and ADR-125 tag-policy preflight

Status: accepted on 2026-12-25. This decision records the completed controlled publication of exact `strudel-lsp-server@1.8.0` from tag `v1.8.0` with `pedrozappa` as operator. No local publish, republish, deprecation, unpublish, retag or manual dist-tag change occurred.

Evidence:

- Candidate and authorization: ADR-192 accepted Phases 37–41 and selected `1.8.0` / `v1.8.0` / `pedrozappa`; ADR-193 authorized the exact candidate commit and branch push. Candidate commit `d48196197769f265a9e62fd25dc070c765de51e3` was committed after `NO_COLOR=1 make check` (363/363) and `git diff --cached --check`, and pushed to `origin/main`. `RELEASE_TAG=v1.8.0 RELEASE_OPERATOR=pedrozappa npm run verify:release` passed exact-tag pack/publish dry-run parity with 198 files and shasum `f967fd4c5ceb13fc200494726f90cab1ac82222b`.
- Tag-policy preflight: the first tag push triggered workflow run `51780736997`; all validation jobs passed, but the `Publish with OIDC provenance` job was rejected by the `npm-release` environment protection rules because ADR-125's exact `v1.8.0` tag policy was missing (only exact policies through `v1.7.0` plus `main` and `v*` branch patterns existed). With explicit operator approval, exact tag-type policy `72589183` was created via `gh api`, and the failed jobs in run `51780736997` were rerun.
- Workflow: rerun `51780736997` passed `Validate release candidate` (job `160080864780`) and `Publish with OIDC provenance` (job `160080863549`) using OIDC trusted publishing in the `npm-release` environment with no npm token.
- Registry identity: `dist-tags.latest` is `1.8.0`, `gitHead` `d48196197769f265a9e62fd25dc070c765de51e3`, licence `AGPL-3.0-or-later`, 198 files, shasum `f967fd4c5ceb13fc200494726f90cab1ac82222b`, integrity `sha512-hopMUTjgLQOTTXsv0/wKuKadFXJRjbXYIDRiMmTicZ5dQXMqRyjppGhRL6ZA7E35Pb5DO4RGsgcn+e/Grx90hQ==`; `RELEASE_TAG=v1.8.0 RELEASE_OPERATOR=pedrozappa npm run verify:release` confirmed local pack parity with the immutable registry artifact.
- Provenance and smoke: a clean public-registry install of `strudel-lsp-server@1.8.0` reported 11 verified registry signatures and 4 verified attestations; the SLSA v1 provenance subject digest is `868a4c5138e02d03934d7b2fd3fc0ab8a69d1572518db5d82034623264e2719e5d41732a4728e9a468512fa640ec4df93dbe433b8446b20727f9efc6af1f7485` with ref `refs/tags/v1.8.0`, repository `https://github.com/PedroZappa/strudel-lsp-server` and path `.github/workflows/release.yml`. The installed executable completed an LSP `initialize` handshake advertising the frozen capability matrix. A repo-local `npm audit signatures` failed with `ETARGET once@1.5.0` from a dev-only transitive tree; the isolated published-package install verified all signatures and attestations cleanly, and `npm audit --json` in the repo reports 0 vulnerabilities.
- GitHub release: the workflow does not create a GitHub release automatically. After publication, `gh release create v1.8.0 --notes-file .github/RELEASE_NOTES_v1.8.0.md` created release `v1.8.0` from the exact tag with reconciled notes at `https://github.com/PedroZappa/strudel-lsp-server/releases/tag/v1.8.0`.

Consequences:

- `1.8.0` is the latest published release; `1.7.0` and earlier artifacts remain immutable.
- Exact ADR-125 tag-policy preflight remains mandatory before any future tag push; ADR-193's omission of this preflight caused the first rejected attempt.
- Current-state documentation and contract tests are reconciled in a working-tree change after the immutable `v1.8.0` tag; the published tarball is unchanged.

## ADR-195 — A-3 formatter and parser dependency-chain verification

Status: accepted on 2026-12-28. This decision records the local read-only verification requested by roadmap item A-3. No registry lookup, dependency change, capability change, version bump, tag or publication is authorized or performed by this decision.

Problem: the `v1.8.0` publication record (ADR-194) carries `strudel-formatter@0.2.0` and `tree-sitter-strudel@2.2.1`, but roadmap item A-3 asks for an explicit check that `package.json` and `package-lock.json` resolve exactly one copy of each dependency and that the publication record covers both, with the evidence recorded in an ADR.

Evidence:

- `package.json` `dependencies` pin `strudel-formatter: 0.2.0` and `tree-sitter-strudel: 2.2.1` exactly.
- `package-lock.json` contains exactly one entry per package: `node_modules/strudel-formatter` at `0.2.0` (integrity `sha512-CrTaoBf1zgZp2npVRxslsY8T0OEBRdfWq988qfqMKsaHL4K2j2VdczhgDaSHUqHfOd3DS5QlHFOcuCJLYobIbg==`, `AGPL-3.0-or-later`, declaring `tree-sitter: 0.25.1` and `tree-sitter-strudel: 2.2.1`) and `node_modules/tree-sitter-strudel` at `2.2.1` (integrity `sha512-t1GhgoyQPShLK0emqig5SdhCXmnWBccZ1Zwuhh5Ol8k+B2i80oBmlzwcSfLVVEQAAf+uss2soo6y+0qbCvwTWA==`, `AGPL-3.0-or-later`). There are no nested or duplicate resolutions of either package.
- The installed `node_modules` tree matches both lockfile versions and licences, and `test/compatibilityPolicy.test.ts` asserts the exact `package.json` dependency pins.
- ADR-181 records the `2.2.1` integrity and licence evidence; ADR-186 records the `0.2.0` integrity, SLSA v1 attestation and AGPL-3.0-or-later licence evidence; ADR-192 selects the `1.8.0` candidate carrying Phases 37–41; ADR-193 authorizes the exact candidate commit `d48196197769f265a9e62fd25dc070c765de51e3`; ADR-194 records the controlled publication of that candidate with registry integrity and pack parity. The published `1.8.0` artifact therefore carries both exact pins.

Decision: A-3 is complete on local read-only evidence. No registry lookup was performed and no dependency, contract or release state is changed.

Consequences:

- A single parser version (`2.2.1`) and a single formatter version (`0.2.0`) resolve across the server and formatter dependency chain under `AGPL-3.0-or-later`.
- Any future registry-based verification of these digests requires separate operator approval before a network lookup.

## ADR-196 — A-1 narrow formatting edits via minimal server-side diff

Status: accepted on 2026-12-28. This decision authorizes and records the roadmap item A-1 implementation at the server boundary. It does not change the advertised capability matrix, configuration keys, diagnostic codes, dependency pins, package version, tag or publication state.

Problem: `src/features/formatting.ts` converted every changed `FormatResult` into a full-document `TextEdit` with `fullDocumentEdit`. Even though `formatRange` preserves text outside its safe region, replacing the whole document can disturb cursor position and undo granularity during live editing. Roadmap A-1 proposed building the narrow edit from `strudel-formatter`'s `smallestSafeEnclosingRegion`, pending formatter task F-2.

Evidence:

- In installed `strudel-formatter@0.2.0`, `smallestSafeEnclosingRegion` exists only in the internal `.build/src/range/boundaries` module; it is not exported through `package.json` `exports`, and `formatRange` returns only `FormatResult` with no region offsets. Formatter task F-2 is also still open.
- Any whole-document `TextEdit` can be reduced without loss to the minimal replacement span between the original source and `result.formatted`, computed on UTF-16 code units with surrogate-pair boundary adjustment. Applying that edit to the original source yields `result.formatted` byte-for-byte; the edit is narrower than or equal to the formatter's safe region.
- Regression coverage added before the implementation change failed against the old full-document edit and passes after it: literal before/after diff (`const x=1\n` → `const x = 1\n` replaces `[7,8)` with `' = '`), CRLF plus emoji UTF-16 offsets, range formatting leaving outside lines untouched, Unicode/CRLF stdio protocol equivalence, and updates to the existing formatting protocol assertions (feature, stdio and LSP suites, 22/22 focused tests).

Decision: narrow formatting edits with a minimal UTF-16 diff in `src/features/formatting.ts` instead of waiting for upstream `strudel-formatter` F-2 or reaching into internal formatter paths. This is a documented deviation from A-1's stated dependency; no formatter upgrade or cross-repo change is required. Capability advertisement, configuration keys, formatting rules and diagnostic behaviour remain unchanged.

Consequences:

- `textDocument/formatting` and `textDocument/rangeFormatting` return a single `TextEdit` whose range covers only the minimal changed span; `changed: false`, empty, malformed and unsafe-range requests still return no edits.
- `docs/FORMATTING.md`, `docs/LSP_FEATURES.md` and `docs/KNOWN_ISSUES.md` reflect the narrowed edit.
- Should `strudel-formatter` later expose the safe-region contract under F-2, consuming it would be a separate decision; the current minimal diff already avoids rewriting untouched source.

## ADR-197 — A-2 remediation of the three ADR-190 residual risks

Status: accepted on 2026-12-28. This decision resolves roadmap item A-2 by fixing all three residual risks recorded in ADR-190 rather than accepting them for single-user Neovim and MCP deployments. It adds no advertised capability, configuration key, diagnostic code, dependency, version bump, tag or publication.

Problem: ADR-190 recorded three open hardening risks: unbounded open-document, pending-task and semantic-token result-ID state under hostile clients; recursive `descendants` traversal on adversarial deep nesting; and a theoretical TOCTOU symlink race between workspace enumeration and file reads. Roadmap A-2 requires a recorded fix-or-accept decision for each with regression tests that fail before the fix.

Decision (fix all three):

1. **Global resource quotas.** `DocumentAnalysisService` retains at most `MAX_OPEN_DOCUMENTS = 256` analyzed documents in a least-recently-used map (refreshed on `get`, `open` and `change`), evicting the oldest entry on overflow. `PendingDocumentUpdates` replaces the raw `pendingAnalyses`/`latestVersions` maps in `src/server.ts`, retaining at most `MAX_PENDING_DOCUMENT_UPDATES = 256` URIs with scheduled tasks and cancelling the oldest URI before accepting a new one; cancelled `setImmediate` callbacks exit via the version check. `SemanticTokenResultCache` adds `MAX_SEMANTIC_TOKEN_DOCUMENTS = 128` on top of its existing per-document limit of 16, bounding stored snapshots to 2,048 across at most 128 URIs. All three limits are injectable for deterministic tests and validated as positive integers.
2. **Iterative bounded syntax traversal.** `src/syntax/traversal.ts` provides iterative pre-order `descendants` and `findNodes` with `MAX_TRAVERSAL_NODES = 50_000`; the three consumers (`src/features/importPathCompletion.ts`, `src/lsp/workspaceNavigation.ts`, `src/features/refactorings.ts`) no longer recurse over syntax-tree children. `collectImportDeclarations` in `workspaceNavigation.ts` collects import specifiers and their enclosing import declarations in a single bounded pass, and `refactorings.ts` converts `nodesContainingOffset`, `containsKind` and `exactNode` to bounded iterative stacks.
3. **Symlink TOCTOU hardening.** `WorkspaceScanFileSystem` gains optional `lstat`, `realpath` and `readFileNoFollow` hooks; the Node implementation resolves and contains both root and file paths with `realpath`, checks `lstat` for non-symlink regular files after enumeration, and on POSIX opens the target with `O_RDONLY | O_NOFOLLOW` and reads through the descriptor (on Windows, where `O_NOFOLLOW` is unavailable, `lstat` plus `readFile` remains the guard). Existing injected file systems keep the fallback path.

Rationale: the chosen bounds are consistent with the existing workspace scan limits (500 files, 2,000 directories, 32 roots, 16 token results per document) and leave ample headroom for normal editor and MCP workloads while capping hostile-client growth. LRU eviction avoids starving new documents, and explicit node/read budgets turn stack overflow or symlink escape into logged, bounded failures rather than crashes. POSIX `O_NOFOLLOW` plus descriptor reads eliminates the path re-resolution window; the Windows fallback is documented as platform-limited rather than claiming equivalent kernel enforcement.

Evidence and verification:

- Regression tests added before the corresponding changes: `test/lsp/documentAnalysisQuotas.test.ts`, `test/lsp/pendingUpdates.test.ts`, `test/lsp/semanticTokenResults.test.ts` (global document bound), `test/parser/traversal.test.ts` (12,000-deep chain and node-budget assertions), and `test/lsp/workspaceFilesSymlinkRace.test.ts` (injected symlink swap, realpath escape and no-follow read).
- `NO_COLOR=1 make check` passed with 374/374 tests, `npm run benchmark:check` passed 20/20 baseline workloads with 6 advisory workloads reported without thresholds.
- Capability advertisement, configuration schema, diagnostic codes, parser pin, metadata snapshot and published `1.8.0` artifact remain unchanged.

Consequences:

- Bounded memory and bounded traversal are enforced at the server boundary without changing the LSP contract.
- `docs/ROADMAP.md` marks A-2 and its three future MINOR hardening bullets as complete under this decision; `docs/TESTING_STRATEGY.md` records the validation evidence.
- No release, tag or publication is authorized by this decision.

## ADR-198 — A-4 downstream consumer capability contract check

Status: accepted on 2026-12-28. This decision records the read-only downstream contract check requested by roadmap item A-4. No downstream repository was modified and no capability, version, tag or release state changed.

Problem: `strdl-nvim` pins `strudel-lsp-server@1.8.0` and `strudel-mcp` consumes diagnostics, hover, signature help, completion, symbols and code actions from this server. Roadmap A-4 requires evidence that consumer docs name only capabilities implemented at `1.8.0` in `docs/LSP_FEATURES.md`.

Evidence (read-only check on 2026-12-28):

- `strdl-nvim`: `README.md:25,88,128,181`, `AGENTS.md:20,93`, `SPEC.md:62-64,781-804`, `docs/USER_MANUAL.md:43,76,140,319-328,340-357`, `docs/ROADMAP.md:51-55,71-72` and `tests/harness/fake_lsp.lua:1,14-48` pin `1.8.0` and enumerate incremental sync, completion with `.` trigger and resolve, hover, signature help with `(` and `,` triggers, definition, references, document highlight, call hierarchy, document/workspace symbols with resolve, rename with prepare, formatting and range formatting, folding, selection ranges, opt-in inlay hints, semantic tokens, and code actions (`quickfix`, `refactor.inline`, `refactor.extract`). Every named capability appears in `docs/LSP_FEATURES.md:28-50,249-262` as implemented at `1.8.0`. No unimplemented capability is claimed.
- `strudel-mcp`: `docs/integrations/strudel-lsp.md:14-26,40-60,96-131,148,171-194`, `docs/architecture/overview.md:40,108,135`, `docs/integrations/formatter.md:80-82` and `docs/integrations/mini-notation.md:12,44,82` pin `1.8.0` / `strudel-formatter@0.2.0` and name only implemented diagnostics, hover, completion, signature help, navigation, symbols, formatting, semantic tokens, folding, inlay hints and code actions. `strudel_parse_mini` and `strudel_pattern_structure` are explicitly documented as blocked by the current LSP surface rather than claimed as server capabilities.

Non-blocking accuracy notes outside this repository (for downstream owners):

- `strdl-nvim` describes pull diagnostics and semantic-token range/delta as post-v1 or unused (`SPEC.md:323-327,792-794`, `docs/USER_MANUAL.md:346-348`, `docs/ROADMAP.md:71-72`, `tests/harness/fake_lsp.lua:17-48`), although those behaviours were published additively in `1.1.0` (ADR-138) and are advertised only when the client requests them. This is conservative under-advertisement, not capability inflation.
- `strudel-mcp` `docs/integrations/strudel-lsp.md:40,135-137` still cites the older `strudel-1.2.6:49c5ecf8` snapshot with 1,242 records, while the `1.8.0` tree records `strudel-1.3.0` with 1,301 symbols; `docs/integrations/mini-notation.md:12` cites 19 token kinds where 20 are defined. These are metadata-count discrepancies, not capability claims.

Decision: A-4 passes its exit criterion. No changes to downstream repositories are authorized by this decision; the noted discrepancies are handed to their respective owners. Existing "working-tree" wording in this repository's `docs/LSP_FEATURES.md` is preserved because `test/releaseWorkflow.test.ts` pins it as point-in-time contract evidence.

Consequences:

- Consumer documentation at `1.8.0` does not advertise any capability unimplemented by this server.
- Historical ADRs and published `1.8.0` artifacts remain immutable.

## ADR-199 — A-5 non-Linux full test gate in CI

Status: accepted on 2026-12-28 as an operator-requested CI change. The workflow edit is applied in the working tree; a passing GitHub Actions run on the non-Linux runner has **not** been recorded yet, so A-5 remains open until that evidence exists.

Problem: roadmap A-5 requires running the full test gate on at least one non-Linux OS in CI. `ci.yml` `verify` ran only on `ubuntu-latest` across Node 24 and 26, while `compatibility.yml` and `platform-advisory.yml` ran only build plus `verify:package` on non-Linux runners.

Decision: extend `ci.yml`'s `verify` job matrix to `os: ['ubuntu-latest', 'macos-15']` × `node-version: ['24', '26']`, with `runs-on: ${{ matrix.os }}`, job name including the OS, and `timeout-minutes: 20`. The full gate (typecheck, lint, format, API docs, all test suites, corpus validation, sample snapshot check, build, contents/package/consumer verification) now runs on macOS arm64 as well as Linux x64. Performance and audit jobs remain on `ubuntu-latest`; the supported platform matrix in ADR-065 is unchanged.

Evidence and constraints:

- `macos-15` is already used in `compatibility.yml` and is a supported arm64 runner; the existing `test/compatibilityPolicy.test.ts` assertions on `compatibility.yml` and `platform-advisory.yml` matrices are unaffected.
- A passing CI run requires an explicit operator-approved commit and branch push to `origin` so GitHub Actions executes the updated workflow. No commit, tag, push, workflow run or publication was performed by this decision.

Consequences:

- Linux x64 and macOS arm64 now share the required full correctness gate on Node 24 and 26.
- A-5 is complete only after an operator-authorized push produces a recorded passing `verify` run on `macos-15`; until then it is a prepared CI change with unverified remote execution.

### Recorded CI run (2026-12-28)

Commit `7412c8e` was pushed to `origin/main` with operator approval. CI run `52289821107` (`https://github.com/PedroZappa/strudel-lsp-server/actions/runs/52289821107`) recorded:

- **Passed full correctness gate on macOS arm64:** `Verify (macos-15, Node 24)` (job `161710329762`) completed in 2m0s, including typecheck, lint, format, API docs, all test suites, corpus validation, sample snapshot check, build, contents/package/consumer verification.
- **Passed full correctness gate on Linux x64:** `Verify (ubuntu-latest, Node 24)` and `Verify (ubuntu-latest, Node 26)` plus `Dependency audit` all passed.
- **Runner-capacity failure (not a code failure):** `Verify (macos-15, Node 26)` (job `161710329321`) failed after 15m2s with "The job was not acquired by Runner of type hosted even after multiple attempts" plus macOS arm64 capacity warnings. The macOS arm64 non-Linux gate evidence is therefore on Node 24 only; Node 26 on macOS remains unverified remotely due to GitHub runner availability.
- **Advisory step:** `Advisory benchmark check` (job `161710329765`) reported a step exit code 1 under `continue-on-error: true` on GitHub-hosted hardware; local `npm run benchmark:check` passed 20/20 baseline workloads. Per ADR-074/065 this is advisory and non-blocking.

A-5's exit criterion is met by the passing `macos-15` Node 24 full gate; the Node 26 macOS job needs a rerun when runner capacity is available. No tag, GitHub release or npm publication was triggered by the branch push.

## ADR-200 — Issue #3 documentation PATCH for parser gaps and editor-owned markers

Status: accepted on 2026-12-28. This decision records the first item of the issue #3 remediation as a documentation-only PATCH. No capability, configuration key, diagnostic code, severity, dependency pin, parser pin, package version, tag or publication is changed.

Problem: issue #3 reported that `README.md:69` said "`%` modulo and `??` nullish coalescing remain accepted upstream parser gaps", which a reader could interpret as "accepted by the parser" rather than "formally accepted known gaps". It also reported valid ES2022 forms rejected by the pinned grammar (`&&`, `||`, `?.`, non-ASCII identifiers) and an informational `unknown-pattern-method` for `strdl.nvim`'s plugin-only `_animate` marker.

Evidence: `node_modules/tree-sitter-strudel/grammar.js:212-250` restricts host binary operators to comparison, `+ -`, `* /` and ternary `?:` plus unary `! -`; `:384` restricts identifiers to `/[A-Za-z_$][\w$]*/`. Acorn in `@strudel/transpiler` accepts all reported forms. A raw stdio LSP reproduction on HEAD confirmed `syntax-error` warnings for `%`, `??`, `&&`, `||`, `?.` and `café`, and an `unknown-global` for `S` plus `unknown-pattern-method` for `_animate`; `setcps` no longer produces a diagnostic (fixed in `1.8.0` under ADR-188). `strdl.nvim` documents `_animate` as plugin-specific (ADR-0038) and already remaps both unknown-name codes to `hint` (`lua/strdl/config.lua:82-86`).

Decision: clarify `README.md` so the accepted upstream gaps are described explicitly as known gaps rejected by the pinned grammar, enumerate `%`, `??`, `&&`, `||`, `?.` and non-ASCII identifiers in `docs/KNOWN_ISSUES.md` with grammar evidence, document editor-owned method markers and their existing severity remap, and refresh the `KNOWN_ISSUES.md` status line from `1.2.0` to `1.8.0`. Server-side suppression of these `syntax-error` findings is deferred pending an ADR-063/119 correctness decision and before/after no-cascade fixtures.

Consequences: the documentation now states the exact host-grammar boundary; no runtime behaviour or frozen contract changed.

## ADR-201 — Issue #3 Kabelsalat `S` fact layer

Status: accepted on 2026-12-28 as the second item of the issue #3 remediation. This is an additive MINOR metadata change under ADR-063/065: it removes a false informational diagnostic and enriches completion, hover and signature help without changing any advertised capability, trigger character, configuration key, diagnostic code, severity, runtime dependency or published version.

Problem: `S("0 1 2")` inside `K(...)` produced `unknown-global: Unknown Strudel function 'S'` on published `1.7.0` and `1.8.0`, even though the pinned `@strudel/core@1.3.0` `Pattern.K` JSDoc (`pattern.mjs:3788`, committed in `src/languageDatabase/generated.ts`) explicitly documents `S(..)` with examples `S("0 1 2")` and `S(rand.range(0, 0.05))`.

Evidence:

- Official pinned Strudel source documents `S` as the Kabelsalat helper for wrapping Strudel expressions; no runtime import or new package is needed to record this fact.
- Raw stdio LSP reproduction before the change emitted `unknown-global` on the issue's `K(...)` snippet; after the change it emits no diagnostics while a genuinely unknown global still emits `unknown-global`, and member `.s(...)` is unaffected.
- `test/metadata/kabelsalatFacts.test.ts` (3 tests) and `test/metadata/hydraFacts.test.ts` verify provenance, provider behaviour, no Hydra/Kabelsalat contamination of the generated snapshot, and collision safety.
- `NO_COLOR=1 make check` (377/377), `npm run validate:corpus` and `npm run benchmark:check` (20/20 baseline workloads within thresholds) pass after deliberate corpus regeneration.

Decision: add `src/languageDatabase/kabelsalat.ts` with `STRUDEL_KABELSALAT_PROVENANCE` and a single `S` global fact citing `@strudel/core@1.3.0 pattern.mjs:3788`, and include it in `createDefaultLanguageDatabase`. Keep the fact surface limited to what the pinned JSDoc documents; do not add speculative Kabelsalat DSP or runtime-availability claims. Defer editor-owned markers such as `_animate` (already downgraded to `hint` by `strdl.nvim`) and host-grammar `syntax-error` suppression to their own decisions.

Consequences:

- `validation/real-corpus.json` is deliberately refreshed to catalog `strudel-1.3.0:983a9e82`, 1,805 symbols, 2,165 references, 289 unresolved references (down from 292), unchanged parser facts and zero invariant failures. Current-state corpus assertions in `test/compatibilityPolicy.test.ts` and `test/releaseWorkflow.test.ts` are updated accordingly; historical ADRs and published `1.8.0` remain immutable.
- `docs/KABELSALAT_FACTS.md` documents the layer and its provenance; `docs/LSP_FEATURES.md` links to it.
- No version bump, tag or publication is authorized by this decision.

## ADR-202 — Issue #3 disposition of upstream parser gaps and editor-owned markers

Status: accepted on 2026-12-28 as the third and final item of the issue #3 triage. This decision records why the remaining reports in issue #3 are accepted as upstream-grammar or editor-owned boundaries rather than suppressed in the server core. No capability, configuration key, diagnostic code, severity, dependency or parser pin changes.

Problem: issue #3 asks to suppress `syntax-error` for known upstream parser gaps (`%`, `??`, `&&`, `||`, `?.`, non-ASCII identifiers, mini-notation shorthands) and to add an allowlist mechanism for editor-owned method markers such as `strdl.nvim`'s `_animate`.

Evidence:

- `node_modules/tree-sitter-strudel/grammar.js:212-250` defines the host operator set (comparison, `+ -`, `* /`, ternary `?:`, unary `! -`) and `:384` restricts identifiers to ASCII `/[A-Za-z_$][\w$]*/`. These constructs are valid ES2022 accepted by Acorn in `@strudel/transpiler`, but the pinned grammar produces error nodes for them. Semantic analysis continues for the rest of the document with in-bounds ranges.
- ADR-065/122/141 formally accept `%` and `??` as upstream parser gaps and prohibit vendoring, patching or replacing the external grammar with a local workaround. ADR-063 treats a change to when a frozen diagnostic code is reported as breaking unless authorized as a correctness fix, and ADR-091/119 require pinned evidence, stable ranges and before/after no-cascade fixtures before suppressing parser-driven diagnostics. No such fixture set or narrow, non-cascading predicate exists for arbitrary valid ES2022 constructs rejected by this grammar.
- `_animate` is documented in `strdl.nvim` ADR-0038 as a plugin-specific inline widget marker stripped before evaluation. It is absent from all 17 pinned Strudel packages, so recognising it in this server's Strudel catalog would require non-authoritative editor-specific facts or a new configuration key, both outside the server-core editor-agnostic boundary (`AGENTS.md` section 3, ADR-063 frozen configuration surface). `strdl.nvim` already remaps `unknown-global` and `unknown-pattern-method` to `hint` by default (`lua/strdl/config.lua:82-86`), and any client can do the same via `strudelLsp.diagnostics.severity`.

Decision: accept the remaining `syntax-error` findings as known upstream parser gaps and keep `_animate` as an editor-owned extension handled by client-side diagnostic severity remapping. ADR-200 documents the exact gap list and the README/KNOWN_ISSUES wording; ADR-201 removes the genuine `S` false positive; `setcps` is already fixed in published `1.8.0` under ADR-188. Revisit host-grammar suppression only after a released `tree-sitter-strudel` version supports those constructs, or after a separate ADR satisfies the ADR-063/091/119 gates with before/after no-cascade fixtures. Revisit an editor-owned allowlist only under a separate additive MINOR ADR that preserves the editor-agnostic server core.

Consequences:

- Issue #3's actionable false positives (`setcps`, `S`) are resolved on HEAD; documentation ambiguity and undocumented grammar gaps are corrected; remaining items are explicit, justified boundaries rather than unresolved bugs in this server.
- Published `1.8.0` remains immutable; no tag or publication is authorized by this decision.

## ADR-203 — F-5/F-6 formatting boundary: server-side narrow diff and deferred option exposure

Status: accepted on 2026-12-28 by operator decision following `strudel-formatter` F-5/F-6 and ADR-016. No capability, configuration key, diagnostic code, dependency pin, package version, tag or publication changes.

Problem: `strudel-formatter` roadmap F-5 asks both projects to confirm whether the formatter should expose `smallestSafeEnclosingRegion` offsets or narrow-edit results directly, or keep the server-side minimal diff (ADR-196). F-6 asks the server to accept or defer exposing a subset of existing formatter options (`printWidth`, `chainStyle`) through LSP configuration, as evaluated in `strudel-formatter` ADR-016.

Evidence:

- ADR-196: the minimal UTF-16 prefix/suffix diff with surrogate-pair adjustment already produces a single narrow `TextEdit` equal to the formatter result, with CRLF and emoji fixtures and passing feature, stdio and LSP protocol tests. Region offsets remain internal in `strudel-formatter@0.2.0`; `FormatResult` exposes no range field.
- ADR-034/052/063: the v1 capability and configuration contracts are frozen. Formatting maps only standard LSP `tabSize`/`insertSpaces` to `tabWidth`/`useTabs`, and no custom formatting setting exists.
- `strudel-formatter` ADR-016 evaluated exposure and found `printWidth` and `chainStyle` to be safe existing candidates, but no demonstrated editor requirement currently justifies widening the frozen settings surface.

Decision:

1. F-5: keep ADR-196's server-side minimal diff as the agreed narrow-edit boundary. Do not request or depend on upstream region-offset exports; `strudel-formatter` keeps `smallestSafeEnclosingRegion` internal and makes no new export.
2. F-6: defer exposure of additional formatter options through LSP configuration. If a concrete editor requirement arises later, introduce a narrow subset (`printWidth` and `chainStyle` first) through a separate additive-MINOR ADR under ADR-063, with configuration contract tests and documentation, without adding formatter options.

Consequences:

- `src/features/formatting.ts`, capability advertisement, configuration keys, and formatting behaviour are unchanged by this decision; ADR-196 remains authoritative for narrow edits.
- `strudel-formatter` ADR-017 and roadmap F-5/F-6 record the matching decisions; published `1.8.0` remains immutable.

## ADR-204 — Upgrade parser to 3.0.2 and formatter to 0.3.1

Status: accepted on 2026-12-28 for the working-tree `1.9.4` candidate. This decision upgrades two exact runtime pins, regenerates real-corpus evidence and updates current-state documentation and tests. It does not authorize a Git tag, GitHub release, `npm publish`, deprecation, dist-tag change or any other registry mutation; `1.8.0` remains the latest published release.

Problem: published `1.8.0` pinned `tree-sitter-strudel@2.2.1` and `strudel-formatter@0.2.0`. The host grammar rejected valid ES2022 `%` modulo, `??` nullish coalescing, `&&`, `||`, `?.` optional chaining and non-ASCII JavaScript identifiers, leaving two accepted corpus gaps (`filterHaps` with `%` and `register` with `??`) under ADR-065/122/200/202. Those gaps forced warning `syntax-error` diagnostics on valid Strudel compositions while semantic analysis continued for the rest of the document.

Evidence:

- `tree-sitter-strudel@3.0.2` is published with integrity `sha512-L+fNFMHy+1GiYFQhXPCYQnNpdwcZUFkpIr9QpPC0YqQkEedCMzasC8dGTvyKEAwIz8CjnCufeg6ET/W7ew5DBA==` and `AGPL-3.0-or-later`; `strudel-formatter@0.3.1` is published with integrity `sha512-kfGYj32Or4n86RPmC9+ImXKA7kDn+/vMtehrOjtmF51flGzB7VwG6BMMv047we0kV4xADJIiHrigT4fipMoRqQ==` and `AGPL-3.0-or-later`. `npm install --save-exact` and `npm ls` confirm a single `tree-sitter-strudel@3.0.2` resolution with no nested duplicate and `tree-sitter@0.25.1` unchanged.
- `node_modules/tree-sitter-strudel/grammar.js` now requires `assignment_expression.operator` (`=`, `+=`, `-=`, `*=`, `/=`, `%=`, `&&=`, `||=`, `??=`), widens `binary_expression.operator` with `%`, `&&`, `||` and `??`, supports `?.`, and uses Unicode-aware `identifier` patterns (`/[\p{ID_Start}_$][\p{ID_Continue}$\u200c\u200d]*/u`). No named node types were added, so the ADR-141 `SyntaxKind` projection remains valid.
- `test/parser/syntaxAdapter.test.ts` replaces the former upstream-gap assertions with clean-parse coverage for `%`, `??`, `&&`, `||`, `?.`, compound assignments, Unicode identifiers and the anonymous `assignment_expression.operator` child; `npm run test:parser` passes 18/18.
- Deliberate regeneration with `npm run validate:corpus:write` under `EXPECTED_PARSER_VERSION = '3.0.2'` records catalog `strudel-1.3.0:983a9e82`, 484 examples, 484 clean parses and zero parser gaps, zero error and missing nodes, 1,805 symbols, 2,170 references (+5 from the formerly rejected host expressions), 291 unresolved references (+2), 485 mini-notation arguments, 2,415 recovery AST nodes, 484 incremental clean parses and zero range/incremental invariant failures. `npm run validate:corpus` reproduces the report byte-for-byte.

Decision:

1. Upgrade `package.json` and `package-lock.json` to `strudel-lsp-server@1.9.4`, `tree-sitter-strudel@3.0.2` and `strudel-formatter@0.3.1`, pinning all three exactly and keeping a single deduped parser.
2. Set `EXPECTED_PARSER_VERSION = '3.0.2'` in `scripts/validate-corpus.mjs` and regenerate `validation/real-corpus.json` deliberately.
3. Update current-state pins, gap wording, test assertions, `docs/RELEASES.md` and `CHANGELOG.md` for the working-tree `1.9.4` candidate while preserving historical ADR-065/122/141/181/186/200/202 text, published `1.8.0` evidence, release notes and immutable dated verification sections.
4. Keep the grammar as an external dependency with no vendoring or patching, keep the ADR-141 stable syntax projection, the ADR-196 narrow-diff formatting boundary, the frozen capability matrix, configuration surface and seven diagnostic codes unchanged.

Consequences:

- The two former corpus gaps (`filterHaps` and `register`) now parse cleanly, and the accepted upstream operator/identifier gaps from ADR-065/122/200/202 are closed in the working tree while remaining historical for published `1.8.0`.
- Current-state contract tests pin `1.9.4`, `3.0.2`, `0.3.1` and the new corpus totals; unpublished candidate status is asserted explicitly so no fabricated release notes or publication report are introduced.
- `tree-sitter-strudel@3.0.2` ships native prebuilds (`prebuilds/linux-x64/` and `prebuilds/linux-arm64/`), so `npm run verify:package` and `npm run verify:consumer` pass in `--ignore-scripts` mode without weakening the verifier. Other platforms compile via `node-gyp-build` when install scripts are enabled.
- No version tag, publication or registry mutation was performed; a future release still requires its own explicit authorization under ADR-063 and ADR-125.

## ADR-205 — `1.9.4` publication evidence and current-state correction

Status: accepted on 2026-12-29 as a current-state record. It does not authorize
any new tag, GitHub release, `npm publish`, deprecation or dist-tag change.

Problem: ADR-204 and the current-state sections of `CHANGELOG.md`,
`docs/RELEASES.md`, `docs/ROADMAP.md` and `docs/KNOWN_ISSUES.md` described
`1.9.4` as an unpublished working-tree candidate on `1.8.0`, while the npm
registry serves `strudel-lsp-server@1.9.4` and `strudel-mcp@0.2.1` pins and
installs it as an exact runtime dependency.

Evidence:

- Registry verification on 2026-12-29: `npm view
strudel-lsp-server@1.9.4 version dist.integrity dist.tarball` returns version
  `1.9.4`, integrity
  `sha512-j8tIYLOohpsUesGM1rBeDXDZ/kO99zW+OW5DqKkplFzaqA0aSZBQaRhdm/WDkMbW++ak7uUczKmStsydoclU5A==`
  and tarball
  `https://registry.npmjs.org/strudel-lsp-server/-/strudel-lsp-server-1.9.4.tgz`.
  The same integrity appears in `../strudel-mcp/package-lock.json`.
- Local annotated tag `v1.9.4` points at commit
  `6431c4d97731ed4cf5ab541a61fe2b066baf231b` (2026-12-28), which is also
  `HEAD` of `main`.
- Registry verification of `tree-sitter-strudel@3.0.2` confirms integrity
  `sha512-L+fNFMHy+1GiYFQhXPCYQnNpdwcZUFkpIr9QpPC0YqQkEedCMzasC8dGTvyKEAwIz8CjnCufeg6ET/W7ew5DBA==`
  and a tarball containing `prebuilds/linux-x64/tree-sitter-strudel.node` and
  `prebuilds/linux-arm64/tree-sitter-strudel.node` only.

Decision:

1. Record `1.9.4` as published from tag `v1.9.4` at commit `6431c4d` with the
   exact registry integrity above; treat the "unpublished candidate" status
   lines in ADR-204 and the corrected current-state documents as superseded
   current-state statements, without rewriting ADR-204's historical text.
2. Correct `CHANGELOG.md`, `docs/RELEASES.md`, `docs/ROADMAP.md` and
   `docs/KNOWN_ISSUES.md` to state that `1.9.4` is published, that
   `tree-sitter-strudel@3.0.2` ships Linux prebuilds, and that macOS/Windows
   `--ignore-scripts` prebuild coverage remains the open packaging gap.
3. Keep the verifier unweakened; do not claim full non-Linux package-gate
   evidence for `1.9.4`.

Consequences:

- Downstream `strdl.nvim` and `strudel-mcp` pins on `1.9.4` resolve to a real
  published artifact, matching their documented compatibility matrix.
- `1.8.0` and earlier published versions remain immutable.
- Closing the macOS/Windows prebuild gap still requires a separate upstream
  parser release and a dependent server release authorization.
