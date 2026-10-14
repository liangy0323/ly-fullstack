import { MenuType } from '../generated/prisma/client.js';

import type { SeedMenu } from '../src/types/modules/seed.js';

/**
 * 系统管理模块首次初始化的按钮权限
 *
 * 名称用于菜单管理页面展示，权限码同时写入数据库按钮节点并供前端按钮与后端 Guard 使用。
 */
const SYSTEM_PERMISSION_CODES = {
  user: [
    ['查询用户', 'system:user:list'],
    ['新建用户', 'system:user:create'],
    ['修改用户', 'system:user:update'],
    ['删除用户', 'system:user:delete'],
    ['分配角色', 'system:user:assign-role'],
  ],
  role: [
    ['查询角色', 'system:role:list'],
    ['新建角色', 'system:role:create'],
    ['修改角色', 'system:role:update'],
    ['删除角色', 'system:role:delete'],
    ['分配菜单', 'system:role:assign-menu'],
  ],
  menu: [
    ['查询菜单', 'system:menu:list'],
    ['新建菜单', 'system:menu:create'],
    ['修改菜单', 'system:menu:update'],
    ['删除菜单', 'system:menu:delete'],
  ],
  dictionary: [
    ['查询字典', 'system:dictionary:list'],
    ['新建字典', 'system:dictionary:create'],
    ['修改字典', 'system:dictionary:update'],
    ['删除字典', 'system:dictionary:delete'],
    ['查询字典项', 'system:dictionary-item:list'],
    ['新建字典项', 'system:dictionary-item:create'],
    ['修改字典项', 'system:dictionary-item:update'],
    ['删除字典项', 'system:dictionary-item:delete'],
  ],
  config: [
    ['查询公共配置', 'system:config:list'],
    ['新建公共配置', 'system:config:create'],
    ['修改公共配置', 'system:config:update'],
    ['删除公共配置', 'system:config:delete'],
  ],
} as const;

/**
 * 把权限名称与权限码转换为按钮类型的菜单种子配置
 *
 * @param entries 系统管理资源对应的权限名称和三段式权限码
 * @returns 按输入顺序生成并从 1 开始排序的按钮节点
 */
const createPermissionMenus = (entries: readonly (readonly [name: string, permissionCode: string])[]): SeedMenu[] => {
  return entries.map(([name, permissionCode], index) => ({
    name,
    type: MenuType.BUTTON,
    permissionCode,
    sortOrder: index + 1,
  }));
};

/**
 * 首次初始化的完整后台导航和系统管理权限树
 *
 * 页面节点与当前 Admin 静态路由保持一致；按钮节点不进入导航，只承担 RBAC 权限分配。
 */
export const SEED_MENUS: SeedMenu[] = [
  {
    name: '工作台',
    type: MenuType.MENU,
    routeName: 'dashboard',
    routePath: '/dashboard',
    component: 'dashboard/index',
    icon: 'LayoutDashboard',
    sortOrder: 1,
  },
  {
    name: '系统管理',
    type: MenuType.DIRECTORY,
    routeName: 'system',
    routePath: '/system',
    icon: 'Settings',
    sortOrder: 10,
    children: [
      {
        name: '用户管理',
        type: MenuType.MENU,
        routeName: 'system-user',
        routePath: '/system/user',
        component: 'system/user/index',
        sortOrder: 1,
        children: createPermissionMenus(SYSTEM_PERMISSION_CODES.user),
      },
      {
        name: '角色管理',
        type: MenuType.MENU,
        routeName: 'system-role',
        routePath: '/system/role',
        component: 'system/role/index',
        sortOrder: 2,
        children: createPermissionMenus(SYSTEM_PERMISSION_CODES.role),
      },
      {
        name: '菜单管理',
        type: MenuType.MENU,
        routeName: 'system-menu',
        routePath: '/system/menu',
        component: 'system/menu/index',
        sortOrder: 3,
        children: createPermissionMenus(SYSTEM_PERMISSION_CODES.menu),
      },
      {
        name: '字典管理',
        type: MenuType.MENU,
        routeName: 'system-dictionary',
        routePath: '/system/dictionary',
        component: 'system/dictionary/index',
        sortOrder: 4,
        children: createPermissionMenus(SYSTEM_PERMISSION_CODES.dictionary),
      },
      {
        name: '公共配置',
        type: MenuType.MENU,
        routeName: 'system-config',
        routePath: '/system/config',
        component: 'system/config/index',
        sortOrder: 5,
        children: createPermissionMenus(SYSTEM_PERMISSION_CODES.config),
      },
    ],
  },
  {
    name: '组件中心',
    type: MenuType.DIRECTORY,
    routeName: 'component',
    routePath: '/component',
    icon: 'Boxes',
    sortOrder: 20,
    children: [
      {
        name: '图标',
        type: MenuType.MENU,
        routeName: 'component-icon',
        routePath: '/component/icon',
        component: 'component/icon/index',
        sortOrder: 1,
      },
      {
        name: '视频播放器',
        type: MenuType.MENU,
        routeName: 'component-video',
        routePath: '/component/video',
        component: 'component/video/index',
        sortOrder: 2,
      },
    ],
  },
  {
    name: '展示页面',
    type: MenuType.DIRECTORY,
    routeName: 'display',
    routePath: '/display',
    icon: 'PanelsTopLeft',
    sortOrder: 30,
    children: [
      {
        name: '成功页',
        type: MenuType.MENU,
        routeName: 'display-success',
        routePath: '/display/success',
        component: 'display/success/index',
        sortOrder: 1,
      },
      {
        name: '失败页',
        type: MenuType.MENU,
        routeName: 'display-failure',
        routePath: '/display/failure',
        component: 'display/failure/index',
        sortOrder: 2,
      },
      {
        name: '404',
        type: MenuType.MENU,
        routeName: 'display-404',
        routePath: '/display/404',
        component: 'display/404/index',
        sortOrder: 3,
      },
      {
        name: '500',
        type: MenuType.MENU,
        routeName: 'display-500',
        routePath: '/display/500',
        component: 'display/500/index',
        sortOrder: 4,
      },
    ],
  },
];
