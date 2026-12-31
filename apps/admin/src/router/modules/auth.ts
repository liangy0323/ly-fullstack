import type { RouteRecordRaw } from 'vue-router';

/**
 * 登录入口独立于控制台，当前尚未启用会话守卫。
 */
export const LOGIN_ROUTE = {
  path: '/login',
  name: 'Login',
  component: () => import('@/views/auth/LoginPage.vue'),
  meta: { title: '登录', public: true },
} satisfies RouteRecordRaw;
