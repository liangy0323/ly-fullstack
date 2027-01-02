import {
  ApartmentOutlined,
  AppstoreOutlined,
  AuditOutlined,
  BookOutlined,
  CloudServerOutlined,
  ControlOutlined,
  DashboardOutlined,
  DatabaseOutlined,
  DesktopOutlined,
  DollarOutlined,
  FileTextOutlined,
  FundOutlined,
  HistoryOutlined,
  ProjectOutlined,
  LayoutOutlined,
  LoginOutlined,
  MonitorOutlined,
  SafetyCertificateOutlined,
  SettingOutlined,
  TeamOutlined,
  UsergroupAddOutlined,
} from '@antdv-next/icons';

import type { Component } from 'vue';

/**
 * 只影响侧栏目录。顶层目录始终作为板块展示。
 */
export type DisplayMode = 'AUTO' | 'GROUP' | 'SUBMENU';

interface Directory {
  type: 'DIRECTORY';
  name: string;
  title: string;
  icon: Component;
  displayMode: DisplayMode;
  children: (Directory | Page)[];
}

interface Page {
  type: 'MENU';
  name: string;
  title: string;
  icon: Component;
  path: string;
  children: Button[];
}

interface Button {
  type: 'BUTTON';
  name: string;
  title: string;
}

/**
 * 预览中目录和页面使用稳定名称，操作节点直接用权限码标识。
 */
export type MenuNode = Directory | Page | Button;

const directory = (
  name: string,
  title: string,
  icon: Component,
  children: Directory['children'],
  displayMode: DisplayMode = 'AUTO',
): Directory => ({ type: 'DIRECTORY', name, title, icon, children, displayMode });

const page = (name: string, title: string, icon: Component, path: string, children: Button[] = []): Page => ({
  type: 'MENU',
  name,
  title,
  icon,
  path,
  children,
});

/**
 * 品牌入口、登录预览和根路径共用的工作台页面。
 */
export const HOME = page('Dashboard', '工作台', LayoutOutlined, '/dashboard');

/**
 * 账户菜单与全局搜索共用的个人入口，独立于当前板块。
 */
export const PREFERENCES = page('Preferences', '偏好设置', ControlOutlined, '/preferences');

/**
 * 仪表盘按工作场景直接挂页面，系统管理展示常规三级结构，运维中心用于验证折叠和深层导航。
 */
export const MOCK_MENUS: Directory[] = [
  directory('Workbench', '仪表盘', DashboardOutlined, [
    HOME,
    page('Overview', '分析看板', FundOutlined, '/overview'),
    page('Sales', '销售看板', DollarOutlined, '/dashboard/sales'),
    page('Projects', '项目协作', ProjectOutlined, '/dashboard/projects'),
  ]),
  directory('System', '系统管理', SettingOutlined, [
    directory('Access', '权限管理', SafetyCertificateOutlined, [
      page('SystemUsers', '用户管理', TeamOutlined, '/system/users', [
        { type: 'BUTTON', name: 'system:user:create', title: '新增用户' },
        { type: 'BUTTON', name: 'system:user:update', title: '编辑用户' },
        { type: 'BUTTON', name: 'system:user:delete', title: '删除用户' },
      ]),
      page('SystemRoles', '角色管理', SafetyCertificateOutlined, '/system/roles'),
      page('SystemMenu', '菜单管理', AppstoreOutlined, '/system/menu'),
      page('SystemDepartments', '部门管理', ApartmentOutlined, '/system/departments'),
    ]),
    directory(
      'Configuration',
      '基础配置',
      ControlOutlined,
      [
        page('Dictionaries', '字典管理', BookOutlined, '/system/dictionaries'),
        page('PublicConfig', '公共配置', SettingOutlined, '/system/config'),
      ],
      'GROUP',
    ),
  ]),
  directory('Operations', '运维中心', CloudServerOutlined, [
    directory('Monitoring', '系统监控', DesktopOutlined, [
      page('MonitorServices', '服务监控', MonitorOutlined, '/monitor/services'),
      page('MonitorOnline', '在线用户', UsergroupAddOutlined, '/monitor/online'),
    ]),
    directory(
      'Audit',
      '日志审计',
      AuditOutlined,
      [
        page('LoginLogs', '登录日志', LoginOutlined, '/logs/login'),
        page('OperationLogs', '操作日志', FileTextOutlined, '/logs/operations'),
        directory('Archive', '历史归档', HistoryOutlined, [
          page('ArchivedLogins', '登录归档', DatabaseOutlined, '/logs/archive/login'),
          page('ArchivedOperations', '操作归档', FileTextOutlined, '/logs/archive/operations'),
        ]),
      ],
      'SUBMENU',
    ),
  ]),
];
