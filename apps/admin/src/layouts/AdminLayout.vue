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
  --shell-line: light-dark(#e1e6f1, #2b3140);
  --shell-muted: light-dark(#66738e, #a0acc1);
  --shell-hover: light-dark(rgb(66 95 161 / 6%), rgb(157 181 255 / 9%));
  --shell-active: light-dark(rgb(59 116 255 / 10%), rgb(92 139 255 / 18%));
  --shell-heading: light-dark(#16243c, #eef2fa);
  --shell-surface: light-dark(white, #171a23);
  --shell-popover: light-dark(white, #202530);
  --shell-divider: light-dark(#edf0f6, #303747);
  --shell-accent: var(--ant-color-primary-text);
  --shell-motion: 220ms cubic-bezier(0.22, 0.7, 0.25, 1);

  display: flex;
  flex-direction: column;
  height: 100dvh;
  overflow: hidden;
  color: light-dark(#34425d, #ced6e7);
  background:
    radial-gradient(ellipse 45% 360px at 96% 0%, light-dark(#dce9ff, #182844), transparent),
    radial-gradient(ellipse 40% 320px at 48% 0%, light-dark(#ebe8fc, #242036), transparent),
    radial-gradient(ellipse 48% 420px at 4% 0%, light-dark(#e0edff, #172741), transparent), light-dark(#f5f6fc, #10131b);
  // 侧栏和主体继承背景时从同一视口底部对齐，避免渐变在顶栏下方重新开始。
  background-size: 100vw 100dvh;
  background-position: left bottom;
  background-repeat: no-repeat;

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
    background: light-dark(white, #0e1016);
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
