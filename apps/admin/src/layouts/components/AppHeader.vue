<template>
  <header class="app-header">
    <RouterLink class="app-header__brand" :to="HOME.path" aria-label="回到工作台">
      <img :src="logo" width="32" height="32" alt="" draggable="false" />
      <span>LY Fullstack</span>
    </RouterLink>
    <nav class="app-header__nav" aria-label="业务板块">
      <RouterLink
        v-for="{ root, path } in WORKSPACES"
        :key="root.name"
        :to="path"
        :class="{ 'app-header__active': route.meta.workspace === root.name }"
        :aria-current="route.meta.workspace === root.name ? 'location' : undefined"
      >
        {{ root.title }}
      </RouterLink>
    </nav>
    <ASelect
      ref="search"
      class="app-header__search"
      aria-label="搜索菜单"
      placeholder="搜索菜单"
      :show-search="{ optionFilterProp: 'label' }"
      :value="null"
      :options="searchOptions"
      @select="handleSelect"
    >
      <template #prefix><SearchOutlined /></template>
      <template #suffix><kbd>Ctrl K</kbd></template>
    </ASelect>
    <button type="button" class="app-header__icon" :title="modeLabel" :aria-label="modeLabel" @click="toggleMode">
      <SunOutlined v-if="isDark" />
      <MoonOutlined v-else />
    </button>
    <button type="button" aria-label="帮助" title="帮助" class="app-header__icon" popovertarget="header-help">
      <QuestionCircleOutlined />
    </button>
    <div id="header-help" popover="auto" class="app-header__panel app-header__help" @beforetoggle="handleToggle">
      <a href="https://liangy0323.github.io/ly-fullstack/" target="_blank" rel="noopener" @click="closePanel">
        开发文档 <ArrowUpOutlined />
      </a>
      <a href="https://github.com/liangy0323/ly-fullstack/releases" target="_blank" rel="noopener" @click="closePanel">
        更新日志 <ArrowUpOutlined />
      </a>
    </div>
    <a
      class="app-header__icon"
      href="https://github.com/liangy0323/ly-fullstack"
      target="_blank"
      rel="noopener"
      aria-label="GitHub 仓库"
    >
      <GithubOutlined />
    </a>
    <button
      type="button"
      class="app-header__icon"
      :aria-label="unreadCount ? '通知，' + unreadCount + ' 条未读' : '通知'"
      popovertarget="header-notices"
    >
      <BellOutlined />
      <span v-if="unreadCount" class="app-header__badge">{{ unreadCount }}</span>
    </button>
    <div id="header-notices" popover="auto" class="app-header__panel" @beforetoggle="handleToggle">
      <HeaderNotifications
        v-if="activePanel?.id === 'header-notices'"
        :notices="notices"
        :unread-count="unreadCount"
        @read="markRead"
        @read-all="markAllRead"
        @close="closePanel"
      />
    </div>
    <span class="app-header__divider"></span>
    <button type="button" class="app-header__account" aria-label="管理员账户" popovertarget="header-account">
      <img :src="avatar" width="30" height="30" alt="" draggable="false" />
      <span>管理员</span>
      <DownOutlined />
    </button>
    <div id="header-account" popover="auto" class="app-header__panel" @beforetoggle="handleToggle">
      <HeaderAccount v-if="activePanel?.id === 'header-account'" @close="closePanel" />
    </div>
  </header>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router';

import avatar from '@/assets/images/admin-avatar.webp';
import logo from '@/assets/images/logo.svg';
import { useColorMode } from '@/composables/useColorMode';
import { HOME } from '@/constants';
import { WORKSPACE_ROUTES } from '@/router/modules/workspace';
import { WORKSPACES } from '@/utils/menu';

import { useHeaderPanels } from '../composables/useHeaderPanels';
import { useNotifications } from '../composables/useNotifications';

import HeaderAccount from './HeaderAccount.vue';
import HeaderNotifications from './HeaderNotifications.vue';

import type { SelectRef } from 'antdv-next';

const route = useRoute();
const router = useRouter();
const { isDark, toggleMode } = useColorMode();
const modeLabel = computed(() => (isDark.value ? '切换到浅色模式' : '切换到深色模式'));
const { activePanel, handleToggle, closePanel } = useHeaderPanels();
const { notices, unreadCount, markRead, markAllRead } = useNotifications();
const searchOptions = WORKSPACE_ROUTES.map(({ path, meta }) => ({ value: path, label: meta.title }));
const search = useTemplateRef<SelectRef>('search');

const handleSelect = (path: string) => {
  void router.push(path);
  search.value?.blur();
};

const handleShortcut = (event: KeyboardEvent) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' && !event.isComposing) {
    event.preventDefault();
    closePanel();
    search.value?.focus();
  }
};

onMounted(() => window.addEventListener('keydown', handleShortcut));
onUnmounted(() => window.removeEventListener('keydown', handleShortcut));
</script>

<style scoped lang="scss" src="./AppHeader.scss"></style>
