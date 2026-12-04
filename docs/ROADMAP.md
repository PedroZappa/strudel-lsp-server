# Roadmap

Status: `v1.3.0` is the latest published release under ADR-155; it corrects runtime-registered Pattern-method resolution (ADR-150) and pins `tree-sitter-strudel@2.1.1` (ADR-152). `v1.2.1` was a documentation-only PATCH recorded in ADR-148 and `v1.2.0` introduced formatter-backed formatting and the `2.1.0` parser pin. All earlier phases and their evidence are archived in [ROADMAP_ARCHIVE.md](ROADMAP_ARCHIVE.md), including accepted Phases 28–31 and the full live roadmap as of 2026-12-02. This document contains only future planning after `v1.2.1`. No future phase, version, tag or publication is authorized here.

Authority: `AGENTS.md` sections 2–18, the specifications under `docs/`, and the decisions in [DECISIONS.md](DECISIONS.md).

## Published baseline

| Version | Published  | Contract impact                                                                                                                                                         |
| ------- | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `1.0.0` | 2026-11-28 | Frozen v1 capability and configuration contract (ADR-082, ADR-085).                                                                                                     |
| `1.1.0` | 2026-11-29 | Additive negotiated pull diagnostics, semantic-token range/delta and signature-help response range (ADR-138).                                                           |
| `1.2.0` | 2026-12-02 | Formatter-backed whole-document and range formatting; parser pin `2.1.0`; no capability, configuration, diagnostic-code, platform or Strudel-snapshot change (ADR-144). |
| `1.2.1` | 2026-12-02 | Documentation-only PATCH; no contract or runtime-dependency change (ADR-148).                                                                                           |
| `1.3.0` | 2026-12-04 | Runtime-registered Pattern-method resolution and parser pin `2.1.1`; additive MINOR with no capability, configuration or diagnostic-code change (ADR-150/152/155).      |

Published versions remain immutable; corrections require a new version through the same tag-gated workflow.

## Published `1.3.0`

ADR-151 selected the exact `1.3.0` candidate from tag `v1.3.0` with operator `pedrozappa`, ADR-153 authorized its controlled publication and ADR-155 records the verified registry, provenance and smoke evidence from commit `395b997b9e1f0540704e13fb08e05a15a8658f48`. The release corrects runtime-registered Pattern-method resolution after `1.2.0` and `1.2.1` were published (ADR-150) and pins `tree-sitter-strudel@2.1.1` (ADR-152) without changing the frozen capability, configuration or diagnostic-code contracts. ADR-149's project-scoped rename research remains unimplemented and is not part of this release.

## Planning gates

- A **proposed** item needs phase-specific authorization before implementation. A **candidate** needs a concrete usefulness and safety case. A **research** item produces evidence and an ADR recommendation, not a capability. A **watch item** has no phase until its trigger occurs.
- New capabilities, diagnostic codes and configuration keys are additive MINOR candidates under ADR-063. Removal, renaming or incompatible contract change requires explicit approval and a new ADR.
- Semantic additions require pinned evidence from official Strudel documentation, source or bounded local declarations. Speculative runtime behaviour is never advertised.
- Cross-file edits require a closed-world safety contract over verified ranges, exports, imports, cancellation and stale edits.
- Performance changes are measured with p50/p95/p99 and recorded in `docs/PERFORMANCE.md`; advisory results do not become blocking gates without an ADR.
- Historical evidence in `ROADMAP_ARCHIVE.md`, released artifacts, release notes and ADRs is immutable. Current-state corrections must not rewrite it.
- Every release still requires a separate authorization naming the exact version, tag and operator, an exact tag policy, a candidate gate on the immutable commit, controlled publication and post-publication evidence.

## Dependency coverage check

Before treating any item below as new work, check what the pinned dependencies already provide:

- `tree-sitter-strudel@2.1.1` provides syntax parsing, `mini_*` CST nodes and `@mini.*` highlight-query captures (ADR-152; published `1.2.x` uses `2.1.0`). It does not perform semantic analysis, evaluation, diagnostics, navigation or formatting. `%` modulo and `??` nullish coalescing remain rejected in host JavaScript expressions, as verified against the installed parser.
- `strudel-formatter@0.1.0` already implements whole-document formatting, `formatRange` with `smallestSafeEnclosingRegion` selection, unsafe-region preservation and a wide configuration surface (`printWidth`, `quoteStyle`, `semi`, `trailingComma`, `bracketSpacing`, `bracketSameLine`, `arrowParens`, `endOfLine`, `chainStyle`, `multilineCalls`, `blankLines`, `errorPolicy`, `profile`). It preserves mini-notation content, strings and comments. It emits formatter diagnostics (`SYNTAX_ERROR`, `UNSAFE_REGION_PRESERVED`, `RANGE_NOT_SAFE`, and so on) but no language-server diagnostics, navigation or LSP transport.
- The server currently exposes only `tabWidth` and `useTabs`, and converts a safe formatter result into a whole-document `TextEdit`. The useful future work is therefore at the server boundary, not reimplementing syntax, formatting rules or mini-notation recognition already present in these dependencies.

## `v1.2.1` — documentation patch (published)

Scope proposed for the next PATCH:

