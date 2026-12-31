import { reactive } from 'vue';

import type { DisplayMode, MenuNode } from '@/constants';

type Directory = Extract<MenuNode, { type: 'DIRECTORY' }>;

// 跨页面保留本次试用的展示方式，刷新即清空，避免修改原始菜单和路由。
const overrides = reactive(new Map<string, DisplayMode>());

/**
 * 侧栏与预览表共用同一套展示规则。根目录单独由顶栏渲染。
 */
export function useMenuPreview() {
  const getMode = (item: Directory) => overrides.get(item.name) ?? item.displayMode;
  const isGroup = (item: Directory, depth: number) => {
    const mode = getMode(item);
    return mode === 'GROUP' || (mode === 'AUTO' && depth === 2);
  };
  const setMode = (item: Directory, mode: DisplayMode) => {
    if (mode === item.displayMode) overrides.delete(item.name);
    else overrides.set(item.name, mode);
  };
  return { getMode, isGroup, setMode, hasChanges: computed(() => overrides.size > 0), reset: () => overrides.clear() };
}
