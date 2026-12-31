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
    <APopover trigger="click" placement="bottomRight">
      <template #content>
        <div class="app-header__help">
          <a href="https://liangy0323.github.io/ly-fullstack/" target="_blank" rel="noopener"
            >开发文档 <ArrowUpOutlined
          /></a>
          <a href="https://github.com/liangy0323/ly-fullstack/releases" target="_blank" rel="noopener"
            >更新日志 <ArrowUpOutlined
          /></a>
        </div>
      </template>
      <button type="button" aria-label="帮助" title="帮助" class="app-header__icon"><QuestionCircleOutlined /></button>
    </APopover>
    <a
      class="app-header__icon"
      href="https://github.com/liangy0323/ly-fullstack"
      target="_blank"
      rel="noopener"
      aria-label="GitHub 仓库"
    >
      <GithubOutlined />
    </a>
    <APopover trigger="click" placement="bottomRight" title="通知" content="暂无通知">
      <button type="button" class="app-header__icon" aria-label="通知"><BellOutlined /></button>
    </APopover>
    <RouterLink class="app-header__account" :to="PREFERENCES.path" aria-label="偏好设置">
      <span class="app-header__avatar"><UserOutlined /></span>
      <span>管理员</span>
    </RouterLink>
  </header>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router';

import logo from '@/assets/images/logo.svg';
import { HOME, PREFERENCES } from '@/constants';
import { WORKSPACE_ROUTES } from '@/router/modules/workspace';
import { WORKSPACES } from '@/utils/menu';

import type { SelectRef } from 'antdv-next';

const route = useRoute();
const router = useRouter();
const searchOptions = WORKSPACE_ROUTES.map(({ path, meta }) => ({ value: path, label: meta.title }));
const search = useTemplateRef<SelectRef>('search');

const handleSelect = (path: string) => {
  void router.push(path);
  search.value?.blur();
};

const handleShortcut = (event: KeyboardEvent) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' && !event.isComposing) {
    event.preventDefault();
    search.value?.focus();
  }
};

onMounted(() => window.addEventListener('keydown', handleShortcut));
onUnmounted(() => window.removeEventListener('keydown', handleShortcut));
</script>

<style scoped lang="scss" src="./AppHeader.scss"></style>