- [x] User-facing documentation published since `1.2.0`: `USER_MANUAL.md`, `NEOVIM.md`, `EDITOR_SETUP.md`, `EXAMPLES.md`, `FORMATTING.md`, `CONTRIBUTING.md`, `LSP_PROTOCOL.md`, `KNOWN_ISSUES.md`, `RELEASES.md` and the documentation index.
- [x] README cleanup that removes process detail from the entry point and links to the new guides.
- [x] Documentation contract tests that pin the new files and current-state wording.
- [x] ADR-145's lockfile-only development dependency remediation remains recorded as source-tree evidence, not a runtime change.
- [x] ADR-146 authorizes exact `1.2.1` / `v1.2.1` / `pedrozappa` and the candidate artifacts were prepared.

Classification under ADR-063: **PATCH** — documentation and development-tooling changes only. No advertised capability, trigger character, configuration key, diagnostic code, severity vocabulary, supported platform, Strudel snapshot or runtime dependency changes. The published `1.2.0` artifact is unchanged.

Publication gates completed:

- [x] Full candidate gate on the exact commit: `npm run check`, corpus validation, benchmark check and package verification where relevant.
- [x] Exact candidate commit, local annotated tag audit and exact `v1.2.1` deployment tag policy.
- [x] Separate explicit authorization for version, tag and operator; no local publish or registry mutation.
- [x] Controlled OIDC workflow, post-publication smoke checks and a publication-evidence ADR (ADR-148).

The immutable `1.2.1` tarball contains the documentation as of its candidate commit. Repository documentation may be corrected afterward without changing the published artifact.

## Future MINOR candidates (proposals, not committed)

All items below require a new ADR, phase-specific authorization, tests and documentation. Version numbers are provisional.

### Formatting refinement

- [ ] Map the formatter's existing `smallestSafeEnclosingRegion` result to a narrow `TextEdit` instead of `fullDocumentEdit`, with a before/after diff proof and Unicode/CRLF fixtures. The safe-region detection itself already exists upstream.
- [ ] Evaluate exposing a subset of the formatter's existing options rather than inventing new ones, without changing the narrow server configuration contract.

### Cross-file and semantic depth

- [x] Research project-scoped rename gates and publish a safety contract; ADR-149 records the outcome without implementing or authorizing the capability.
- [ ] Implement project-scoped rename only after a separate ADR satisfies ADR-149 and ADR-114, with versioned `documentChanges`, closed-world refusal, verified alias ranges, stale validation, cancellation and deterministic tests.
- [ ] Revisit bounded cross-file call hierarchy only with an equivalent multi-file safety contract and cancellation evidence (ADR-115).
- [ ] Revisit unresolved-value diagnostics only with a complete, versioned catalog and closed-world declaration rules (ADR-112, ADR-113).
- [ ] Revisit bounded numeric constant folding only with a pinned folding contract that does not become a JavaScript type checker (ADR-111).

### Mini-notation and diagnostics

- [ ] Evaluate step semantic tokens only with pinned evidence, a frozen legend contract and no inferred sample identity or runtime pitch (ADR-117). `tree-sitter-strudel@2.1.1` already provides `mini_*` nodes and `@mini.*` query captures; the server currently projects them out under ADR-141, so future work must decide whether to consume upstream captures under a new contract rather than duplicate them.
- [ ] Evaluate new mini-notation diagnostics only with exact ranges, pinned lexer evidence and live-edit suppression fixtures (ADR-091). The upstream grammar recognises more mini constructs but emits no diagnostics; do not repurpose formatter diagnostics as language diagnostics.
- [ ] Evaluate causal diagnostic suppression and additional quick fixes only with before/after no-cascade fixtures (ADR-119).

### Configuration and editor ergonomics

- [ ] Evaluate multi-snapshot Strudel version selection from the ADR-121 design, with setting shape, snapshot identity, token invalidation and offline evidence before exposure.
- [ ] Reopen deferred providers only with a concrete usefulness-and-safety case: declaration, type definition, implementation, document links, color, code lens, linked editing, inline values, monikers, on-type formatting, expression reflow and new completion triggers (ADR-098).

## Future PATCH candidates

- [ ] Dependency and tooling upgrades that stay inside declared ranges and pass licence, audit and compatibility review (ADR-065).
- [ ] Workflow reliability improvements, including a more tolerant registry-visibility wait after the `1.2.0` race, without broadening deployment authority.
- [ ] Advisory platform evidence and documentation corrections that do not change the frozen contract.
- [ ] Benchmark methodology or advisory workload updates measured with p50/p95/p99.

## Watch items

- Upstream fixes for `%` modulo and `??` nullish coalescing in a released `tree-sitter-strudel` version; revisit only with new evidence under a new ADR.
- Future `strudel-formatter` releases: review licence, parser pins, API compatibility and formatting behaviour before any upgrade.
- New authoritative Strudel source versions: deliberate metadata regeneration, corpus rerun and SemVer assessment before changing the supported snapshot.
- npm trusted-publishing, protected-environment and dist-tag policy changes; no workflow or registry mutation without explicit authorization.
- Dependabot alert #73: local `npm audit` is clean after the ADR-145 lockfile fix; GitHub may close the cached alert on its next scan.

## Standing non-goals

- Complete JavaScript or TypeScript compiler or type checker.
- Standalone binary distribution instead of the npm package.
- Editor-specific dependencies in the server core.
- Runtime execution, eval/hush commands or production telemetry in the server core.
- Persistent workspace index or file watcher as a prerequisite for navigation.
- Vendored grammar, generated parser source or TCP transport.
