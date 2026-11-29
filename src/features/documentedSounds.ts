import type { LanguageDatabase, LanguageDatabaseSnapshot } from '../languageDatabase/index.js';

/** A sound name shown in a pinned official Strudel documentation example. */
export interface DocumentedSound {
  readonly name: string;
  readonly recordName: string;
  readonly sourceFile?: string;
  readonly sourceLine?: number;
}

const CALL_PATTERN_SOURCE = String.raw`(?:(?<![\w.$])(?:s|sound)|\.(?:s|sound))\(\s*(["'])((?:\\.|(?!\1)[^\\])*)\1`;
const ATOM_PATTERN = /[A-Za-z][A-Za-z0-9_#.-]*/g;
const EXCLUDED_NAMES = new Set(['com', 'github', 'http', 'https', 'raw', 'www']);
const cache = new WeakMap<LanguageDatabaseSnapshot, readonly DocumentedSound[]>();

function callPattern(): RegExp {
  return new RegExp(CALL_PATTERN_SOURCE, 'g');
}

/**
 * Extracts sound names from quoted `s(...)` / `sound(...)` arguments in the
 * committed metadata snapshot. These are example facts, not a sample catalog:
 * local maps, imports and runtime registration can add names that do not appear
 * here, and absence from this set never makes a name invalid.
 */
export function listDocumentedSounds(database: LanguageDatabase): readonly DocumentedSound[] {
  const snapshot = database.getSnapshot();
  const cached = cache.get(snapshot);
  if (cached !== undefined) {
    return cached;
  }

  const byName = new Map<string, DocumentedSound>();
  for (const symbol of snapshot.generated.symbols) {
    for (const example of symbol.examples) {
      for (const call of example.matchAll(callPattern())) {
        const body = call[2];
        if (body === undefined) {
          continue;
        }
        for (const atom of body.matchAll(ATOM_PATTERN)) {
          const name = atom[0];
          if (name.length < 2 || EXCLUDED_NAMES.has(name.toLowerCase()) || byName.has(name)) {
            continue;
          }
          byName.set(name, {
            name,
            recordName: symbol.name,
            ...(symbol.sourceFile === undefined ? {} : { sourceFile: symbol.sourceFile }),
            ...(symbol.sourceLine === undefined ? {} : { sourceLine: symbol.sourceLine }),
          });
        }
      }
    }
  }

  const sounds = [...byName.values()].sort((left, right) => left.name.localeCompare(right.name));
  cache.set(snapshot, sounds);
  return sounds;
}
