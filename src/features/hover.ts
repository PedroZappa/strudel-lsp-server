import {
  hydraFormLabel,
  hydraProvenanceNote,
  hydraSignatureLabel,
} from '../languageDatabase/index.js';
import { miniNotationAstNodes } from '../miniNotation/index.js';
import { findReferenceAt, findSymbolAt, resolveReference } from '../semantic/index.js';

import { hydraFactAtOffset, type HydraNameOccurrence } from './hydra.js';
import { formatStrudelType, metadataRecordForSymbol, recordDocumentation } from './metadata.js';
import {
  provideMiniNotationStepHover,
  scaleMethodArguments,
  stepContextAt,
} from './miniNotationCandidates.js';
import type { FeatureContext, HoverResult } from './types.js';

function symbolLabel(kind: string): string {
  switch (kind) {
    case 'builtin':
      return 'Strudel global';
    case 'method':
      return 'Pattern method';
    case 'sample':
      return 'Sample';
    case 'function':
      return 'Function';
    case 'parameter':
      return 'Parameter';
    case 'import':
      return 'Import';
    case 'activePattern':
      return 'Active pattern marker';
    default:
      return 'Variable';
  }
}

function provideMiniNotationHover(
  context: FeatureContext,
  offset: number,
): HoverResult | undefined {
  const argumentsToCheck = [
    ...context.semantic.miniNotationArguments,
    ...scaleMethodArguments(context),
  ];
  for (const argument of argumentsToCheck) {
    const analysis = argument.analysis;
    if (
      analysis === undefined ||
      offset < argument.range.startOffset ||
      offset >= argument.range.endOffset
    ) {
      continue;
    }

    const node = miniNotationAstNodes(analysis.ast.root)
      .filter(
        (candidate) =>
          candidate.kind !== 'sequence' &&
          offset >= candidate.range.startOffset &&
          offset < candidate.range.endOffset,
      )
      .sort(
        (left, right) =>
          left.range.endOffset -
          left.range.startOffset -
          (right.range.endOffset - right.range.startOffset),
      )[0];
    const token = analysis.tokens.find(
      (candidate) =>
        candidate.kind !== 'whitespace' &&
        offset >= candidate.range.startOffset &&
        offset < candidate.range.endOffset,
    );
    const nodeLength =
      node === undefined ? Number.POSITIVE_INFINITY : node.range.endOffset - node.range.startOffset;
    const tokenLength =
      token === undefined
        ? Number.POSITIVE_INFINITY
        : token.range.endOffset - token.range.startOffset;
    const target = nodeLength <= tokenLength ? node : token;
    if (target === undefined) {
      continue;
    }
    const label =
      token !== undefined && tokenLength < nodeLength
        ? token.kind
        : (node?.operator ?? node?.kind ?? token?.kind);

    const step = stepContextAt(context, analysis, offset, false);
    if (
      step?.token.range.startOffset === target.range.startOffset &&
      step.token.range.endOffset === target.range.endOffset
    ) {
      const enriched = provideMiniNotationStepHover(context, argument, step);
      if (enriched !== undefined) {
        return enriched;
      }
    }

    return {
      range: target.range,
      contents: [
        `\`${target.text}\` — mini notation ${label}`,
        target.description,
        `_Owner: ${argument.ownerName}_`,
      ].join('\n\n'),
    };
  }

  return undefined;
}

function hydraHover(occurrence: HydraNameOccurrence): HoverResult {
  const { fact, range } = occurrence;
  const sections = [`**${fact.name}** — ${hydraFormLabel(fact.form)}`];
  if (fact.form !== 'output-source') {
    sections.push(`Signature: \`${hydraSignatureLabel(fact)}\``);
  }
  sections.push(fact.description);
  if (fact.parameters.length > 0) {
    sections.push(
      [
        'Parameters:',
        ...fact.parameters.map((parameter) =>
          parameter.default === undefined
            ? `- \`${parameter.name}\``
            : `- \`${parameter.name}\` — default \`${parameter.default}\``,
        ),
      ].join('\n'),
    );
  }
  sections.push(hydraProvenanceNote(fact));
  return { range, contents: sections.join('\n\n') };
}

export function provideHover(context: FeatureContext, offset: number): HoverResult | undefined {
  const declared = findSymbolAt(context.semantic, offset);
  if (declared === undefined) {
    const hydra = hydraFactAtOffset(context, offset);
    if (hydra !== undefined) {
      return hydraHover(hydra);
    }
  }
  const reference = declared === undefined ? findReferenceAt(context.semantic, offset) : undefined;
  if (declared === undefined && reference === undefined) {
    return provideMiniNotationHover(context, offset);
  }
  const symbol =
    declared ??
    (reference === undefined ? undefined : resolveReference(context.semantic, reference));
  const range = declared?.declaration ?? reference?.range;

  if (symbol === undefined || range === undefined) {
    return undefined;
  }

  // Curated sample-name facts also create builtin sample symbols for mini-notation
  // steps. Keep mini-notation hover authoritative there so literal `samples({...})`
  // keys and documented examples still take precedence over the catalog spelling.
  if (symbol.kind === 'sample') {
    const mini = provideMiniNotationHover(context, offset);
    if (mini !== undefined) {
      return mini;
    }
  }

  const sections = [
    `**${symbol.name}** — ${symbolLabel(symbol.kind)}`,
    `Type: \`${formatStrudelType(symbol.type)}\``,
  ];
  if (symbol.kind === 'activePattern') {
    sections.push(
      "Static syntax: `$:` transpiles to `.p('$')` on the following pattern expression. No playback or scheduler state is inferred.",
    );
  }
  const record = metadataRecordForSymbol(context, symbol);
  const documentation = record === undefined ? undefined : recordDocumentation(record);
  if (documentation !== undefined) {
    sections.push(documentation);
  }

  return { range, contents: sections.join('\n\n') };
}
