import { MOCK_MENUS } from '@/constants';

import type { MenuNode } from '@/constants';

interface MenuRow {
  item: MenuNode;
  parents: MenuNode[];
  depth: number;
}

// 保留祖先链，搜索、侧栏和预览表都能沿同一路径展开，缩进不决定实际层数。
function collectRows(items: MenuNode[], parents: MenuNode[] = []): MenuRow[] {
  return items.flatMap((item) => {
    const row = { item, parents, depth: parents.length + 1 };
    return item.type === 'BUTTON' ? [row] : [row, ...collectRows(item.children, [...parents, item])];
  });
}

/**
 * 菜单管理包含操作权限，导航仅取有页面的板块。
 */
export const MENU_ROWS = collectRows(MOCK_MENUS);

/**
 * 按菜单顺序选取板块的第一个页面作为顶栏入口。
 */
export const WORKSPACES = MOCK_MENUS.flatMap((root) => {
  const rows = MENU_ROWS.filter(({ parents, item }) => parents[0] === root && item.type !== 'BUTTON');
  const first = rows.find(({ item }) => item.type === 'MENU')?.item;
  return first?.type === 'MENU' ? [{ root, rows, path: first.path }] : [];
});
