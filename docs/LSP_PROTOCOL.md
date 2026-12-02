# LSP Protocol Reference

This document is for client authors and integrators. It describes the stdio transport, the `initialize` result and the request behaviour of published `1.2.0`. For editor setup, use [USER_MANUAL.md](USER_MANUAL.md) or [NEOVIM.md](NEOVIM.md).

## 1. Transport

The server reads JSON-RPC 2.0 messages from stdin and writes responses and notifications to stdout. Each message is framed with an ASCII header:

```text
Content-Length: <byte length>\r\n
\r\n
<UTF-8 JSON document>
```

**Stdout is the protocol stream.** Clients must not mix human-readable output into it. Diagnostic and error messages are written to stderr or delivered as `window/logMessage` notifications. Never paste raw stdout into an issue; it can contain complete document contents.

Lifecycle order:

1. `initialize` with `processId`, `rootUri` or `workspaceFolders`, and client `capabilities`.
2. `initialized` notification.
3. Normal requests and `textDocument/didOpen`, `didChange`, `didClose` notifications.
4. `shutdown` request, then `exit` notification.

## 2. Base capabilities

With an empty client capability object, `initialize` returns this stable capability set:

| Capability                        | Value                                                                                                                                                     |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `textDocumentSync`                | `2` (incremental)                                                                                                                                         |
| `completionProvider`              | triggerCharacters `[ "." ]`, `resolveProvider: true`                                                                                                      |
| `signatureHelpProvider`           | triggerCharacters `[ "(", "," ]`                                                                                                                          |
| `codeActionProvider`              | kinds `quickfix`, `refactor.inline`, `refactor.extract`; `resolveProvider: false`                                                                         |
| `hoverProvider`                   | `true`                                                                                                                                                    |
| `definitionProvider`              | `true`                                                                                                                                                    |
| `referencesProvider`              | `true`                                                                                                                                                    |
| `documentHighlightProvider`       | `true`                                                                                                                                                    |
| `callHierarchyProvider`           | `true`                                                                                                                                                    |
| `documentSymbolProvider`          | `true`                                                                                                                                                    |
| `workspaceSymbolProvider`         | `resolveProvider: true`                                                                                                                                   |
| `renameProvider`                  | `{ prepareProvider: true }`                                                                                                                               |
| `foldingRangeProvider`            | `true`                                                                                                                                                    |
| `selectionRangeProvider`          | `true`                                                                                                                                                    |
| `inlayHintProvider`               | `true`                                                                                                                                                    |
| `semanticTokensProvider`          | legend types `function`, `method`, `variable`, `parameter`, `number`, `operator`; modifiers `declaration`, `defaultLibrary`; `range: false`, `full: true` |
| `documentFormattingProvider`      | `true` when the formatter module loads                                                                                                                    |
| `documentRangeFormattingProvider` | `true` when the formatter module loads                                                                                                                    |

If `strudel-formatter` cannot be loaded, both formatting capabilities are omitted and the load error is written to stderr.

### Negotiated capabilities

Added only when the client advertises support:

- `diagnosticProvider` with `interFileDependencies: false` and `workspaceDiagnostics: false`, when the client advertises `textDocument.diagnostic`. Push diagnostics remain the fallback.
- `semanticTokensProvider.range`, and `full: { delta: true }`, when the client advertises semantic-token range and delta support. Full-document tokens remain the fallback.
- `workspaceSymbol/resolve` reveals a withheld exact `location.range` only when the client's `workspace.symbol.resolveSupport.properties` includes `location.range`.

### Deliberately unadvertised

`declarationProvider`, `typeDefinitionProvider`, `implementationProvider`, `documentLinkProvider`, `colorProvider`, `codeLensProvider`, `documentOnTypeFormattingProvider`, `linkedEditingRangeProvider`, `inlineValueProvider`, `monikerProvider` and `diagnosticProvider` without client negotiation. Some of these may be absent from the base result but appear conditionally as described above.

