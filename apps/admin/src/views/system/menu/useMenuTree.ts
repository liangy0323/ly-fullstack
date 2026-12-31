import { useRoute } from 'vue-router';

import { MENU_ROWS } from '@/utils/menu';

const BRANCHES = MENU_ROWS.filter(({ item }) => item.type !== 'BUTTON' && item.children.length);

/**
 * 默认展开所在板块的目录。搜索时保留匹配项的完整路径，清空后恢复原折叠状态。
 */
export function useMenuTree() {
  const route = useRoute();
  const keyword = ref('');
  const query = computed(() => keyword.value.trim().toLowerCase());
  const closed = reactive(
    new Set(
      BRANCHES.filter(
        ({ item, depth }) => item.type === 'MENU' || (depth === 1 && item.name !== route.meta.workspace),
      ).map(({ item }) => item.name),
    ),
  );
  const expanded = computed(() => !closed.size);

  const visibleRows = computed(() => {
    if (!query.value) return MENU_ROWS.filter(({ parents }) => !parents.some(({ name }) => closed.has(name)));
    const matches = new Set(
      MENU_ROWS.flatMap(({ item, parents }) => {
        const key = item.type === 'MENU' ? item.path : item.type === 'BUTTON' ? item.name : '';
        return (item.title + ' ' + key).toLowerCase().includes(query.value) ? [...parents, item] : [];
      }),
    );
    return MENU_ROWS.filter(({ item }) => matches.has(item));
  });

  const handleToggle = (name: string) => {
    if (closed.has(name)) closed.delete(name);
    else closed.add(name);
  };
  const handleExpand = () => {
    if (expanded.value) BRANCHES.forEach(({ item }) => closed.add(item.name));
    else closed.clear();
  };

  return { keyword, query, visibleRows, closed, expanded, handleToggle, handleExpand };
}
