# Contributing Guide

This repository is a strict TypeScript, ESM Node.js project. Contributions should keep the layer boundaries, deterministic tests and documented decision trail intact.

Start with [DEVELOPMENT_NOTES.md](DEVELOPMENT_NOTES.md) for contributor workflows and release evidence, and [ARCHITECTURE.md](ARCHITECTURE.md) for the layer model.

## 1. Prerequisites and setup

- Node.js 24 or 26, npm 11.x and Git.
- No standalone binary or editor plugin is part of the server package.

```bash
npm ci --ignore-scripts
npm run build
npm run check
```

`npm run check` runs typecheck, ESLint, Prettier, the typeref API check and the full test suite. Run focused suites while iterating:

```bash
npm run test:parser
npm run test:semantic
npm run test:features
npm run test:lsp
npm run test:protocol
```

## 2. Where changes belong

| Area                                           | Location                | Rule                                                                 |
| ---------------------------------------------- | ----------------------- | -------------------------------------------------------------------- |
| Transport, lifecycle, capability advertisement | `src/server.ts`         | No editor-specific logic here                                        |
| Syntax parsing and UTF-16 coordinates          | `src/syntax/`           | Parser node names stay inside `kinds.ts` and the Tree-sitter adapter |
| Semantic model and type inference              | `src/semantic/`         | Must not import Tree-sitter APIs                                     |
| Language intelligence                          | `src/features/`         | Receives `FeatureContext`; no transport concerns                     |
| Mini-notation analysis                         | `src/miniNotation/`     | Lexer plus Strudel-owned recovery AST; no pattern evaluation         |
| Metadata snapshot                              | `src/languageDatabase/` | Generated from pinned authoritative sources                          |
| LSP helpers and caches                         | `src/lsp/`              | E.g. semantic-token result cache                                     |
| Configuration parsing                          | `src/configuration/`    | Narrow `strudelLsp` section only                                     |
| Tests                                          | `test/`                 | Mirror the source area; protocol tests use raw stdio helpers         |

The npm package contains only `dist/src`, `LICENSE` and `README.md`. `client/` and `server/` are quarantined prototypes; do not build on them.

## 3. Making a change

1. Check [ROADMAP.md](ROADMAP.md) for phase scope. Implementation work needs phase-specific authorization; a proposal is not approval.
2. Write a failing test first. Every bug fix must add or update a regression that fails before the fix. Do not weaken tests to make a gate pass.
3. Keep changes focused. Preserve existing protocols and public contracts unless an ADR explicitly changes them.
4. Update the documentation that owns the affected area: user behaviour in `USER_MANUAL.md`, exact contracts in `LSP_FEATURES.md`, specifications in `LANGUAGE_SPECIFICATION.md` or `SEMANTIC_ENGINE.md`, and decisions in `DECISIONS.md`.
5. Run focused tests, then `npm run check`, `npm run validate:corpus`, `npm run benchmark:check` when behaviour can affect latency, and package verification when dependencies or packaging change.
6. Record validation commands, results and limitations in the change description or `TESTING_STRATEGY.md`.

## 4. Adding language features

- A new diagnostic code changes the frozen contract: it needs an ADR-063 classification, exact ranges, live-edit suppression evidence, configuration behaviour, tests and documentation.
- New completion candidates must cite pinned authoritative evidence. Do not invent sample names, note identities or runtime values.
- Cross-file behaviour must use the bounded on-demand scan, explicit relative `.strudel` imports and verified exported declarations. No persistent index or watcher.
- Formatting changes belong in the wrapper around `strudel-formatter`; do not duplicate formatter rules in the server.
- Parser upgrades follow [PARSER_INTEGRATION.md](PARSER_INTEGRATION.md) and ADR-065: explicit ADR, adapter compatibility review, deliberate corpus regeneration and benchmark checks.

## 5. Metadata generation

```bash
npm run generate:metadata
npm run validate:corpus
npm run validate:corpus:write   # deliberate regeneration only
```

The generated snapshot is reproducible from pinned `@strudel/reference`, `@strudel/core`, `@strudel/mini` and `@strudel/transpiler` versions. Do not hand-edit generated metadata. A version bump alone does not regenerate it; an authoritative source change does.

## 6. Decisions, versions and releases

- Significant architectural, compatibility, licensing or direction changes require a new ADR in `DECISIONS.md` approved before implementation. Historical ADRs are point-in-time evidence and are not rewritten.
- Package version bumps, tags, changelog release sections and registry mutations require separate explicit authorization. A phase acceptance is not a release authorization.
- The controlled OIDC workflow publishes from exact tags with `npm-release` approval and an exact deployment tag policy. No local publish, republish, deprecation, unpublish or manual dist-tag change is permitted.
- See [RELEASES.md](RELEASES.md) and [DEVELOPMENT_NOTES.md](DEVELOPMENT_NOTES.md) for the release record.

## 7. Pull request checklist

- [ ] Focused tests added or updated; regressions fail before the fix.
- [ ] `npm run check` passes.
- [ ] Corpus, benchmark and package checks run where relevant.
- [ ] User-facing docs and exact contracts updated.
- [ ] Generated artifacts synchronized where applicable.
- [ ] ADR added or referenced for contract, dependency or release changes.
- [ ] Licensing and dependency provenance respected; no new dependency added without approval.
- [ ] No commit, tag, push or release performed without authorization.

## 8. Licence

AGPL-3.0-or-later. Preserve copyright and attribution notices, and verify dependency licences before adopting new packages.
