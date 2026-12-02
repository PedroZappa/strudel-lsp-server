# Development and Release Notes

This file holds contributor, release and agent-process notes that are not useful in the user README or the user manual. User-facing behaviour belongs in [USER_MANUAL.md](USER_MANUAL.md) and [LSP_FEATURES.md](LSP_FEATURES.md); authoritative decisions remain in [DECISIONS.md](DECISIONS.md).

## Documentation map

| Document                                                                        | Responsibility                                           |
| ------------------------------------------------------------------------------- | -------------------------------------------------------- |
| `../README.md`                                                                  | Short introduction, quick start, links                   |
| `docs/USER_MANUAL.md`                                                           | Installation, editor setup, features and troubleshooting |
| `docs/LSP_FEATURES.md`                                                          | Exact capability and configuration contract              |
| `docs/DEVELOPMENT_NOTES.md`                                                     | This file: contributor and release-process detail        |
| `docs/DECISIONS.md`                                                             | Numbered architecture and release decisions              |
| `docs/ARCHITECTURE.md`, `docs/SEMANTIC_ENGINE.md`, `docs/PARSER_INTEGRATION.md` | Design and layer boundaries                              |
| `docs/TESTING_STRATEGY.md`, `docs/PERFORMANCE.md`                               | Validation evidence and advisory benchmarks              |
| `docs/ROADMAP.md`, `docs/ROADMAP_ARCHIVE.md`                                    | Active and historical phase records                      |

## Release history and publication evidence

### `1.0.0` and `1.1.0`

ADR-084 authorized the exact `1.0.0` publication, ADR-085 recorded its registry, provenance and smoke evidence, ADR-136 authorized `1.1.0`, ADR-137 audited the exact local tag and `npm-release` policy, and ADR-138 recorded its publication. The `1.1.0` surface is the frozen v1 capability matrix plus negotiated pull diagnostics, semantic-token range/delta requests and an additive signature-help response range.

### `1.2.0`

