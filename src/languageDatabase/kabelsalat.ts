import type { RuntimeSymbolMetadata } from './types.js';

/**
 * Offline facts for documented Kabelsalat DSL helpers exposed inside Strudel's
 * `K(...)` expression, derived from the pinned `@strudel/core@1.3.0` JSDoc for
 * `Pattern.K` (`pattern.mjs:3788`).
 *
 * These are metadata only: no Kabelsalat or Strudel runtime package is imported
 * or added as a dependency (ADR-201).
 */
export const STRUDEL_KABELSALAT_PROVENANCE = Object.freeze({
  pinnedSources: Object.freeze({
    core: '@strudel/core@1.3.0',
  }),
  kabelsalatDoc: 'pattern.mjs:3788',
  kabelsalatDocsUrl: 'https://kabel.salat.dev/',
});

const SOURCE = `${STRUDEL_KABELSALAT_PROVENANCE.pinnedSources.core} ${STRUDEL_KABELSALAT_PROVENANCE.kabelsalatDoc}`;

export const STRUDEL_KABELSALAT_FACTS: readonly RuntimeSymbolMetadata[] = Object.freeze([
  {
    name: 'S',
    kind: 'global',
    returnType: 'Pattern',
    description:
      'Wraps a Strudel mini-notation string or Pattern expression for use inside ' +
      'Kabelsalat `K(...)` code, for example `S("0 1 2")` or `S(rand.range(0, 0.05))`. ' +
      `Documented in the \`Pattern.K\` JSDoc. _Source: \`${SOURCE}\``,
    signatures: [
      {
        label: 'S(expr: string | Pattern)',
        parameters: [{ label: 'expr: string | Pattern' }],
        source: 'catalog',
        provenance: [SOURCE],
      },
    ],
  },
]);
