<template>
  <AResult status="404" title="404" sub-title="页面不存在">
    <template #extra>
      <RouterLink :to="HOME.path">返回工作台</RouterLink>
    </template>
  </AResult>
</template>

<script setup lang="ts">
import { HOME } from '@/router/modules/workspace';
</script>
