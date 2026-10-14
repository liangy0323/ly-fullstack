/**
 * NestJS 服务模板冒烟测试
 *
 * 在系统临时目录运行真实 Plop 生成器，验证文件集、模板变量替换和 workspace 注册结果，并复用已安装的
 * 服务依赖执行类型检查、测试与构建。测试结束后只删除本次创建的目录，不修改真实应用或安装新依赖。
 */

import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { readWorkspaceConfig } from './workspace-config.mjs';

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(scriptDirectory, '..');
const smokeRoot = mkdtempSync(join(tmpdir(), 'ly-fullstack-template-'));
const smokeAppRoot = resolve(smokeRoot, 'apps/smoke-api');
const dependencyRoot = resolve(repoRoot, 'apps/admin-api/node_modules');
const expectedFiles = [
  'env.d.ts',
  'package.json',
  'rstest.config.ts',
  'src/constants/index.ts',
  'src/constants/modules/server.ts',
  'src/main.ts',
  'src/modules/app/app.module.ts',
  'src/modules/health/health.controller.test.ts',
  'src/modules/health/health.controller.ts',
  'src/modules/health/health.module.ts',
  'tsconfig.build.json',
  'tsconfig.json',
  'tsconfig.test.json',
];

/**
 * 运行命令并在失败时保留完整输出。
 */
const runCommand = (command, args, options = {}) => {
  const result = spawnSync(command, args, {
    cwd: repoRoot,
    encoding: 'utf-8',
    windowsHide: true,
    ...options,
  });

  if (result.status !== 0) {
    const output = `${result.error?.message ?? ''}\n${result.stdout ?? ''}${result.stderr ?? ''}`.trim();
    throw new Error(`${command} ${args.join(' ')} 执行失败${output ? `\n${output}` : ''}`);
  }
};

try {
  copyFileSync(resolve(repoRoot, 'workspace.config.json'), resolve(smokeRoot, 'workspace.config.json'));
  copyFileSync(resolve(repoRoot, 'workspace.config.schema.json'), resolve(smokeRoot, 'workspace.config.schema.json'));
  copyFileSync(resolve(repoRoot, 'tsconfig.base.json'), resolve(smokeRoot, 'tsconfig.base.json'));

  const pnpmCliPath = process.env.npm_execpath;
  if (!pnpmCliPath) {
    throw new Error('无法定位当前 pnpm CLI');
  }

  runCommand(
    process.execPath,
    [
      pnpmCliPath,
      'exec',
      'plop',
      'server',
      'smoke-api',
      '3901',
      '--plopfile',
      resolve(repoRoot, 'plopfile.mjs'),
      '--dest',
      smokeRoot,
      '--no-progress',
    ],
    {
      env: {
        ...process.env,
        LY_FULLSTACK_PLOP_SKIP_COMMANDS: '1',
      },
      stdio: 'pipe',
    },
  );

  for (const relativePath of expectedFiles) {
    const filePath = resolve(smokeAppRoot, relativePath);
    if (!existsSync(filePath)) {
      throw new Error(`服务模板缺少生成文件：${relativePath}`);
    }

    const content = readFileSync(filePath, 'utf-8');
    if (content.includes('{{') || content.includes('}}')) {
      throw new Error(`服务模板仍包含未替换变量：${relativePath}`);
    }
  }

  runCommand(
    process.execPath,
    [pnpmCliPath, 'exec', 'prettier', '--write', smokeAppRoot, '--config', resolve(repoRoot, '.prettierrc')],
    { stdio: 'pipe' },
  );

  const config = readWorkspaceConfig(smokeRoot);
  const generatedApp = config.apps.server['smoke-api'];
  if (generatedApp?.packageName !== '@repo/smoke-api' || generatedApp.localPort !== 3901) {
    throw new Error('服务生成器没有正确更新 workspace.config.json');
  }

  const manifest = JSON.parse(readFileSync(resolve(smokeAppRoot, 'package.json'), 'utf-8'));
  for (const dependency of Object.keys({ ...manifest.dependencies, ...manifest.devDependencies })) {
    if (!existsSync(resolve(dependencyRoot, dependency, 'package.json'))) {
      throw new Error(`服务模板依赖 ${dependency} 尚未安装，无法验证生成结果。`);
    }
  }

  // 临时服务保持真实目录结构，链接只用于复用已安装依赖；结束时清理链接，不删除其目标。
  symlinkSync(dependencyRoot, resolve(smokeAppRoot, 'node_modules'), process.platform === 'win32' ? 'junction' : 'dir');
  mkdirSync(resolve(smokeRoot, 'packages'));
  symlinkSync(
    resolve(repoRoot, 'packages/shared'),
    resolve(smokeRoot, 'packages/shared'),
    process.platform === 'win32' ? 'junction' : 'dir',
  );
  runCommand(process.execPath, [pnpmCliPath, '--filter', '@repo/shared', 'build'], { stdio: 'pipe' });

  const tscPath = resolve(dependencyRoot, 'typescript/bin/tsc');
  for (const tsconfig of ['tsconfig.json', 'tsconfig.test.json']) {
    runCommand(process.execPath, [tscPath, '--noEmit', '-p', tsconfig], { cwd: smokeAppRoot });
  }
  runCommand(process.execPath, [resolve(dependencyRoot, '@rstest/core/bin/rstest.js'), 'run'], { cwd: smokeAppRoot });
  runCommand(process.execPath, [tscPath, '-p', 'tsconfig.build.json'], { cwd: smokeAppRoot });
  if (!existsSync(resolve(smokeAppRoot, 'dist/main.js'))) {
    throw new Error('服务模板构建未生成 dist/main.js。');
  }

  process.stdout.write('NestJS 服务模板文件、依赖、类型、测试与构建验证通过。\n');
} finally {
  rmSync(smokeRoot, { force: true, recursive: true });
}
