import {
  functionType,
  patternMethodType,
  strudelType,
  UNKNOWN_TYPE,
  type SemanticCatalog,
  type SemanticCatalogEntry,
  type StrudelType,
  type StrudelTypeKind,
} from '../semantic/index.js';

import type { LanguageDatabase, LanguageMetadataRecord } from './types.js';

function returnTypeOf(kind: StrudelTypeKind): StrudelType {
  return kind === 'Function' ? functionType(UNKNOWN_TYPE) : strudelType(kind);
}

function globalEntry(record: LanguageMetadataRecord): SemanticCatalogEntry {
  // Pattern-valued constants such as `saw` and `rand` are signals, not calls.
  const isPatternConstant = record.kind === 'constant' && record.returnType === 'Pattern';
  return {
    kind: isPatternConstant ? 'value' : 'function',
    type: isPatternConstant
      ? strudelType('Pattern')
      : functionType(returnTypeOf(record.returnType)),
    miniNotationArguments: record.miniNotationArguments,
    signatures: record.signatures,
  };
}

function methodEntry(record: LanguageMetadataRecord): SemanticCatalogEntry {
  return {
    kind: 'method',
    type: patternMethodType(returnTypeOf(record.returnType)),
    miniNotationArguments: record.miniNotationArguments,
    signatures: record.signatures,
  };
}

function sampleEntry(record: LanguageMetadataRecord): SemanticCatalogEntry {
  return {
    kind: 'sample',
    type: returnTypeOf(record.returnType),
    miniNotationArguments: record.miniNotationArguments,
  };
}

export function createCatalogFromLanguageDatabase(
  database: LanguageDatabase,
  version?: string,
): SemanticCatalog {
  const snapshot = database.getSnapshot(version);

  return {
    version: snapshot.catalogVersion,
    getGlobal: (name) => {
      const record = database.getGlobalRecord(name, snapshot.version);
      return record === undefined ? undefined : globalEntry(record);
    },
    getMethod: (name, receiverType) => {
      const record = database.getMethodRecord(name, snapshot.version);
      if (record === undefined) {
        return undefined;
      }
      const acceptsReceiver =
        receiverType.kind === 'Pattern' ||
        (record.receiverKinds?.includes(receiverType.kind) ?? false);
      return acceptsReceiver ? methodEntry(record) : undefined;
    },
    getSample: (name) => {
      const record = database.getSampleRecord(name, snapshot.version);
      return record === undefined ? undefined : sampleEntry(record);
    },
  };
}
