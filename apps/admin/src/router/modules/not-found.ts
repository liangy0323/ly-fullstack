import type { RouteRecordRaw } from 'vue-router';

/**
 * 保留未匹配地址，方便核对失效链接。
 */
export const NOT_FOUND_ROUTE = {
  path: '/:pathMatch(.*)*',
  name: 'NotFound',
  component: () => import('@/views/error/NotFoundPage.vue'),
  meta: { title: '页面不存在' },
} satisfies RouteRecordRaw;
