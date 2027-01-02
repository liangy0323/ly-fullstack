import { theme } from 'antdv-next';

import type { ThemeConfig } from 'antdv-next';

/**
 * 管理端组件与弹层共用的品牌主题。
 */
export const ADMIN_THEME = {
  token: {
    colorPrimary: '#4279FA',
    fontFamily: '"Segoe UI", "Microsoft YaHei UI", "Microsoft YaHei", sans-serif',
  },
} satisfies ThemeConfig;

export const ADMIN_DARK_THEME = {
  algorithm: theme.darkAlgorithm,
  token: {
    ...ADMIN_THEME.token,
    colorBgBase: '#0e1016',
    colorBgContainer: '#1a1e28',
    colorBgElevated: '#202530',
    colorBorder: '#373f50',
    colorText: '#e6eaf4',
    colorTextPlaceholder: '#929db3',
    colorPrimaryText: '#89aeff',
  },
} satisfies ThemeConfig;
