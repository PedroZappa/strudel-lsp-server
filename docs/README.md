# Documentation Index

Start here depending on what you want to do. The [repository README](../README.md) is the short entry point.

## Using the language server

| Document | Use it for |
| --- | --- |
| [USER_MANUAL.md](USER_MANUAL.md) | Installation, editor setup, features, configuration, workspace behaviour, limitations and troubleshooting |
| [NEOVIM.md](NEOVIM.md) | Primary recommended editor: complete Neovim LSP configuration, every server setting and keymaps |
| [EDITOR_SETUP.md](EDITOR_SETUP.md) | VS Code, Emacs, Helix and Sublime starting points |
| [EXAMPLES.md](EXAMPLES.md) | Worked examples of diagnostics, quick fixes, formatting, multi-file navigation and configuration |
| [FORMATTING.md](FORMATTING.md) | Formatter behaviour, option mapping and no-op cases |
| [LSP_PROTOCOL.md](LSP_PROTOCOL.md) | stdio framing, initialize result, negotiated capabilities and request behaviour for client authors |
| [KNOWN_ISSUES.md](KNOWN_ISSUES.md) | Consolidated current limitations and workarounds |
| [LSP_FEATURES.md](LSP_FEATURES.md) | Exact capability matrix, configuration contract and deliberately unsupported surface |
| [LANGUAGE_SPECIFICATION.md](LANGUAGE_SPECIFICATION.md) | Evidence-backed Strudel host-language and mini-notation constructs |
| [HYDRA_FACTS.md](HYDRA_FACTS.md) | Hydra completion, hover and signature facts in `.strudel` buffers: surface, provenance and licensing |
| [STRUDEL_RUNTIME_FACTS.md](STRUDEL_RUNTIME_FACTS.md) | Runtime-injected Strudel names and Pattern-returning metadata: surface, provenance and version relationship |
| [PERFORMANCE.md](PERFORMANCE.md) | Advisory p50/p95/p99 measurements and benchmark methodology |

## Understanding the implementation

| Document | Use it for |
| --- | --- |
| [PROJECT_SPEC.md](PROJECT_SPEC.md) | Goals, scope, non-functional requirements and standing non-goals |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Layers, boundaries, data flow and transport/semantic separation |
| [SEMANTIC_ENGINE.md](SEMANTIC_ENGINE.md) | Scopes, symbols, references, type inference and recovery |
| [PARSER_INTEGRATION.md](PARSER_INTEGRATION.md) | Tree-sitter dependency, pin history, compatibility projection and licensing |
| [TESTING_STRATEGY.md](TESTING_STRATEGY.md) | Test architecture, evidence and validation commands |
| [ROADMAP.md](ROADMAP.md) | Active phases, priorities and deferred candidates |
| [ROADMAP_ARCHIVE.md](ROADMAP_ARCHIVE.md) | Historical phase records and evidence |

## Decisions and process detail

| Document | Use it for |
| --- | --- |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Contributor onboarding, change workflow and pull-request checklist |
| [DECISIONS.md](DECISIONS.md) | Numbered authoritative architecture and release decisions |
| [RELEASES.md](RELEASES.md) | Short release-notes and migration index |
| [DEVELOPMENT_NOTES.md](DEVELOPMENT_NOTES.md) | Contributor workflows, release evidence, prototype quarantine and agent/maintainer notes |
| `api/` | Generated typeref HTML reference; run `npm run docs:api` to regenerate, `npm run docs:api:check` to validate without writing |
