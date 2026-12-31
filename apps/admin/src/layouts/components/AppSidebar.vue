<template>
  <aside class="app-sidebar" :class="{ 'app-sidebar--collapsed': collapsed }" aria-label="侧栏">
    <TransitionGroup
      tag="nav"
      name="sidebar-item"
      id="sidebar-menu"
      :key="workspace.root.name"
      class="app-sidebar__scroll"
      :aria-label="workspace.root.title + '导航'"
    >
      <template v-for="{ item, group, indent } in rows" :key="item.name">
        <RouterLink
          v-if="item.type === 'MENU'"
          class="app-sidebar__row"
          :style="{ '--indent': indent }"
          :to="item.path"
          :title="item.title"
          :aria-label="item.title"
        >
          <component :is="item.icon" />
          <span>{{ item.title }}</span>
        </RouterLink>
        <h2 v-else-if="group" class="app-sidebar__section" :style="{ '--indent': indent }">{{ item.title }}</h2>
        <button
          v-else-if="item.type === 'DIRECTORY'"
          type="button"
          class="app-sidebar__row app-sidebar__toggle"
          :style="{ '--indent': indent }"
          :aria-expanded="!closed.has(item.name)"
          @click="handleToggle(item.name)"
        >
          <component :is="item.icon" />
          <span>{{ item.title }}</span>
          <DownOutlined class="app-sidebar__arrow" />
        </button>
      </template>
    </TransitionGroup>
    <RouterLink
      class="app-sidebar__row"
      :to="PREFERENCES.path"
      :aria-label="PREFERENCES.title"
      :title="PREFERENCES.title"
    >
      <component :is="PREFERENCES.icon" />
      <span>{{ PREFERENCES.title }}</span>
    </RouterLink>
    <footer class="app-sidebar__footer">
      <span v-if="!collapsed"><CodeSandboxOutlined /> v{{ version }}</span>
      <button
        type="button"
        :title="collapsed ? '展开侧栏' : '收起侧栏'"
        :aria-label="collapsed ? '展开侧栏' : '收起侧栏'"
        aria-controls="sidebar-menu"
        :aria-expanded="!collapsed"
        @click="collapsed = !collapsed"
      >
        <MenuUnfoldOutlined v-if="collapsed" />
        <MenuFoldOutlined v-else />
      </button>
    </footer>
  </aside>
</template>

<script setup lang="ts">
import { useSidebar } from '@/layouts/composables/useSidebar';
import { PREFERENCES } from '@/constants';
import { version } from '../../../package.json';

const collapsed = defineModel<boolean>('collapsed', { required: true });
const { workspace, rows, closed, handleToggle } = useSidebar(collapsed);
</script>

<style scoped lang="scss" src="./AppSidebar.scss"></style>
