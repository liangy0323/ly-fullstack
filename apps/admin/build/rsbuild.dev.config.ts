import { defineConfig, mergeRsbuildConfig } from '@rsbuild/core';

import { apps } from '../../../workspace.config.json';
import { getBaseConfig } from './rsbuild.base.config';

export default defineConfig(() =>
  mergeRsbuildConfig(getBaseConfig(), {
    server: {
      port: apps.web.admin.localPort,
      strictPort: true,
      compress: false,
    },
    dev: {
      hmr: true,
    },
    output: {
      filenameHash: false,
    },
  }),
);
