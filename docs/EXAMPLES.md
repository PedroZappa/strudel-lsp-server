# Worked Examples

These examples show what the language server actually returns. They are written for the published `1.2.0` behaviour. Use them to check your editor setup or to learn how the conservative diagnostics and formatting work in practice.

For setup instructions, see [USER_MANUAL.md](USER_MANUAL.md). For exact contracts, see [LSP_FEATURES.md](LSP_FEATURES.md).

## 1. A first pattern

Create `pattern.strudel`:

<!-- prettier-ignore -->
```js
$: s("bd sd [~ bd] sd,hh*6").gain(0.7)
```

With the file open in a configured editor:

- Hover `s` to see its documented description and examples from the pinned Strudel snapshot.
- Type `s.` after a pattern expression to get Pattern-method completion; completion resolution adds signatures and documentation.
- Trigger signature help inside `.gain(` to see the active parameter.
- Hover a mini-notation operator such as `*` to see its structured description.
- The `$:` label is reported as an active-pattern marker without claiming playback state.

The server does not play the pattern or connect to a Strudel REPL. All results come from source text and pinned metadata.

## 2. Conservative diagnostics

<!-- prettier-ignore -->
```js
s("[]")
```

`[]` is an empty mini-notation group. The server reports `empty-group` with an exact range and offers a "Remove empty mini-notation group" quick fix.

<!-- prettier-ignore -->
```js
s("[bd>")
```

The mismatched closer produces `mismatched-close` with a "Replace with ']'" fix.

<!-- prettier-ignore -->
```js
s("bd sd [")
```

This is intentionally **silent**. An unclosed group is normal while you are still typing, so no speculative diagnostic is emitted mid-edit.

<!-- prettier-ignore -->
```js
unknownFn()
```

An unresolved call produces an informational `unknown-global` diagnostic, not an error, because Strudel can inject globals at runtime.

## 3. Formatting

Start with inconsistent indentation:

```text
function f() {
    return s("bd").gain(1)
  }
```

Whole-document formatting produces:

```text
function f() {
  return s("bd").gain(1)
}
```

Formatting is delegated to `strudel-formatter@0.3.1` (published in `1.9.4`, ADR-204/205; `1.8.0` used `0.2.0`). The client's `tabSize` and `insertSpaces` decide whether the indent is spaces or tabs. A range-formatting request maps the selected UTF-16 range and returns a valid whole-document edit; a narrower edit is not claimed yet. Empty, already formatted and incomplete documents produce no edits.

## 4. Multi-file navigation

`main.strudel`:

<!-- prettier-ignore -->
```js
import { kick } from "./drums.strudel";

$: kick.gain(0.8)
```

`drums.strudel`:

<!-- prettier-ignore -->
```js
export const kick = s("bd")
```

Open a workspace root containing both files. While the cursor is inside the quoted import specifier, relative `.strudel` completion suggests `./drums.strudel`. Go to definition on `kick` in `main.strudel` resolves the exported declaration in `drums.strudel`, and references include verified uses of that same import.

If the import is absolute, a URL, missing the `.strudel` suffix or the exported name no longer matches, the server deliberately does not invent a cross-file target.

## 5. Configuration

A client that advertises `workspace.configuration` can send:

```json
{
  "diagnostics": {
    "enabled": true,
    "severity": {
      "unknown-global": "information",
      "empty-group": "off"
    }
  },
  "inlayHints": {
    "enabled": true
  }
}
```

In this example `unknown-global` keeps the informational level, `empty-group` diagnostics are suppressed, and type inlay hints are enabled for resolved symbols with known Strudel types. Quick fixes derived from a suppressed diagnostic disappear with it. Defaults apply when a value is omitted or invalid.

## 6. Live coding with partial input

<!-- prettier-ignore -->
```js
$: note("c3 e3 g3").gain(
```

While the call is incomplete, the server suppresses speculative semantic findings. When you finish the expression, diagnostics, hover and completion regain full context. This behaviour is deliberate: a temporary malformed state during a performance must not produce a cascade of warnings or disruptive edits.

## 7. Checking the connection manually

Send these LSP messages to `strudel-lsp-server` over stdio (each framed with `Content-Length`):

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "initialize",
  "params": { "processId": null, "rootUri": null, "capabilities": {}, "workspaceFolders": null }
}
```

```json
{ "jsonrpc": "2.0", "method": "initialized", "params": {} }
```

A successful `initialize` result includes `documentFormattingProvider`, `documentRangeFormattingProvider`, completion, hover, definition, references, document and workspace symbols, rename, semantic tokens, code actions, folding, selection ranges, inlay hints, call hierarchy and document highlight. End with `shutdown` and `exit`.
