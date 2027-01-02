<template>
  <main class="page-login">
    <img :src="logo" alt="" width="54" height="54" />
    <h1>登录 LY Fullstack</h1>
    <p>登录功能尚未接入</p>
    <RouterLink :to="HOME.path">预览控制台 <ArrowRightOutlined /></RouterLink>
  </main>
</template>

<script setup lang="ts">
import logo from '@/assets/images/logo.svg';
import { HOME } from '@/constants';
</script>

<style scoped lang="scss">
.page-login {
  display: grid;
  place-content: center;
  justify-items: center;
  min-height: 100dvh;
  background: radial-gradient(ellipse at 50% 30%, light-dark(#fff, #18253e) 20%, light-dark(#eef3ff, #0e1016));

  h1 {
    margin: 16px 0 0;
    color: light-dark(#172743, #eef2fa);
    font-size: 24px;
  }

  p {
    margin: 8px 0 28px;
    color: light-dark(#66738e, #a0acc1);
  }

  a {
    padding: 9px 22px;
    color: white;
    text-decoration: none;
    background: var(--ant-color-primary);
    border-radius: 8px;
  }
}
</style>
