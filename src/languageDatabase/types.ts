import type { SemanticSignature, StrudelTypeKind } from '../semantic/index.js';

export type MetadataOrigin = 'generated' | 'manual' | 'runtime';

export type MetadataRecordKind = 'function' | 'member' | 'constant' | 'class' | 'package' | 'value';

export type MetadataScope = 'global' | 'static' | 'instance' | 'inner' | 'unknown';

export interface MetadataSource {
  readonly packageName: string;
  readonly version: string;
  readonly tarball: string;
  readonly integrity: string;
  readonly license: string;
  readonly repository: string;
  readonly role: 'record-source' | 'integrity-input' | 'pattern-method-input';
}

export interface MetadataParameter {
  readonly name?: string;
  readonly types: readonly string[];
  readonly description?: string;
  /** Authoritative JSDoc `@param` optional marker. */
  readonly optional?: boolean;
  /** Authoritative JSDoc `@param` variable-argument marker. */
  readonly rest?: boolean;
}

export interface MetadataReturn {
  readonly types: readonly string[];
  readonly description?: string;
}

/** Provenance tier for a runtime-extracted Pattern method fact. */
export type PatternMethodFactTier = 'inline-widget' | 'plain-variant' | 'runtime-only';

export interface GeneratedSymbolMetadata {
  readonly name: string;
  readonly longName: string;
  readonly kind: MetadataRecordKind;
  readonly scope: MetadataScope;
  readonly memberOf?: string;
  /** True when pinned Strudel source registers the global on `Pattern.prototype`. */
  readonly patternMethod?: boolean;
  /** True when pinned Strudel source registers a non-global record in `strudelScope`. */
  readonly runtimeGlobal?: boolean;
  readonly methodFactTier?: PatternMethodFactTier;
  readonly returnType: StrudelTypeKind;
  readonly description?: string;
  readonly examples: readonly string[];
  readonly parameters: readonly MetadataParameter[];
  readonly returns: readonly MetadataReturn[];
  /** One authoritative signature per JSDoc record; duplicates may form overloads in the database. */
  readonly signatures?: readonly SemanticSignature[];
  readonly synonyms: readonly string[];
  readonly deprecated?: boolean;
  readonly sourceFile?: string;
  readonly sourceLine?: number;
}

export interface GeneratedMetadataSnapshot {
  readonly schemaVersion: 1;
  readonly id: string;
  readonly strudelVersion: string;
  readonly sources: readonly MetadataSource[];
  readonly symbols: readonly GeneratedSymbolMetadata[];
}

export interface ManualSemanticEntry {
  readonly longName: string;
  readonly returnType: StrudelTypeKind;
  readonly miniNotationArguments?: readonly number[];
  readonly signatures?: readonly SemanticSignature[];
  /** Curated deprecation override; `false` clears a stale generated flag. */
  readonly deprecated?: boolean;
  readonly evidence: readonly string[];
}

export interface ManualSemanticSnapshot {
  readonly schemaVersion: 1;
  readonly entries: readonly ManualSemanticEntry[];
}

export interface GeneratedSampleNameSource {
  readonly id: string;
  readonly repo: string;
  readonly commit: string;
  readonly path: string;
  readonly url: string;
  readonly digest: string;
  readonly origin: string;
  readonly licenseNote: string;
  readonly count: number;
}

export interface GeneratedSampleNameEntry {
  readonly name: string;
  readonly origin: string;
  readonly source: string;
}

export interface GeneratedSampleNameSnapshot {
  readonly schemaVersion: 1;
  readonly id: string;
  readonly packages: readonly {
    readonly packageName: string;
    readonly version: string;
    readonly integrity: string;
    readonly license: string;
  }[];
  readonly sources: readonly GeneratedSampleNameSource[];
  readonly names: readonly GeneratedSampleNameEntry[];
}

export interface RuntimeSymbolMetadata {
  readonly name: string;
  readonly kind: 'global' | 'constant' | 'method' | 'sample';
  readonly returnType: StrudelTypeKind;
  readonly miniNotationArguments?: readonly number[];
  readonly description?: string;
  readonly signatures?: readonly SemanticSignature[];
  /** Receiver types this runtime method applies to; defaults to `Pattern`. */
  readonly receiverKinds?: readonly StrudelTypeKind[];
}

export interface LanguageMetadataRecord {
  readonly name: string;
  readonly longName: string;
  readonly origin: MetadataOrigin;
  readonly kind: MetadataRecordKind;
  readonly scope: MetadataScope;
  readonly memberOf?: string;
  readonly returnType: StrudelTypeKind;
  readonly miniNotationArguments?: readonly number[];
  readonly description?: string;
  readonly aliasOf?: string;
  readonly methodFactTier?: PatternMethodFactTier;
  /** True only when the pinned generated snapshot marks the symbol deprecated. */
  readonly deprecated?: true;
  /** Curated signatures. Whole-field precedence over generated signatures. */
  readonly signatures?: readonly SemanticSignature[];
  /** Receiver types declared by runtime facts, outside the generated Pattern catalog. */
  readonly receiverKinds?: readonly StrudelTypeKind[];
  /** Signatures grouped from authoritative generated records; never curated. */
  readonly generatedSignatures?: readonly SemanticSignature[];
  readonly examples: readonly string[];
  readonly parameters: readonly MetadataParameter[];
  readonly returns: readonly MetadataReturn[];
  readonly sourceFile?: string;
  readonly sourceLine?: number;
}

export interface LanguageVersionData {
  readonly generated: GeneratedMetadataSnapshot;
  readonly manual: ManualSemanticSnapshot;
  readonly runtime?: readonly RuntimeSymbolMetadata[];
}

export interface LanguageDatabaseSnapshot extends LanguageVersionData {
  readonly version: string;
  readonly catalogVersion: string;
  readonly runtime: readonly RuntimeSymbolMetadata[];
}

export interface LanguageDatabaseOptions {
  readonly versions?: readonly LanguageVersionData[];
  readonly defaultVersion?: string;
}

export interface LanguageDatabase {
  readonly defaultVersion: string;
  listVersions(): readonly string[];
  getSnapshot(version?: string): LanguageDatabaseSnapshot;
  getGlobalRecord(name: string, version?: string): LanguageMetadataRecord | undefined;
  getMethodRecord(name: string, version?: string): LanguageMetadataRecord | undefined;
  getSampleRecord(name: string, version?: string): LanguageMetadataRecord | undefined;
}
