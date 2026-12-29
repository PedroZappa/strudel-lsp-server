# Formatting Guide

Formatting behaviour is delegated to `strudel-formatter@0.3.1` (published in `1.9.4`, ADR-204/205; `1.8.0` used `0.2.0`, `1.2.0`–`1.7.0` used `0.1.0`). The server owns only the LSP boundary: option mapping, edit conversion, version checks, cancellation and error handling. It contains no formatting rules of its own.

For user setup, see [USER_MANUAL.md](USER_MANUAL.md#7-formatting). For the exact contract, see [LSP_FEATURES.md](LSP_FEATURES.md#formatting-policy).

## 1. What the server sends to the formatter

| Client input                                   | Formatter option | Default                                                  |
| ---------------------------------------------- | ---------------- | -------------------------------------------------------- |
| `textDocument/formatting.options.tabSize`      | `tabWidth`       | `2` when missing, invalid or outside 1–8                 |
| `textDocument/formatting.options.insertSpaces` | `useTabs`        | `false` when `insertSpaces` is `false`; otherwise spaces |

No other formatter option is exposed. There is no custom formatting setting, formatting profile, quote-style option or configuration file. Editor-specific defaults stay in the editor via standard LSP formatting options.

## 2. Whole-document formatting

`textDocument/formatting` calls `createFormatter(config).format(source, config)` and returns the single edit from `fullDocumentEdit(source, result)`.

Before:

```text
function f() {
    return s("bd").gain(1)
  }
```

After:

```text
function f() {
  return s("bd").gain(1)
}
```

Comments and mini-notation content are preserved:

<!-- prettier-ignore -->
```js
// keep this comment
$: note("c3 [e3 g3]*2 ~ e5:4").gain(0.7)
```

The formatter does not rewrite strings, template contents, comments or mini-notation steps. CRLF line endings and non-ASCII offsets are preserved through the formatter's UTF-16 adapter.

## 3. Range formatting

`textDocument/rangeFormatting` maps the requested LSP range with `rangeToSourceRange(source, range)`, calls `formatter.formatRange(source, sourceRange, config)` and returns a narrow `TextEdit` covering only the changed span (ADR-196).

The formatter preserves every region outside its safe range, and the server narrows its result to the minimal UTF-16 diff between source and formatted text. Untouched prefix and suffix text is never rewritten, so cursor position and undo granularity are disturbed only where text actually changed. Surrogate pairs are never split. If the formatter marks the range unsafe, no edit is returned.

## 4. When no edit is returned

- The formatter reports `changed: false` — the document is already formatted.
- The document is empty, incomplete or malformed and the formatter preserves it.
- The requested range cannot be formatted safely.
- The formatter module fails to load. In that case the server does not advertise `documentFormattingProvider` or `documentRangeFormattingProvider`.
- A `FormatterConfigError`, `FormatterParserError` or `FormatterInternalError` occurs: the error is logged through the LSP console and no edit is returned.

Formatter diagnostics are informational and never replace language-server diagnostics.

## 5. Version, cancellation and concurrency

The transport awaits pending document analysis, checks the document version and cancellation token before formatting, and returns no edits if the document changed or the request was cancelled. Concurrent requests are independent: each call uses its own formatter instance and the result is mapped back to the current source text.

## 6. Live coding advice

- Avoid enabling format-on-save if you rely on intentionally compact one-line patterns while performing; the formatter may expand them.
- Review the first diff after upgrading from `1.1.x`, because formatting output changes from indentation-only edits to formatter-backed edits.
- If a format request appears to do nothing, check that the input is complete and that the client received the formatting capability from `initialize`. Capture the client LSP trace or server stderr rather than raw stdout.
