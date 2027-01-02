<template>
  <section class="account" aria-label="账户菜单">
    <div class="account__identity">
      <img :src="avatar" width="42" height="42" alt="" />
      <div>
        <strong>管理员</strong>
        <span>@admin</span>
      </div>
      <small>预览</small>
    </div>
    <div class="account__items">
      <button type="button" :aria-expanded="expanded" @click="expanded = !expanded">
        <UserOutlined /> 个人资料 <RightOutlined />
      </button>
      <dl v-if="expanded">
        <dt>角色</dt>
        <dd>系统管理员</dd>
        <dt>部门</dt>
        <dd>研发中心</dd>
      </dl>
      <RouterLink :to="PREFERENCES.path" @click="emit('close')"><SettingOutlined /> 偏好设置</RouterLink>
      <RouterLink :to="{ name: 'LoginLogs' }" @click="emit('close')"><HistoryOutlined /> 登录日志</RouterLink>
    </div>
    <div class="account__items">
      <RouterLink :to="{ name: 'Login' }" replace class="account__exit" @click="emit('close')">
        <LogoutOutlined /> 退出预览
      </RouterLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import avatar from '@/assets/images/admin-avatar.webp';
import { PREFERENCES } from '@/constants';

const emit = defineEmits<{ close: [] }>();
const expanded = ref(false);
</script>

<style scoped lang="scss">
.account {
  width: min(232px, 90vw);

  &__identity {
    display: flex;
    align-items: center;
    gap: 11px;
    padding: 17px 18px;
    background: linear-gradient(110deg, light-dark(#f1f6ff, #25334a), light-dark(#fafbff, #232737));

    img {
      border-radius: 50%;
      box-shadow: 0 0 0 2px light-dark(white, #ffffff20);
    }
    strong {
      display: block;
      color: var(--shell-heading);
      font-size: 15px;
    }
    span {
      font-size: 12px;
      color: var(--shell-muted);
    }
    small {
      margin-left: auto;
      padding: 2px 7px;
      color: var(--shell-accent);
      background: var(--shell-active);
      border-radius: 5px;
    }
  }

  &__items {
    padding: 6px;
    border-top: 1px solid var(--shell-divider);
  }

  a,
  button {
    display: flex;
    align-items: center;
    gap: 11px;
    width: 100%;
    height: 38px;
    padding: 0 12px;
    background: transparent;
    color: inherit;
    font: inherit;
    text-decoration: none;
    border: 0;
    border-radius: 8px;
    cursor: pointer;
    transition:
      background var(--shell-motion),
      color var(--shell-motion);

    > span {
      font-size: 15px;
    }
    &:hover {
      color: var(--shell-accent);
      background: light-dark(#f2f6ff, #29364d);
    }
  }

  button > span:last-child {
    margin-left: auto;
    font-size: 10px;
    transition: transform var(--shell-motion);
  }
  button[aria-expanded='true'] > span:last-child {
    transform: rotate(90deg);
  }

  dl {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 5px 18px;
    margin: 0 0 5px;
    padding: 9px 12px 9px 38px;
    font-size: 12px;
    background: light-dark(#f7f9fc, #181d27);
    border-radius: 8px;
  }
  dt {
    color: var(--shell-muted);
  }
  dd {
    margin: 0;
  }

  a.account__exit {
    color: light-dark(#ce454e, #ff838e);
    &:hover {
      background: light-dark(#fff3f4, #392832);
    }
  }
}
</style>
