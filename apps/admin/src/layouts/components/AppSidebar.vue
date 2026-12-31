<template>
  <aside class="app-sidebar" :class="{ 'app-sidebar--collapsed': collapsed }" aria-label="侧栏">
    <nav id="sidebar-menu" class="app-sidebar__scroll" aria-label="控制台导航">
      <RouterLink
        v-for="item in SHORTCUTS"
        :key="item.name"
        class="app-sidebar__row"
        :to="item.path"
        :aria-label="item.meta.title"
        :title="item.meta.title"
      >
        <component :is="item.meta.icon" />
        <span>{{ item.meta.title }}</span>
      </RouterLink>

      <div v-for="group in GROUPS" :key="group.label" class="app-sidebar__group">
        <h2 v-if="group.section" class="app-sidebar__section">{{ group.section }}</h2>
        <button
          v-if="!collapsed"
          type="button"
          class="app-sidebar__row app-sidebar__toggle"
          :aria-expanded="!closed.has(group.label)"
          @click="handleToggle(group.label)"
        >
          <component :is="group.icon" />
          <span>{{ group.label }}</span>
          <DownOutlined class="app-sidebar__arrow" />
        </button>
        <div class="app-sidebar__children" :inert="!collapsed && closed.has(group.label)">
          <div>
            <RouterLink
              v-for="item in group.items"
              :key="item.name"
              class="app-sidebar__row"
              :to="item.path"
              :aria-label="item.meta.title"
              :title="item.meta.title"
            >
              <component :is="item.meta.icon" />
              <span>{{ item.meta.title }}</span>
            </RouterLink>
          </div>
        </div>
      </div>
    </nav>
    <RouterLink
      class="app-sidebar__row"
      :to="PREFERENCES.path"
      :aria-label="PREFERENCES.meta.title"
      :title="PREFERENCES.meta.title"
    >
      <component :is="PREFERENCES.meta.icon" />
      <span>{{ PREFERENCES.meta.title }}</span>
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
import { useRoute } from 'vue-router';

import { GROUPS, PREFERENCES, SHORTCUTS } from '@/router/modules/workspace';
import { version } from '../../../package.json';

const collapsed = defineModel<boolean>('collapsed', { required: true });
const route = useRoute();
const closed = reactive(new Set<string>());

const handleToggle = (label: string) => {
  if (closed.has(label)) closed.delete(label);
  else closed.add(label);
};

// 从搜索或历史记录进入已折叠的分组时，让当前页面重新可见。
watch(
  () => route.name,
  (name) => {
    const active = GROUPS.find((group) => group.items.some((item) => item.name === name));
    if (active) closed.delete(active.label);
    if (window.matchMedia('(max-width: 600px)').matches) collapsed.value = true;
  },
);
</script>

<style scoped lang="scss" src="./AppSidebar.scss"></style>
