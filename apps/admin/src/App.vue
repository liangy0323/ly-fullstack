<template>
  <AConfigProvider :locale="zhCn" :theme="isDark ? ADMIN_DARK_THEME : ADMIN_THEME">
    <AApp class="admin-theme" :class="{ 'admin-theme--dark': isDark }">
      <RouterView />
    </AApp>
  </AConfigProvider>
</template>

<script setup lang="ts">
import zhCn from 'antdv-next/locale/zh_CN';

import { useColorMode } from '@/composables/useColorMode';
import { ADMIN_DARK_THEME, ADMIN_THEME } from '@/constants';

const { isDark } = useColorMode();
</script>
