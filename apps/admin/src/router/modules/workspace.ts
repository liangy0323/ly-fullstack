import {
  ApartmentOutlined,
  AppstoreOutlined,
  AuditOutlined,
  ControlOutlined,
  DesktopOutlined,
  FileTextOutlined,
  FundOutlined,
  LayoutOutlined,
  LoginOutlined,
  MonitorOutlined,
  SafetyCertificateOutlined,
  SettingOutlined,
  TeamOutlined,
  UsergroupAddOutlined,
} from '@antdv-next/icons';

import type { Component } from 'vue';
import type { RouteRecordRaw } from 'vue-router';

/**
 * 页面未接入时复用同一占位组件。路径、标题和图标同时供路由、侧栏和搜索使用。
 */
const createPageRoute = (path: string, name: string, title: string, icon: Component) => ({
  path,
  name,
  component: () => import('@/views/navigation/PlaceholderPage.vue'),
  meta: { title, icon },
});

/**
 * 根路径重定向、品牌入口和错误页共用的返回目标。
 */
export const HOME = createPageRoute('/dashboard', 'Dashboard', '工作台', LayoutOutlined);

/**
 * 侧栏顶部无需展开分组即可访问的页面。
 */
export const SHORTCUTS = [HOME, createPageRoute('/overview', 'Overview', '数据概览', FundOutlined)];

/**
 * 分组只影响侧栏展示，只有组内页面注册到路由。
 */
export const GROUPS = [
  {
    section: '管理中心',
    label: '系统管理',
    icon: SettingOutlined,
    items: [
      createPageRoute('/system/users', 'SystemUsers', '用户管理', TeamOutlined),
      createPageRoute('/system/roles', 'SystemRoles', '角色管理', SafetyCertificateOutlined),
      createPageRoute('/system/menu', 'SystemMenu', '菜单管理', AppstoreOutlined),
      createPageRoute('/system/departments', 'SystemDepartments', '部门管理', ApartmentOutlined),
    ],
  },
  {
    section: '运维中心',
    label: '系统监控',
    icon: DesktopOutlined,
    items: [
      createPageRoute('/monitor/services', 'MonitorServices', '服务监控', MonitorOutlined),
      createPageRoute('/monitor/online', 'MonitorOnline', '在线用户', UsergroupAddOutlined),
    ],
  },
  {
    section: '',
    label: '日志审计',
    icon: FileTextOutlined,
    items: [
      createPageRoute('/logs/login', 'LoginLogs', '登录日志', LoginOutlined),
      createPageRoute('/logs/operations', 'OperationLogs', '操作日志', AuditOutlined),
    ],
  },
];

/**
 * 顶栏账号和侧栏底部共用的偏好设置入口。
 */
export const PREFERENCES = createPageRoute('/preferences', 'Preferences', '偏好设置', ControlOutlined);

/**
 * 布局子路由与菜单搜索共用此清单，登录和兜底页面单独注册。
 */
export const WORKSPACE_ROUTES = [
  ...SHORTCUTS,
  ...GROUPS.flatMap((group) => group.items),
  PREFERENCES,
] satisfies RouteRecordRaw[];
