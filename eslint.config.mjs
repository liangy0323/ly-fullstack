import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import vue from 'eslint-plugin-vue';
import tseslint from 'typescript-eslint';
import vueParser from 'vue-eslint-parser';

export default defineConfig(
  globalIgnores(['**/dist/**', '**/.turbo/**', '**/coverage/**']),
  js.configs.recommended,
  {
    files: ['**/*.{ts,mts,cts,tsx}', '**/*.vue'],
    extends: [tseslint.configs.recommended],
  },
  vue.configs['flat/essential'],
  {
    files: ['**/*.vue'],
    languageOptions: {
      parser: vueParser,
      parserOptions: { parser: tseslint.parser },
    },
  },
);
