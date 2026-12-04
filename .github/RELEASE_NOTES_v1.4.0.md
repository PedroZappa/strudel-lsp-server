Release notes for `strudel-lsp-server@1.4.0`, published on 2026-12-04 from exact tag `v1.4.0` at commit `bd8b8784b3eff8d2fe2984ef0f28b142c44b5048` under ADR-164 with `pedrozappa` as operator. ADR-163 accepted the two additive-MINOR increments carried here, ADR-165 records the exact local tag audit and ADR-166 records the registry, provenance and smoke evidence. `1.3.0` and earlier releases remain available and their artifacts are unchanged.

## Requirements and pinned versions

- Runtime: Node.js 24 or 26 with npm 11.x, declared in the package `engines` field.
- Validated platforms: Linux x64 with glibc, macOS arm64 and Windows x64. Other parser prebuild platforms remain best-effort until separately validated.
- Supported Strudel snapshot: `1.2.6`, represented by `@strudel/core@1.2.6`, `@strudel/mini@1.2.6` and `@strudel/transpiler@1.2.6`. `@strudel/reference@1.2.2` is the pinned JSDoc metadata source; it is not a second language version. Strudel version selection remains unexposed.
- Parser: `tree-sitter-strudel@2.1.1` with `tree-sitter@0.25.1`; the ADR-141 compatibility projection keeps the stable syntax contract unchanged. No grammar, generated parser or binding source is copied into the package.
- Formatting: exact `strudel-formatter@0.1.0` from npm, AGPL-3.0-only, installed as a normal runtime dependency.
- Licence: AGPL-3.0-only, consistent with the pinned parser and formatter. See the bundled `LICENSE`.

## What changed since 1.3.0

- Hydra-aware facts in `.strudel` buffers: completion, hover and signature help describe `initHydra`, `H`, Hydra generators, `o0`–`o3` and chain methods, and recognised Hydra names no longer produce unknown-name findings (ADR-156–160).
- Pattern return types and registered-global membership are now derived from the pinned `@strudel/core@1.2.6` runtime source during metadata generation. Valid chains built from controls and registered functions no longer cascade into `unknown-pattern-method` findings, and bare registered globals such as `rev()` resolve (ADR-161).
- Offline, provenance-tagged facts from `@strudel/repl@1.3.0` and `@strudel/web@1.3.0` cover `setCps`, `s_polymeter`, `rand`, widget methods and mini-notation string operations such as `"0 2 4".add(...)`. No Strudel runtime package was added as a dependency, imported, executed or vendored (ADR-161–163).
- The generated catalog and corpus evidence were regenerated deliberately: 1,563 symbols and 416 unresolved references across 484 examples, down from 1,159 and 844. The parser layer is unchanged.

## Contract stability

Published `1.3.0` capabilities are not removed or made incompatible. The advertised capability matrix, configuration keys and defaults, diagnostic codes and severities, supported runtime and platform floor, and Strudel language interpretation are unchanged. The diagnostics changes remove false positives; they do not add, rename or remove a diagnostic code. No new setting, capability, transport, filetype or second server is introduced.

## Install and launch

Install:

```bash
npm install --global strudel-lsp-server@1.4.0
```

Configure any LSP client to launch `strudel-lsp-server` over stdio with language id `strudel` and `.strudel` files. Editor-specific configuration stays outside the package.

## Explicit limitations and known issues

- Runtime-injected Hydra and Strudel names, including `initHydra`, `setCps` and widget methods, still have no go-to-definition target; `gd` does not enter vendored bundles.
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

The candidate gate is recorded in `docs/TESTING_STRATEGY.md`: strict TypeScript, ESLint, Prettier, API-documentation check, full tests, protocol and soak suites, corpus validation, package and consumer checks, dependency audits and advisory benchmarks. ADR-164 authorizes the controlled release; the exact local tag audit and post-workflow evidence are recorded separately.

## Corrections and rollback

npm versions are immutable. If a defect is found after publication, the fix will use a new version through the same tag-gated workflow; the published version will not be replaced. A known-bad version may be deprecated with an npm warning naming the replacement version. Unpublishing is reserved for exceptional security, legal or policy cases because it is irreversible and does not free the version number; it requires explicit operator authorization. Users will be notified through the npm deprecation warning, an updated changelog, a GitHub release for the fix and a linked issue. See ADR-045 in `docs/DECISIONS.md`.

## Publication record

Published on 2026-12-04 from tag `v1.4.0` at commit `bd8b8784b3eff8d2fe2984ef0f28b142c44b5048` through `.github/workflows/release.yml` under the `npm-release` environment with OIDC trusted publishing and `pedrozappa` as operator. Controlled workflow run `47386692538` completed with validation job `145228788718` and publish job `145230104964` both successful. `dist-tags.latest` is `1.4.0`, `gitHead` is `bd8b8784b3eff8d2fe2984ef0f28b142c44b5048`, the tarball is 186 files with shasum `eab4d6bc979690d074f287fb35ee482256a2c85a` and integrity `sha512-vWGwzkvUH4KypI5UYqXyMt6YGNBvPRF73GHVlfwRYHXjHffJUg49jMAD3ZNAMuVWassu9Uzc9aXxOebEizdubw==`. A clean public-registry install reported 12 verified signatures and 3 verified attestations; SLSA v1 provenance was verified for ref `refs/tags/v1.4.0`, repository `https://github.com/PedroZappa/strudel-lsp-server` and workflow path `.github/workflows/release.yml`. GitHub release `v1.4.0` was created from the exact tag; `validation/release-1.4.0.json` records the evidence. No local publish, republish, deprecation, unpublish, retag or manual dist-tag change was performed.

## Links

- Package: <https://www.npmjs.com/package/strudel-lsp-server>
- README: <https://github.com/PedroZappa/strudel-lsp-server#readme>
- Changelog: <https://github.com/PedroZappa/strudel-lsp-server/blob/main/CHANGELOG.md#140---2026-12-04>
- Documentation and decisions: <https://github.com/PedroZappa/strudel-lsp-server/tree/main/docs>
- Issues: <https://github.com/PedroZappa/strudel-lsp-server/issues>
