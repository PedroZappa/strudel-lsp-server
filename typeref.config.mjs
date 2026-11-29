import { globSync } from 'node:fs';
import { defineConfig } from 'typeref';

export default defineConfig({
  entryPoints: globSync('dist/src/**/*.d.ts', {
    exclude: ['dist/src/languageDatabase/generated.d.ts'],
  }).sort(),
  out: 'docs/api',
});
