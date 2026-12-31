<template>
  <section class="page-placeholder">
    <h1>{{ route.meta.title }}</h1>
    <div class="page-placeholder__empty">
      <div class="page-placeholder__mark">
        <img :src="logo" width="64" height="64" alt="" />
      </div>
      <span>LY Fullstack Admin</span>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';

import logo from '@/assets/images/logo.svg';

const route = useRoute();
</script>

<style scoped lang="scss" src="./PlaceholderPage.scss"></style>
