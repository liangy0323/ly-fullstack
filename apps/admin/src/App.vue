<template>
  <AConfigProvider :locale="zhCn" :theme="ADMIN_THEME">
    <AApp>
      <RouterView />
    </AApp>
  </AConfigProvider>
</template>

<script setup lang="ts">
import zhCn from 'antdv-next/locale/zh_CN';

import { ADMIN_THEME } from '@/constants';
</script>
