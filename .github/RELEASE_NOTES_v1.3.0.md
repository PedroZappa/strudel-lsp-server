Release notes for `strudel-lsp-server@1.3.0`, published on 2026-12-04 from exact tag `v1.3.0` at commit `395b997b9e1f0540704e13fb08e05a15a8658f48` under ADR-153 with `pedrozappa` as operator. ADR-151 selected the candidate, ADR-154 recorded the exact local tag audit and ADR-155 records the registry, provenance and smoke evidence. `1.2.1` and earlier releases remain available and their artifacts are unchanged.

## Requirements and pinned versions

- Runtime: Node.js 24 or 26 with npm 11.x, declared in the package `engines` field.
- Validated platforms: Linux x64 with glibc, macOS arm64 and Windows x64. Other parser prebuild platforms remain best-effort until separately validated.
- Supported Strudel snapshot: `1.2.6`, represented by `@strudel/core@1.2.6`, `@strudel/mini@1.2.6` and `@strudel/transpiler@1.2.6`. `@strudel/reference@1.2.2` is the pinned JSDoc metadata source; it is not a second language version. Strudel version selection remains unexposed.
- Parser: `tree-sitter-strudel@2.1.1` with `tree-sitter@0.25.1` for this candidate (ADR-152); published `1.2.x` uses `2.1.0`. The mini-notation CST nodes are projected out of the server's stable syntax contract; no grammar, generated parser or binding source is copied into the package.
- Formatting: exact `strudel-formatter@0.1.0` from npm, AGPL-3.0-only, installed as a normal runtime dependency.
- Licence: AGPL-3.0-only, consistent with the pinned parser and formatter. See the bundled `LICENSE`.

## What changed since 1.2.1

- Runtime-registered Strudel functions such as `s`, `gain`, `stack` and `slow` are now indexed as both globals and Pattern methods from the pinned core source. Complete chains no longer produce spurious `unknown-pattern-method` findings or cascade unresolved types to downstream methods, and hover and signature help display their pinned documentation (ADR-150). The generated metadata and corpus evidence were regenerated deliberately (ADR-150).
- The working-tree parser pin advances from `2.1.0` to `2.1.1` (ADR-152) to match CI and resolve corpus-evidence drift; the ADR-141 compatibility projection keeps the stable syntax contract unchanged. Published `1.2.x` artifacts retain `2.1.0`.
- This is a post-publication correction to behaviour shipped in `1.2.0` and retained in `1.2.1`; those published artifacts remain immutable. The user-facing documentation added in `1.2.1` and the formatter/parser work added in `1.2.0` are unchanged.
- ADR-149's project-scoped rename research remains research-only. It is not implemented and is not part of this candidate.

## Contract stability

Published `1.2.1` capabilities are not removed or made incompatible. The advertised capability matrix, configuration keys and defaults, diagnostic codes and severities, supported runtime and platform floor, and Strudel language interpretation are unchanged. The diagnostics fix removes false positives on valid chained calls; it does not add, rename or remove a diagnostic code. Formatting output is unchanged from `1.2.0`.

## Install and launch

Install:

```bash
npm install --global strudel-lsp-server@1.3.0
```

Configure the LSP client to launch `strudel-lsp-server` over stdio. For a source checkout, use `npm ci --ignore-scripts`, `npm run build` and `node dist/src/server.js`. Editor-specific configuration stays outside the package.

## Explicit limitations and known issues

- Range formatting returns a whole-document edit; narrower edits require a verified diff and are not claimed here.
- On-type formatting and expression reflow remain unsupported and unadvertised.
- Diagnostics stay conservative on incomplete or malformed input. Unresolved runtime globals and sample names are not reported as errors.
- Workspace symbols use a bounded `.strudel` file scan, not a persistent index or a cross-file module graph. Rename remains document-scoped and call hierarchy document-local.
- Inlay hints default to off and only report resolved symbols with known Strudel types.
- The pinned corpus still exposes two accepted upstream `tree-sitter-strudel@2.1.1` grammar gaps: `%` modulo in JavaScript expressions and `??` nullish coalescing. The grammar is not vendored or patched.
- Documented sound examples are non-authoritative presentation candidates, not a complete sample catalog.
- The mini-notation AST is recovery-oriented rather than a full Strudel 1.2.6 compiler; note pitch, sample identity, velocity, shuffle and random outcomes remain unmodelled.
- Only stdio is provided and platforms outside the validated matrix are best-effort. Advisory benchmark and RSS observations are local evidence, not editor-latency thresholds or production telemetry.

## Verification

The gate is recorded in `docs/TESTING_STRATEGY.md`: strict TypeScript, ESLint, Prettier, API-documentation check, full tests, protocol and soak suites, corpus validation, package and consumer checks, dependency audits and advisory benchmarks. ADR-151 selected the candidate, ADR-153 authorized publication, ADR-154 recorded the exact-tag audit and ADR-155 records the controlled workflow results. Performance thresholds remain advisory; correctness gates block release.

## Corrections and rollback

npm versions are immutable. If a defect is found after publication, the fix will use a new version through the same tag-gated workflow; the published version will not be replaced. A known-bad version may be deprecated with an npm warning naming the replacement version. Unpublishing is reserved for exceptional security, legal or policy cases because it is irreversible and does not free the version number; it requires explicit operator authorization. Users will be notified through the npm deprecation warning, an updated changelog, a GitHub release for the fix and a linked issue. See ADR-045 in `docs/DECISIONS.md`.

## Publication record

Published on 2026-12-04 from tag `v1.3.0` at commit `395b997b9e1f0540704e13fb08e05a15a8658f48` through `.github/workflows/release.yml` under the `npm-release` environment with OIDC trusted publishing and `pedrozappa` as operator. Controlled workflow run `47318268357` completed with validation job `144990805266` and publish job `144992151260` both successful. The driver waited 23 registry-visibility polls. `dist-tags.latest` is `1.3.0`, `gitHead` is `395b997b9e1f0540704e13fb08e05a15a8658f48`, the tarball is 177 files with shasum `3e61077c61433c5fb8a25edce3376995a66fecdc` and integrity `sha512-95F6zqsh0mU2YwkQxGdjTkZVVYq6N8fOZzYGzBMuIfpAwrq4hKQGwBUho0Finf9f6UG+28XcKW7Q0iIF2ujt1A==`. A clean public-registry install reported 12 verified signatures and 3 verified attestations; SLSA v1 provenance was verified for ref `refs/tags/v1.3.0`, repository `https://github.com/PedroZappa/strudel-lsp-server` and workflow path `.github/workflows/release.yml`. GitHub release `v1.3.0` was created from the exact tag; `validation/release-1.3.0.json` records the driver evidence. No local publish, republish, deprecation, unpublish, retag or manual dist-tag change was performed.

## Links

- Package: <https://www.npmjs.com/package/strudel-lsp-server>
- README: <https://github.com/PedroZappa/strudel-lsp-server#readme>
- Changelog: <https://github.com/PedroZappa/strudel-lsp-server/blob/main/CHANGELOG.md#130---2026-12-04>
- Documentation and decisions: <https://github.com/PedroZappa/strudel-lsp-server/tree/main/docs>
- Issues: <https://github.com/PedroZappa/strudel-lsp-server/issues>
