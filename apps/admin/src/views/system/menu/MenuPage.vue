<template>
  <section class="page-menu">
    <header class="page-menu__header">
      <h1>菜单管理</h1>
      <span class="page-menu__note"><InfoCircleOutlined /> 切换展示方式可预览侧栏，刷新后恢复默认</span>
    </header>
    <div class="page-menu__toolbar">
      <AInput v-model:value="keyword" placeholder="搜索菜单名称、路由或权限码" aria-label="搜索菜单配置" allow-clear>
        <template #prefix><SearchOutlined /></template>
      </AInput>
      <AButton :disabled="!!query" @click="handleExpand">
        <template #icon><ArrowsAltOutlined v-if="!expanded" /><ShrinkOutlined v-else /></template>
        {{ expanded ? '全部收起' : '全部展开' }}
      </AButton>
      <AButton class="page-menu__reset" :disabled="!hasChanges" @click="reset">
        <template #icon><UndoOutlined /></template>
        恢复默认
      </AButton>
    </div>
    <div class="page-menu__table">
      <table aria-label="菜单结构">
        <thead>
          <tr>
            <th>菜单名称</th>
            <th>类型</th>
            <th>展示方式</th>
            <th>路由地址 / 权限标识</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="{ item, depth } in visibleRows" :key="item.name">
            <td>
              <div class="page-menu__name" :style="{ '--depth': depth - 1 }">
                <button
                  v-if="item.type !== 'BUTTON' && item.children.length"
                  type="button"
                  :aria-label="item.title"
                  :aria-expanded="!!query || !closed.has(item.name)"
                  :disabled="!!query"
                  @click="handleToggle(item.name)"
                >
                  <RightOutlined />
                </button>
                <span v-else class="page-menu__spacer"></span>
                <KeyOutlined v-if="item.type === 'BUTTON'" />
                <component :is="item.icon" v-else />
                <span>{{ item.title }}</span>
              </div>
            </td>
            <td>
              <span class="page-menu__type" :class="'page-menu__type--' + item.type.toLowerCase()">{{
                LABELS[item.type]
              }}</span>
            </td>
            <td>
              <ASelect
                v-if="item.type === 'DIRECTORY' && depth > 1"
                class="page-menu__mode"
                :aria-label="item.title + '展示方式'"
                :value="getMode(item)"
                :options="depth === 2 ? GROUP_MODES : SUBMENU_MODES"
                @change="setMode(item, $event)"
              />
              <span v-else class="page-menu__placement">{{
                depth === 1 ? '顶部板块' : item.type === 'MENU' ? '页面链接' : '不展示'
              }}</span>
            </td>
            <td>
              <RouterLink v-if="item.type === 'MENU'" :to="item.path">{{ item.path }} <ArrowUpOutlined /></RouterLink>
              <code v-else-if="item.type === 'BUTTON'">{{ item.name }}</code>
              <span v-else class="page-menu__empty">—</span>
            </td>
          </tr>
          <tr v-if="!visibleRows.length">
            <td colspan="4" class="page-menu__empty">没有匹配的菜单</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useMenuPreview } from '@/composables/useMenuPreview';

import { useMenuTree } from './useMenuTree';

const LABELS = { DIRECTORY: '目录', MENU: '页面', BUTTON: '操作权限' };
const MANUAL_MODES = [
  { value: 'GROUP', label: '分组标题' },
  { value: 'SUBMENU', label: '折叠菜单' },
];
const GROUP_MODES = [{ value: 'AUTO', label: '自动 · 分组标题' }, ...MANUAL_MODES];
const SUBMENU_MODES = [{ value: 'AUTO', label: '自动 · 折叠菜单' }, ...MANUAL_MODES];
const { getMode, setMode, hasChanges, reset } = useMenuPreview();
const { keyword, query, visibleRows, closed, expanded, handleToggle, handleExpand } = useMenuTree();
</script>

<style scoped lang="scss" src="./MenuPage.scss"></style>
