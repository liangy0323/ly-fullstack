import { PREFERENCES } from '@/constants';
import { MENU_ROWS } from '@/utils/menu';

import type { Component } from 'vue';
import type { RouteRecordRaw } from 'vue-router';

const PAGES: Partial<Record<string, () => Promise<{ default: Component }>>> = {
  Dashboard: () => import('@/views/dashboard/WorkbenchPage.vue'),
  SystemMenu: () => import('@/views/system/menu/MenuPage.vue'),
};

/**
 * 菜单深度与路由层级独立，跨板块搜索和直接刷新都按路由识别当前板块。
 */
export const WORKSPACE_ROUTES = [
  ...MENU_ROWS.flatMap(({ item, parents }) =>
    item.type === 'MENU' ? [{ page: item, workspace: parents[0]?.name }] : [],
  ),
  { page: PREFERENCES, workspace: undefined },
].map(({ page, workspace }) => ({
  path: page.path,
  name: page.name,
  meta: { title: page.title, workspace },
  component: PAGES[page.name] ?? (() => import('@/views/navigation/PlaceholderPage.vue')),
})) satisfies RouteRecordRaw[];
