<template>
  <div class="app-shell">
    <AppHeader />
    <div class="app-shell__body">
      <AppSidebar v-model:collapsed="isCollapsed" />
      <main :key="route.path" class="app-shell__workspace" aria-label="主工作区" tabindex="0">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';

import AppHeader from './components/AppHeader.vue';
import AppSidebar from './components/AppSidebar.vue';

const route = useRoute();
const isCollapsed = ref(window.matchMedia('(max-width: 800px)').matches);
</script>

<style scoped lang="scss">
.app-shell {
  --shell-sidebar: 218px;
  --shell-rail: 72px;
  --shell-line: #e1e6f1;
  --shell-muted: #66738e;
  --shell-hover: #eaedf6;
  --shell-active: #e3ecff;
  --shell-accent: var(--ant-color-primary-text);
  --shell-motion: 220ms cubic-bezier(0.22, 0.7, 0.25, 1);

  display: flex;
  flex-direction: column;
  height: 100dvh;
  overflow: hidden;
  color: #34425d;
  background: #f5f6fc;

  &__body {
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
    background: inherit;
  }

  &__workspace {
    isolation: isolate;
    container-type: inline-size;
    flex: 1;
    min-width: 0;
    overflow: auto;
    overscroll-behavior: contain;
    background: white;
    border-top: 1px solid var(--shell-line);
    border-left: 1px solid var(--shell-line);
    border-top-left-radius: 14px;
    outline-offset: -2px;

    @media (max-width: 600px) {
      margin-left: var(--shell-rail);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    --shell-motion: 0s;
  }
}
</style>