- ADR-142 authorized exact `strudel-lsp-server@1.2.0`, tag `v1.2.0` and operator `pedrozappa` through the controlled OIDC workflow.
- ADR-143 audited annotated tag object `a8035648a6ba637afad6a759fcaf6ad2aba7fed2` at candidate commit `9b04d49b406c14153ec4325be59086b6d5ea6e2d`, tree `bfe41b8b905f78688d428ec734ec6a8c2249d348`, and recorded the exact `v1.2.0` tag policy (id `69230260`) in `npm-release`.
- Workflow run `46933854728` passed validation job `143649934660`. Publish job `143650526359` logged `+ strudel-lsp-server@1.2.0` and signed provenance at transparency-log index `4219132127`.
- The workflow's registry-visibility loop ran from `17:38:21Z` to `17:41:24Z`; npm registered the version at `17:41:29Z`, five seconds later. The workflow therefore concluded `failure` while the publication succeeded. No republish was attempted. ADR-144 records this transient race and the verification evidence.
- Registry identity: `latest: 1.2.0`, `gitHead` `9b04d49`, 177 files, shasum `32788d1165ef498dbc2a354c827c9c6d380253af`, integrity `sha512-vJ6IGjX+Lq5gs[...]hxtm31iDnH/7Q==`, two signatures and two attestations. SLSA v1 provenance records ref `refs/tags/v1.2.0`, repository `PedroZappa/strudel-lsp-server`, path `.github/workflows/release.yml` and commit `9b04d49`; its subject digest matches the published integrity.
- An independent tarball download reproduced both digests. A clean `--ignore-scripts` install reported 12 verified signatures and 3 verified attestations; the installed executable completed an `initialize`/`initialized`/`shutdown`/`exit` handshake and exited 0.
- Because the workflow stopped before its release step, GitHub release [`v1.2.0`](https://github.com/PedroZappa/strudel-lsp-server/releases/tag/v1.2.0) was created from the exact tag with explicit approval and the prepared notes as its body. No deprecation, unpublish, retag or manual dist-tag change occurred.
- The immutable `1.2.0` tarball retains its candidate README; the repository README was corrected after publication. Changing the package README requires a separately authorized new release.

### Post-publication dependency remediation

ADR-145 records the lockfile-only fix for Dependabot alert 73 (GHSA-ghv9-86vm-4v8m): `eslint@9.33.0` depends on `cross-spawn@^7.0.6`, and `npm audit fix --package-lock-only` upgraded the single lockfile entry from `7.0.6` to `7.1.2`. No manifest field, declared pin, override, tag, registry artifact or GitHub release changed. `npm audit --json` reports zero findings afterwards.

## Dependency and parser history

- ADR-065 records the parser, metadata and platform compatibility closure, including that ADR-065 records the historical 2.0.2 acceptance.
- ADR-122 revisited the upstream parser at `tree-sitter-strudel@2.0.3`, closed the `//`-inside-strings gap and left `%` modulo and `??` nullish coalescing as accepted upstream gaps.
- ADR-123 records passing advisory install evidence for the three best-effort prebuild targets; those targets remain best-effort, not supported.
- ADR-139 adopted `strudel-formatter` and ADR-140 replaced its interim local `file:` dependency with exact registry `0.1.0`, removing CI staging steps.
- ADR-141 pinned `tree-sitter-strudel@2.1.0` and projected its new mini-notation CST nodes out of the stable `SyntaxKind` contract. The adapter omits `mini_*` nodes and `template_chars`, suppresses error/missing children hosted by strings and templates, restores fragmented opaque string literals, and recomputes `hasError` from the projected tree.
- ADR-063 classifies these working-tree changes as additive or compatible; no public capability, diagnostic-code, configuration or platform-floor contract was removed.

## Prototype quarantine

The original `client/` and `server/` prototype directories are quarantined in place by ADR-128: retained, unchanged and non-authoritative historical reference only. They remain outside the package build, lint, format and test scopes and receive no maintenance; do not delete or move them without a separate explicit decision. `smoke/` is active local evidence rather than prototype source and keeps a documented dependency on the prototype client's local `node_modules`.

Historical prototype commands (not supported by the published server):

```bash
cd server/out
node server.js --tcp        # prototype debugging only, port 5007
nvim -u neovim-test.lua test.strdl
```

Prototype Neovim checks used `Ctrl+x` `Ctrl+o` for completion and `K` for hover, with `:LspStatus` and `vim.lsp.set_log_level('debug')` for diagnostics. The packaged server has no TCP mode.

## Contributor workflows

```bash
npm run check                  # typecheck, lint, format check, API docs check, full tests
npm run docs:api               # generate typeref HTML into gitignored docs/api
npm run docs:api:check         # validate generated pages in memory
npm run test:configuration
npm run test:lsp
npm run test:protocol
npm run test:soak
npm run benchmark:check        # advisory layer thresholds
npm run benchmark:e2e          # advisory installed-binary JSON-RPC report
npm run smoke:clients          # local VS Code and Neovim checks
npm run verify:contents        # tarball allowlist preview
npm run verify:package         # clean offline install from packed tarball
npm run verify:consumer        # install without inherited npm configuration
```

The Makefile exposes the same workflows as `make check`, `make test-configuration`, `make test-lsp`, `make test-protocol`, `make test-soak`, `make benchmark-check`, `make benchmark-e2e`, `make smoke-clients`, `make pack-check`, `make verify-package`, `make verify-consumer`, `make verify-all`, `make docs-api` and `make docs-api-check`.

`verify:contents` uses an isolated npm cache to preview and check the package allowlist. `verify:package` packs once, installs offline from that tarball with and without scripts, loads the native parser prebuild and runs an LSP initialize/shutdown handshake. `verify:consumer` checks installation without inherited npm configuration or legacy peer dependencies. `test:soak` exercises rapid edits and repeated lifecycles; RSS growth is advisory. `benchmark:e2e` measures one document-symbol request through stdio and stores p50/p95/p99 in `benchmarks/end-to-end.json`, separate from the committed layer baseline.

`smoke:clients` runs local VS Code and Neovim clients against `dist/src/server.js`. Set `STRUDEL_SMOKE_SERVER_MODULE` and `STRUDEL_SMOKE_SERVER_LABEL` to validate another artifact, `VSCODE_EXECUTABLE_PATH` or `NVIM_BIN` to override executables. Client code and settings stay in `smoke/`; results are in `validation/client-smoke.json`. These are local checks, not CI gates, and the clients are not dependencies of the published server.

Performance thresholds remain advisory; no hardware-normalisation multiplier is invented and no performance target is a blocking correctness gate. The exact tagged candidate must repeat benchmark checks before release.

## Repository layout

```text
src/          Server source and feature providers
test/         Parser, semantic, metadata, configuration, LSP, feature, mini-notation, protocol, soak and stdio suites
docs/         User and developer documentation, ADRs and generated typeref API reference under api/
scripts/      Metadata generation, benchmarks and package verification
benchmarks/   Synthetic fixtures, committed layer baseline and advisory installed-binary report
validation/   Corpus and client-smoke evidence reports
smoke/        Local VS Code and Neovim client configurations, excluded from the package
client/       Legacy VS Code prototype, quarantined, excluded from the package build
server/       Legacy TypeScript prototype, quarantined, excluded from the package build
```

## Notes for AI agents and maintainers

- Keep `README.md` short and user-facing. Put feature mechanics in `USER_MANUAL.md`, exact contracts in `LSP_FEATURES.md` and process detail in this file.
- Do not rewrite published release evidence or historical ADRs. Record corrections in a new ADR.
- Every dependency pin, capability change or release mutation needs its own explicit authorization and, where required, an ADR.
- Documentation tests pin user-facing guarantees; when moving a statement between documents, move the corresponding assertion with it rather than deleting it.
- Use an HTML `prettier-ignore` comment before Strudel JS examples so double-quoted mini notation is not rewritten into single-quoted ordinary strings by formatting.

## Generic release driver

`scripts/publish-release.mjs` (also `npm run release` and `make release RELEASE_ARGS="..."`) drives the local and remote release steps for any npm/GitHub project. It is dry-run by default: `--apply` allows local mutations, and `--publish` additionally pushes the immutable tag and creates the GitHub release. npm and `gh` must already be authenticated; the driver reads no credentials. Stage any changelog, release-note or documentation changes before `--apply`: by default the driver commits only the manifest and lockfile, and `--commit-all` includes the already staged candidate files.

Typical use:

```bash
# Plan and validate without changing anything
npm run release -- --version 1.3.0 --skip-changelog-check

# Prepare a candidate: bump, commit, tag and ensure the exact tag policy
npm run release -- --version 1.3.0 --apply

# Publish from the existing local tag after authorization
npm run release -- --version 1.3.0 --operator pedrozappa --apply --publish \
  --report validation/release-1.3.0.json
```

Useful options:

- `--tag`, `--package`, `--repo`, `--environment`, `--branch`, `--notes-file`, `--changelog`, `--package-json` and `--lockfile` override the defaults derived from the manifest and git origin.
- `--check "<command>"` is repeatable and replaces the default `npm run check` / `npm test`; `--require-doc <path>` is repeatable and asserts that a file mentions the target version.
- `--commit <sha>` pins the exact commit to publish; `--commit-all` includes already staged candidate files in the commit.
- `--no-tag-policy`, `--no-release`, `--no-provenance`, `--skip-install-check`, `--no-push-branch`, `--push-all` and `--skip-prepare` adjust individual gates. Disabling gates changes the evidence recorded; keep them enabled unless there is a documented reason.
- `--visibility-attempts` and `--visibility-delay-ms` control the npm propagation wait after the tag push.

The driver verifies the published tarball shasum and integrity against the registry, checks the SLSA subject digest, optionally installs the published package with `npm audit signatures --include-attestations`, and writes a JSON evidence report when `--report` is supplied. It never executes `npm publish` locally: publication happens only through the controlled tag workflow.
