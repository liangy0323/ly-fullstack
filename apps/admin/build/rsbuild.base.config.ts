import { resolve } from 'node:path';

import { AntdvNextResolver } from '@antdv-next/auto-import-resolver';
import { pluginSass } from '@rsbuild/plugin-sass';
import { pluginVue } from '@rsbuild/plugin-vue';
import AutoImport from 'unplugin-auto-import/rspack';
import Components from 'unplugin-vue-components/rspack';

import type { RsbuildConfig } from '@rsbuild/core';

/**
 * 开发和生产共用同一套入口、组件解析和样式编译规则。
 */
export const getBaseConfig = (): RsbuildConfig => ({
  source: {
    entry: {
      index: './src/main.ts',
    },
  },

  html: {
    title: 'LY Fullstack Admin',
    template: './index.html',
  },

  resolve: {
    alias: {
      '@': resolve('src'),
    },
    extensions: ['.vue', '.ts', '.js', '.mjs'],
  },

  output: {
    distPath: {
      js: 'js',
      jsAsync: 'js',
      css: 'css',
      cssAsync: 'css',
      font: 'font',
      image: 'images',
    },
  },

  plugins: [pluginVue(), pluginSass()],

  tools: {
    rspack: {
      plugins: [
        AutoImport({
          imports: ['vue'],
          dts: 'auto-imports.d.ts',
        }),
        Components({
          /**
           * 只自动注册基础组件，业务组件在使用处显式导入
           */
          dirs: ['src/components/base'],
          resolvers: [AntdvNextResolver({ resolveIcons: true })],
          dts: 'components.d.ts',
        }),
      ],
    },
  },
});
