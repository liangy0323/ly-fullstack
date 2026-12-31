import { useRoute } from 'vue-router';

import { useMenuPreview } from '@/composables/useMenuPreview';
import { WORKSPACES } from '@/utils/menu';

import type { Ref } from 'vue';

/**
 * 窄栏直接列出全部页面。展开后仅可折叠目录增加缩进，避免深层菜单挤掉文字。
 */
export function useSidebar(collapsed: Ref<boolean>) {
  const route = useRoute();
  const { isGroup } = useMenuPreview();
  const closed = reactive(new Set<string>());
  const workspace = computed(() => WORKSPACES.find(({ root }) => root.name === route.meta.workspace) ?? WORKSPACES[0]);
  const rows = computed(() =>
    workspace.value.rows.flatMap(({ item, depth, parents }) => {
      if (collapsed.value && item.type !== 'MENU') return [];
      const folders = parents.filter((parent, i) => i > 0 && parent.type === 'DIRECTORY' && !isGroup(parent, i + 1));
      if (!collapsed.value && folders.some(({ name }) => closed.has(name))) return [];
      const group = item.type === 'DIRECTORY' && isGroup(item, depth);
      return [{ item, group, indent: Math.min(folders.length, 3) }];
    }),
  );

  const handleToggle = (name: string) => {
    if (closed.has(name)) closed.delete(name);
    else closed.add(name);
  };

  // 搜索或浏览器历史跳转到收起的深层页面时，展开对应的全部祖先。
  watch(
    () => route.name,
    (name) => {
      const active = workspace.value.rows.find(({ item }) => item.name === name);
      active?.parents.forEach((parent) => closed.delete(parent.name));
      if (window.matchMedia('(max-width: 600px)').matches) collapsed.value = true;
    },
  );
  return { workspace, rows, closed, handleToggle };
}
