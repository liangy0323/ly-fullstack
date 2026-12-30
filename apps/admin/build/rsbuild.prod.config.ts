import { defineConfig, mergeRsbuildConfig } from '@rsbuild/core';

import { getBaseConfig } from './rsbuild.base.config';

/**
 * 测试和生产构建按依赖拆包，让业务变更不影响框架和 UI 库的浏览器缓存。
 */
export default defineConfig(() =>
  mergeRsbuildConfig(getBaseConfig(), {
    output: {
      filename: { js: '[name]-[contenthash:8].js', css: '[name]-[contenthash:8].css' },
      polyfill: 'off',
    },
    performance: {
      chunkSplit: {
        strategy: 'custom',
        splitChunks: {
          chunks: 'all',
          cacheGroups: {
            framework: {
              name: 'lib/framework',
              test: /[\\/]node_modules[\\/](vue|@vue)[\\/]/,
              priority: 40,
              enforce: true,
            },
            elementPlus: {
              name: 'lib/element-plus',
              test: /[\\/]node_modules[\\/](element-plus|@element-plus)[\\/]/,
              priority: 30,
              enforce: true,
            },
          },
        },
      },
    },
  }),
);
