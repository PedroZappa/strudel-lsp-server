# Kabelsalat Language Facts

Published `1.8.0` does not include the Kabelsalat `S` helper documented inside Strudel's `K(...)` expression, so plain LSP clients receive an informational `unknown-global` diagnostic for valid `S("0 1 2")` usage (GitHub issue #3). The working tree adds a distinct, provenance-tagged offline fact layer under ADR-201.

## Source and provenance

- Authoritative source: `Pattern.K` JSDoc in pinned `@strudel/core@1.3.0` (`pattern.mjs:3788`), committed in `src/languageDatabase/generated.ts`. It states that complex Strudel expressions can be written inside Kabelsalat code by wrapping them in `S(..)`, with examples `S("0 1 2")` and `S(rand.range(0, 0.05))`.
- Fact module: `src/languageDatabase/kabelsalat.ts` exports `STRUDEL_KABELSALAT_FACTS` and `STRUDEL_KABELSALAT_PROVENANCE`, with each record citing `@strudel/core@1.3.0 pattern.mjs:3788`.
- No Kabelsalat or Strudel runtime source is vendored, imported at runtime or added as a dependency. Behaviour is limited to documented facts; no Kabelsalat evaluation, DSP graph analysis or runtime availability claim is made.

## Effect on LSP features

The `S` global fact is served through the existing completion, hover, signature-help and diagnostic providers without any new capability, trigger character, configuration key, diagnostic code or severity. It does not collide with the Strudel `Pattern.s` method or the Hydra fact layer. Genuinely unknown globals still produce `unknown-global`.

## Verification

- `test/metadata/kabelsalatFacts.test.ts` proves provenance, no `unknown-global` on the issue #3 `K(...)` reproduction, hover and signature help for `S`, and negative collision/unknown-name cases.
- `validation/real-corpus.json` was deliberately regenerated under ADR-201: catalog `strudel-1.3.0:983a9e82`, 1,805 symbols, 2,165 references, 289 unresolved references (down from 292), unchanged parser facts and zero invariant failures.
