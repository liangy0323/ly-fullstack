import { resolve } from 'node:path';

import { pluginSass } from '@rsbuild/plugin-sass';
import { pluginVue } from '@rsbuild/plugin-vue';
import AutoImport from 'unplugin-auto-import/rspack';
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers';
import Components from 'unplugin-vue-components/rspack';

import type { RsbuildConfig } from '@rsbuild/core';

/**
 * 开发和生产共用同一套入口、组件解析和主题编译规则。
 */
export const getBaseConfig = (): RsbuildConfig => ({
  source: { entry: { index: './src/main.ts' } },
  html: { title: 'LY Fullstack Admin', template: './index.html' },
  resolve: {
    alias: { '@': resolve('src') },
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
  plugins: [
    pluginVue(),
    pluginSass({
      sassLoaderOptions: {
        // 仅注入编译期变量，避免每个组件重复输出全局样式。
        additionalData: '@use "@/assets/element-plus/index.scss" as lyTheme;',
      },
    }),
  ],
  tools: {
    rspack: {
      plugins: [
        AutoImport({
          imports: ['vue'],
          resolvers: [
            ElementPlusResolver({
              importStyle: 'sass',
            }),
          ],
          dts: 'auto-imports.d.ts',
        }),
        Components({
          // 只自动注册基础组件，业务组件在使用处显式导入。
          dirs: ['src/components/base'],
          resolvers: [
            ElementPlusResolver({
              importStyle: 'sass',
            }),
          ],
          dts: 'components.d.ts',
        }),
      ],
    },
  },
});
