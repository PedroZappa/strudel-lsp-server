Release notes for `strudel-lsp-server@1.3.0` (candidate). This note is prepared for exact tag `v1.3.0` under ADR-151. The version is not published and the tag is not created at the time this note was written; `1.2.1` remains the latest published release. Published `1.2.0` and `1.2.1` artifacts are unchanged. Publication, registry, provenance and smoke evidence will be recorded separately after the controlled workflow completes.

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

After publication:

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
- The pinned corpus still exposes two accepted upstream `tree-sitter-strudel@2.1.0` grammar gaps: `%` modulo in JavaScript expressions and `??` nullish coalescing. The grammar is not vendored or patched.
- Documented sound examples are non-authoritative presentation candidates, not a complete sample catalog.
- The mini-notation AST is recovery-oriented rather than a full Strudel 1.2.6 compiler; note pitch, sample identity, velocity, shuffle and random outcomes remain unmodelled.
- Only stdio is provided and platforms outside the validated matrix are best-effort. Advisory benchmark and RSS observations are local evidence, not editor-latency thresholds or production telemetry.

## Verification

The candidate gate is recorded in `docs/TESTING_STRATEGY.md`: strict TypeScript, ESLint, Prettier, API-documentation check, full tests, protocol and soak suites, corpus validation, package and consumer checks, dependency audits and advisory benchmarks. At candidate preparation time ADR-151 records the authorization; a separate exact-tag audit and the controlled workflow's results will be recorded after the immutable tag is created and pushed. Performance thresholds remain advisory; correctness gates block release.

## Corrections and rollback

npm versions are immutable. If a defect is found after publication, the fix will use a new version through the same tag-gated workflow; the published version will not be replaced. A known-bad version may be deprecated with an npm warning naming the replacement version. Unpublishing is reserved for exceptional security, legal or policy cases because it is irreversible and does not free the version number; it requires explicit operator authorization. Users will be notified through the npm deprecation warning, an updated changelog, a GitHub release for the fix and a linked issue. See ADR-045 in `docs/DECISIONS.md`.

## Publication record

To be recorded after the controlled workflow completes and post-publication smoke checks pass, in a separate publication-evidence ADR.

## Links

- Package: <https://www.npmjs.com/package/strudel-lsp-server>
- README: <https://github.com/PedroZappa/strudel-lsp-server#readme>
- Changelog: <https://github.com/PedroZappa/strudel-lsp-server/blob/main/CHANGELOG.md#130---2026-12-04>
- Documentation and decisions: <https://github.com/PedroZappa/strudel-lsp-server/tree/main/docs>
- Issues: <https://github.com/PedroZappa/strudel-lsp-server/issues>
