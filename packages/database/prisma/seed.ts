import { PrismaPg } from '@prisma/adapter-pg';
import { hash } from 'bcryptjs';

import { MenuType, PrismaClient } from '../generated/prisma/client.js';

import { SEED_MENUS } from './seed-menus';

import type { SeedMenu } from '../src/types/modules/seed.js';

/**
 * 递归幂等写入菜单树
 *
 * 页面和目录按 `routeName` 更新，按钮按 `permissionCode` 更新。脚本不会删除数据库中额外创建的菜单，
 * 避免重复执行 Setup 时误删用户数据。
 *
 * @param prisma 已连接目标 PostgreSQL 的 Prisma Client
 * @param menus 当前层级需要写入的菜单配置
 * @param parentId 当前层级的父菜单主键，根节点为空
 * @returns 当前层级及全部后代节点的数据库主键
 */
const upsertMenus = async (
  prisma: PrismaClient,
  menus: SeedMenu[],
  parentId: number | null = null,
): Promise<number[]> => {
  const menuIds: number[] = [];

  for (const menu of menus) {
    const uniqueWhere =
      menu.type === MenuType.BUTTON ? { permissionCode: menu.permissionCode } : { routeName: menu.routeName };
    const data = {
      parentId,
      name: menu.name,
      type: menu.type,
      routePath: menu.routePath ?? null,
      routeName: menu.routeName ?? null,
      component: menu.component ?? null,
      icon: menu.icon ?? null,
      permissionCode: menu.permissionCode ?? null,
      sortOrder: menu.sortOrder,
      isVisible: menu.type !== MenuType.BUTTON,
      isActive: true,
    };
    const savedMenu = await prisma.menu.upsert({
      where: uniqueWhere,
      create: data,
      update: data,
    });

    menuIds.push(savedMenu.id);

    if (menu.children?.length) {
      menuIds.push(...(await upsertMenus(prisma, menu.children, savedMenu.id)));
    }
  }

  return menuIds;
};

/**
 * 初始化 RBAC 超级管理员、菜单和关联关系
 *
 * 首次创建 `admin` 时使用 Setup 通过进程环境提供的用户自定义密码；重复执行不会覆盖已有管理员密码。
 * 所有写入均采用 upsert 或跳过重复关联，保证 `pnpm setup` 可以安全重复执行。
 */
const main = async (): Promise<void> => {
  const databaseUrl = process.env.DATABASE_URL;
  const initialPassword = process.env.ADMIN_INITIAL_PASSWORD;

  if (!databaseUrl) {
    throw new Error('执行种子数据前必须提供 DATABASE_URL。');
  }

  const adapter = new PrismaPg({ connectionString: databaseUrl });
  const prisma = new PrismaClient({ adapter });

  try {
    const role = await prisma.role.upsert({
      where: { code: 'super_admin' },
      create: {
        name: '超级管理员',
        code: 'super_admin',
        description: '系统内置角色，拥有全部菜单与操作权限。',
      },
      update: {
        name: '超级管理员',
        description: '系统内置角色，拥有全部菜单与操作权限。',
        isActive: true,
      },
    });

    const existingAdmin = await prisma.user.findUnique({ where: { username: 'admin' } });

    if (!existingAdmin && !initialPassword) {
      throw new Error('首次初始化必须提供 ADMIN_INITIAL_PASSWORD。');
    }

    const admin =
      existingAdmin ??
      (await prisma.user.create({
        data: {
          username: 'admin',
          passwordHash: await hash(initialPassword as string, 12),
          displayName: '管理员',
        },
      }));
    const menuIds = await upsertMenus(prisma, SEED_MENUS);

    await prisma.userRole.upsert({
      where: { userId_roleId: { userId: admin.id, roleId: role.id } },
      create: { userId: admin.id, roleId: role.id },
      update: {},
    });
    await prisma.roleMenu.createMany({
      data: menuIds.map((menuId) => ({ roleId: role.id, menuId })),
      skipDuplicates: true,
    });

    process.stdout.write(`RBAC 种子数据已就绪：admin、超级管理员角色、${menuIds.length} 个菜单与权限节点。\n`);
  } finally {
    await prisma.$disconnect();
  }
};

/**
 * 执行 RBAC 种子入口并把失败原因写入标准错误流
 *
 * 顶层不直接退出进程，统一设置非零退出码，使 Prisma CLI 能完成自身的输出与资源回收。
 */
void main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  process.stderr.write(`RBAC 种子数据初始化失败：${message}\n`);
  process.exitCode = 1;
});