## 3. Request behaviour

| Request                                                     | Notes                                                                                                                                     |
| ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `textDocument/completion`                                   | Position-aware; `.` triggers pattern-method candidates. `completionItem/resolve` enriches only catalog items with a valid, current token. |
| `textDocument/hover`                                        | Database descriptions, examples and inferred types; structured mini-notation hover.                                                       |
| `textDocument/signatureHelp`                                | Triggers `(` and `,`; optional additive `range` property on the active call.                                                              |
| `textDocument/definition`, `references`                     | User symbols; cross-file only through explicit relative `.strudel` imports and verified exports in the bounded scan.                      |
| `textDocument/documentSymbol`, `workspace/symbol`           | Outline and bounded workspace search. `workspaceSymbol/resolve` only reveals a range.                                                     |
| `textDocument/prepareRename`, `rename`                      | Document-scoped user symbols.                                                                                                             |
| `textDocument/codeAction`                                   | Quick fixes for four mini-notation codes, plus two conservative refactorings.                                                             |
| `textDocument/formatting`                                   | Single edit from `strudel-formatter`.                                                                                                     |
| `textDocument/rangeFormatting`                              | Whole-document edit produced from the mapped UTF-16 range.                                                                                |
| `textDocument/foldingRange`, `selectionRange`               | Syntax-derived; incomplete documents receive conservative results.                                                                        |
| `textDocument/inlayHint`                                    | Opt-in type hints; refresh requested when the client advertises `workspace.inlayHint.refreshSupport`.                                     |
| `callHierarchy/prepare`, `incomingCalls`, `outgoingCalls`   | Verified user functions with versioned tokens.                                                                                            |
| `textDocument/semanticTokens/full`, `/range`, `/full/delta` | Full default; range/delta negotiated.                                                                                                     |
| `textDocument/diagnostic`                                   | Full reports when negotiated; `ServerCancelled` on cancellation.                                                                          |

## 4. Diagnostics

Push diagnostics arrive as `textDocument/publishDiagnostics`. Stable codes: `syntax-error`, `unknown-global`, `unknown-pattern-method`, `empty-group`, `unmatched-close`, `mismatched-close` and `empty-step`. Configured severities are `error`, `warning`, `information`, `hint` and `off`.

Syntax errors suppress semantic and mini-notation findings until the document is clean. Unclosed mini-notation groups, trailing operators and unsupported characters stay silent during live edits. See [USER_MANUAL.md](USER_MANUAL.md#14-diagnostic-code-reference).

## 5. Configuration protocol

When the client advertises `workspace.configuration`, the server requests the `strudelLsp` section through `workspace/configuration` and re-queries it on configuration changes. Otherwise the client may send `workspace/didChangeConfiguration` with:

```json
{
  "settings": {
    "strudelLsp": {
      "diagnostics": { "enabled": true, "severity": { "empty-group": "off" } },
      "inlayHints": { "enabled": true }
    }
  }
}
```

Types and defaults are in [NEOVIM.md](NEOVIM.md#3-all-server-configuration-options) and [USER_MANUAL.md](USER_MANUAL.md#8-configuration).

## 6. Workspace folders and cancellation

`workspace/didChangeWorkspaceFolders` updates the roots used by the bounded on-demand scan for workspace symbols, relative import-path completion and cross-file navigation. No watcher or persistent index is created.

Clients may send `$/cancelRequest`. Formatting and analysis handlers check the cancellation token and return no edits when cancelled; pull diagnostics return `ServerCancelled`. Document-version checks prevent edits based on superseded source text.

## 7. Manual probe

A minimal framed `initialize` body:

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "initialize",
  "params": { "processId": null, "rootUri": null, "capabilities": {}, "workspaceFolders": null }
}
```

More complete walkthroughs are in [EXAMPLES.md](EXAMPLES.md#7-checking-the-connection-manually).
