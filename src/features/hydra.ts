import {
  findHydraChainFact,
  findHydraGlobalFact,
  type HydraFact,
} from '../languageDatabase/index.js';
import { resolveReference, type SemanticRange, type SemanticReference } from '../semantic/index.js';

import type { FeatureContext } from './types.js';

export type HydraCallForm = 'bare' | 'member';

export interface HydraNameOccurrence {
  readonly fact: HydraFact;
  readonly range: SemanticRange;
}

/** A member form is a name preceded by `.` (ignoring whitespace). */
function callFormAt(context: FeatureContext, startOffset: number): HydraCallForm {
  let cursor = startOffset - 1;
  while (cursor >= 0 && /\s/.test(context.text[cursor] ?? '')) {
    cursor -= 1;
  }
  return cursor >= 0 && context.text[cursor] === '.' ? 'member' : 'bare';
}

export function hydraFactForName(name: string, form: HydraCallForm): HydraFact | undefined {
  return form === 'member' ? findHydraChainFact(name) : findHydraGlobalFact(name);
}

/**
 * Resolve a semantic reference by call form. Bare names use Hydra global facts;
 * member names use Hydra chain facts. An unknown name is never guessed from the
 * other namespace.
 */
export function hydraFactForReference(
  context: FeatureContext,
  reference: SemanticReference,
): HydraFact | undefined {
  return hydraFactForName(reference.name, callFormAt(context, reference.range.startOffset));
}

/** Resolve the Hydra fact under the cursor, if the cursor is on a known name token. */
export function hydraFactAtOffset(
  context: FeatureContext,
  offset: number,
): HydraNameOccurrence | undefined {
  let best: SemanticReference | undefined;
  for (const reference of context.semantic.references) {
    if (offset < reference.range.startOffset || offset >= reference.range.endOffset) {
      continue;
    }
    if (
      best === undefined ||
      reference.range.endOffset - reference.range.startOffset <
        best.range.endOffset - best.range.startOffset
    ) {
      best = reference;
    }
  }
  if (best === undefined) {
    return undefined;
  }
  const form = callFormAt(context, best.range.startOffset);
  if (best.resolvedSymbolId !== undefined) {
    const symbol = resolveReference(context.semantic, best);
    if (symbol !== undefined) {
      // A user-declared name keeps its own documentation.
      if (!['builtin', 'method', 'sample'].includes(symbol.kind)) {
        return undefined;
      }
      // A member reference resolved against a Strudel Pattern receiver keeps
      // that meaning; bare names still follow the Hydra rule (ADR-157).
      if (form === 'member') {
        return undefined;
      }
    }
  }
  const fact = hydraFactForName(best.name, form);
  return fact === undefined ? undefined : { fact, range: best.range };
}
