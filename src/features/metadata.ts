import { isPatternMethod } from '../languageDatabase/index.js';
import type { LanguageDatabase, LanguageMetadataRecord } from '../languageDatabase/index.js';
import type { SemanticSymbol, StrudelType } from '../semantic/index.js';

import type { FeatureContext } from './types.js';

export function formatStrudelType(type: StrudelType): string {
  if (type.returnType === undefined) {
    return type.kind;
  }
  return `${type.kind}<${formatStrudelType(type.returnType)}>`;
}

function sortedRecords(
  names: ReadonlySet<string>,
  lookup: (name: string) => LanguageMetadataRecord | undefined,
): readonly LanguageMetadataRecord[] {
  return [...names]
    .sort((left, right) => left.localeCompare(right))
    .map((name) => lookup(name))
    .filter((record): record is LanguageMetadataRecord => record !== undefined);
}

const globalRecordsCache = new WeakMap<LanguageDatabase, readonly LanguageMetadataRecord[]>();

export function listGlobalRecords(database: LanguageDatabase): readonly LanguageMetadataRecord[] {
  const cached = globalRecordsCache.get(database);
  if (cached !== undefined) {
    return cached;
  }
  const snapshot = database.getSnapshot();
  const names = new Set<string>();

  for (const symbol of snapshot.generated.symbols) {
    if (symbol.scope === 'global') {
      names.add(symbol.name);
    }
    for (const alias of symbol.synonyms) {
      if (database.getGlobalRecord(alias, snapshot.version)?.aliasOf === symbol.longName) {
        names.add(alias);
      }
    }
  }
  for (const entry of snapshot.runtime) {
    if (entry.kind === 'global') {
      names.add(entry.name);
    }
  }

  const records = sortedRecords(names, (name) => database.getGlobalRecord(name, snapshot.version));
  globalRecordsCache.set(database, records);
  return records;
}

const patternMethodRecordsCache = new WeakMap<
  LanguageDatabase,
  readonly LanguageMetadataRecord[]
>();

export function listPatternMethodRecords(
  database: LanguageDatabase,
): readonly LanguageMetadataRecord[] {
  const cached = patternMethodRecordsCache.get(database);
  if (cached !== undefined) {
    return cached;
  }
  const snapshot = database.getSnapshot();
  const names = new Set<string>();

  for (const symbol of snapshot.generated.symbols) {
    if (!isPatternMethod(symbol)) {
      continue;
    }
    names.add(symbol.name);
    for (const alias of symbol.synonyms) {
      if (database.getMethodRecord(alias, snapshot.version)?.aliasOf === symbol.longName) {
        names.add(alias);
      }
    }
  }
  for (const entry of snapshot.runtime) {
    if (entry.kind === 'method') {
      names.add(entry.name);
    }
  }

  // Callers sort only the candidates they use; sorting this full inventory on
  // every completion request is a measurable latency regression.
  const records = [...names]
    .map((name) => database.getMethodRecord(name, snapshot.version))
    .filter((record): record is LanguageMetadataRecord => record !== undefined);
  patternMethodRecordsCache.set(database, records);
  return records;
}

export function listSampleRecords(database: LanguageDatabase): readonly LanguageMetadataRecord[] {
  const snapshot = database.getSnapshot();
  const names = new Set<string>();

  for (const entry of snapshot.runtime) {
    if (entry.kind === 'sample') {
      names.add(entry.name);
    }
  }

  return sortedRecords(names, (name) => database.getSampleRecord(name, snapshot.version));
}

export function metadataRecordForSymbol(
  context: FeatureContext,
  symbol: SemanticSymbol,
): LanguageMetadataRecord | undefined {
  switch (symbol.kind) {
    case 'builtin':
      return context.database.getGlobalRecord(symbol.name);
    case 'method':
      return context.database.getMethodRecord(symbol.name);
    case 'sample':
      return context.database.getSampleRecord(symbol.name);
    default:
      return undefined;
  }
}

const documentationCache = new WeakMap<LanguageMetadataRecord, string | undefined>();

export function recordDocumentation(record: LanguageMetadataRecord): string | undefined {
  if (documentationCache.has(record)) {
    return documentationCache.get(record);
  }
  const sections: string[] = [];

  if (record.deprecated === true) {
    sections.push('**Deprecated**');
  }

  if (record.description !== undefined && record.description !== '') {
    sections.push(record.description);
  }

  if (record.examples.length > 0) {
    sections.push(['Examples:', '```js', ...record.examples, '```'].join('\n'));
  }

  if (record.sourceFile !== undefined) {
    const location =
      record.sourceLine === undefined
        ? record.sourceFile
        : `${record.sourceFile}:${record.sourceLine}`;
    sections.push(`_Source: \`${location}\`_`);
  }

  if (record.methodFactTier === 'inline-widget') {
    sections.push('_Fact: inline visualizer variant_');
  } else if (record.methodFactTier === 'plain-variant') {
    sections.push('_Fact: internal plain-value variant_');
  } else if (record.methodFactTier === 'runtime-only') {
    sections.push('_Fact: runtime-registered method_');
  }

  const documentation = sections.length === 0 ? undefined : sections.join('\n\n');
  documentationCache.set(record, documentation);
  return documentation;
}
