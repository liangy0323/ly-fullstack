import { createRouter, createWebHistory } from 'vue-router';

import { HOME } from '@/constants';

import { LOGIN_ROUTE } from './modules/auth';
import { NOT_FOUND_ROUTE } from './modules/not-found';
import { WORKSPACE_ROUTES } from './modules/workspace';

import type { RouteRecordRaw } from 'vue-router';

/**
 * 登录独立渲染，业务页和未知地址共享中台外壳。生产服务器需将页面请求回退到 index.html。
 */
const ROUTES: RouteRecordRaw[] = [
  LOGIN_ROUTE,
  {
    path: '/',
    name: 'AdminLayout',
    component: () => import('@/layouts/AdminLayout.vue'),
    redirect: HOME.path,
    children: [...WORKSPACE_ROUTES, NOT_FOUND_ROUTE],
  },
];

const router = createRouter({ history: createWebHistory(), routes: ROUTES });

router.afterEach((to, _from, failure) => {
  if (failure) return;
  const title = to.meta.title;
  document.title = typeof title === 'string' ? `${title} - LY Fullstack` : 'LY Fullstack Admin';
});

export default router;
