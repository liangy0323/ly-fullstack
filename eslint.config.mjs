import { readFileSync } from 'node:fs';
import { URL } from 'node:url';

import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import vue from 'eslint-plugin-vue';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import vueParser from 'vue-eslint-parser';

// ESLint 不会加载自动导入的类型声明，复用随仓库提交的声明以免手工维护两份名单。
const adminImports = readFileSync(new URL('./apps/admin/auto-imports.d.ts', import.meta.url), 'utf8');
const adminGlobals = Object.fromEntries(
  Array.from(adminImports.matchAll(/^\s*const\s+([\w$]+)\s*:/gm), ([, name]) => [name, 'readonly']),
);

export default defineConfig(
  globalIgnores(['**/dist/**', '**/.turbo/**', '**/coverage/**']),
  js.configs.recommended,
  {
    files: ['**/*.{ts,mts,cts,tsx}', '**/*.vue'],
    extends: [tseslint.configs.recommended],
  },
  vue.configs['flat/essential'],
  {
    files: ['apps/admin/src/**/*.{vue,ts}'],
    languageOptions: { globals: { ...globals.browser, ...adminGlobals } },
  },
  {
    files: ['**/*.vue'],
    languageOptions: {
      parser: vueParser,
      parserOptions: { parser: tseslint.parser },
    },
  },
);
