import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { resolve } from 'node:path';

import { PrismaPg } from '@prisma/adapter-pg';

import { MenuType, PrismaClient } from '../generated/prisma/client.js';
import { SEED_MENUS } from './seed-menus';

import type { Menu } from '../generated/prisma/client.js';
import type { SeedMenu } from '../src/types/modules/seed.js';

/**
 * 校验测试库边界，避免重复 Seed 和测试菜单写入误操作开发或生产数据。
 *
 * @returns 显式注入且属于本机独立测试库的连接串
 */
const getTestDatabaseUrl = (): string => {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl || process.env.APP_ENV === 'production' || process.env.NODE_ENV === 'production') {
    throw new Error('Seed 集成验证需要显式注入本机测试库 DATABASE_URL，且禁止在生产环境执行。');
  }

  let url: URL;
  try {
    url = new URL(databaseUrl);
  } catch {
    throw new Error('Seed 集成验证的 DATABASE_URL 格式无效。');
  }
  if (
    !['postgres:', 'postgresql:'].includes(url.protocol) ||
    !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname) ||
    !/(?:^|[_-])(test|ci|e2e)(?:[_-]|$)/i.test(decodeURIComponent(url.pathname.slice(1)))
  ) {
    throw new Error('Seed 集成验证只允许本机且名称包含 test、ci 或 e2e 片段的独立测试库。');
  }
  return databaseUrl;
};

/**
 * 执行真实 Seed，失败时中止验证并保留非零退出码。
 */
const runSeed = (): void => {
  const pnpmCliPath = process.env.npm_execpath;
  if (!pnpmCliPath) {
    throw new Error('请通过 pnpm --filter @repo/database test:seed 执行验证。');
  }
  const result = spawnSync(process.execPath, [pnpmCliPath, 'db:seed'], {
    cwd: resolve(__dirname, '..'),
    stdio: 'inherit',
    windowsHide: true,
  });
  if (result.error || result.status !== 0) {
    throw new Error(`Seed 执行失败，退出码 ${result.status ?? 1}。`);
  }
};

/**
 * 逐项核对完整种子树，防止存在性校验漏掉节点缺失、父子关系或字段错误。
 *
 * @param menuList 测试库中的全部菜单
 * @param seedList 当前层级的种子配置，与 Seed 共用同一数据源
 * @param parentId 当前层级应关联的父菜单主键，根节点为空
 * @returns 所有种子节点主键，用于校验超级管理员权限关联
 */
const verifyMenuTree = (menuList: Menu[], seedList: SeedMenu[], parentId: number | null = null): number[] => {
  return seedList.flatMap((seed) => {
    const matches = menuList.filter((menu) =>
      seed.type === MenuType.BUTTON ? menu.permissionCode === seed.permissionCode : menu.routeName === seed.routeName,
    );
    assert(matches.length === 1, `种子菜单“${seed.name}”必须唯一存在。`);
    const menu = matches[0]!;
    assert.deepEqual(
      {
        parentId: menu.parentId,
        name: menu.name,
        type: menu.type,
        routePath: menu.routePath,
        routeName: menu.routeName,
        component: menu.component,
        icon: menu.icon,
        permissionCode: menu.permissionCode,
        sortOrder: menu.sortOrder,
        isVisible: menu.isVisible,
        isActive: menu.isActive,
      },
      {
        parentId,
        name: seed.name,
        type: seed.type,
        routePath: seed.routePath ?? null,
        routeName: seed.routeName ?? null,
        component: seed.component ?? null,
        icon: seed.icon ?? null,
        permissionCode: seed.permissionCode ?? null,
        sortOrder: seed.sortOrder,
        isVisible: seed.type !== MenuType.BUTTON,
        isActive: true,
      },
      `种子菜单“${seed.name}”的字段或父子关系不正确。`,
    );
    return [menu.id, ...verifyMenuTree(menuList, seed.children ?? [], menu.id)];
  });
};

/**
 * 捕获 RBAC 数据快照，包含主键、密码和创建时间，但忽略 upsert 正常更新的 updatedAt。
 *
 * @param prisma 当前测试库的 Prisma Client
 * @returns 仅用于内存比较的序列化快照；禁止写入日志以免泄漏密码哈希
 */
const readSnapshot = async (prisma: PrismaClient): Promise<string> => {
  return JSON.stringify(
    await Promise.all([
      prisma.user.findMany({ omit: { updatedAt: true }, orderBy: { id: 'asc' } }),
      prisma.role.findMany({ omit: { updatedAt: true }, orderBy: { id: 'asc' } }),
      prisma.menu.findMany({ omit: { updatedAt: true }, orderBy: { id: 'asc' } }),
      prisma.userRole.findMany({ orderBy: [{ userId: 'asc' }, { roleId: 'asc' }] }),
      prisma.roleMenu.findMany({ orderBy: [{ roleId: 'asc' }, { menuId: 'asc' }] }),
    ]),
  );
};

/**
 * 在已迁移的独立测试库执行两次 Seed，并验证字段、关联、幂等性与额外菜单保留。
 */
const main = async (): Promise<void> => {
  const databaseUrl = getTestDatabaseUrl();
  runSeed();
  const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: databaseUrl }) });
  let extraMenuId: number | undefined;

  try {
    const menuIds = verifyMenuTree(await prisma.menu.findMany(), SEED_MENUS);
    const role = await prisma.role.findUniqueOrThrow({ where: { code: 'super_admin' } });
    const admin = await prisma.user.findUniqueOrThrow({ where: { username: 'admin' } });
    assert(role.isActive, '超级管理员角色必须启用。');
    assert(await prisma.userRole.findUnique({ where: { userId_roleId: { userId: admin.id, roleId: role.id } } }));
    const roleMenus = await prisma.roleMenu.findMany({ where: { roleId: role.id } });
    assert(
      menuIds.every((id) => roleMenus.some((relation) => relation.menuId === id)),
      '超级管理员缺少种子权限关联。',
    );

    const extraMenu = await prisma.menu.create({
      data: { name: 'Seed 保留验证', routeName: `seed-test-${randomUUID()}` },
    });
    extraMenuId = extraMenu.id;
    const before = await readSnapshot(prisma);
    runSeed();
    verifyMenuTree(await prisma.menu.findMany(), SEED_MENUS);
    assert(before === (await readSnapshot(prisma)), '重复 Seed 改变了节点、关联、已有密码或额外菜单数据。');
    process.stdout.write('Seed 集成验证通过：完整菜单树、权限关联、幂等性、密码与额外菜单保留。\n');
  } finally {
    try {
      if (extraMenuId !== undefined) {
        await prisma.menu.delete({ where: { id: extraMenuId } });
      }
    } finally {
      await prisma.$disconnect();
    }
  }
};

void main().catch((error: unknown) => {
  process.stderr.write(`Seed 集成验证失败：${error instanceof Error ? error.message : '未知错误'}\n`);
  process.exitCode = 1;
});
