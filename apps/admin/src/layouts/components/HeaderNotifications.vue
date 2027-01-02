<template>
  <section class="notices" aria-label="通知中心">
    <template v-if="selected">
      <div class="notices__heading">
        <button type="button" @click="selected = undefined"><LeftOutlined /> 返回列表</button>
      </div>
      <div class="notices__detail">
        <span class="notices__icon" :class="'is-' + selected.kind"><component :is="selected.icon" /></span>
        <h3 ref="heading" tabindex="-1">{{ selected.title }}</h3>
        <small>{{ selected.time }}</small>
        <p>{{ selected.text }}</p>
        <RouterLink :to="{ name: selected.route }" @click="emit('close')">
          {{ selected.link }} <RightOutlined />
        </RouterLink>
      </div>
    </template>

    <template v-else>
      <div class="notices__heading">
        <h3 ref="heading" tabindex="-1">通知中心</h3>
        <button type="button" :disabled="!unreadCount" @click="emit('readAll')"><CheckOutlined /> 全部已读</button>
      </div>
      <div class="notices__filters">
        <button type="button" :aria-pressed="!unreadOnly" @click="unreadOnly = false">全部</button>
        <button type="button" :aria-pressed="unreadOnly" @click="unreadOnly = true">
          未读 <span>{{ unreadCount }}</span>
        </button>
      </div>
      <div v-if="visible.length" class="notices__list">
        <button
          v-for="item in visible"
          :key="item.id"
          type="button"
          class="notices__row"
          :class="{ 'is-unread': !item.read }"
          @click="openNotice(item)"
        >
          <span class="notices__icon" :class="'is-' + item.kind"><component :is="item.icon" /></span>
          <span class="notices__title">{{ item.title }}<i v-if="!item.read" role="img" aria-label="未读"></i></span>
          <small>{{ item.time }}</small>
          <span class="notices__text">{{ item.summary }}</span>
        </button>
      </div>
      <div v-else class="notices__empty" role="status">
        <CheckCircleOutlined />
        {{ unreadOnly ? '暂无未读通知' : '暂无通知' }}
      </div>
    </template>
  </section>
</template>

<script setup lang="ts">
import type { Notice } from '../composables/useNotifications';

const { notices } = defineProps<{ notices: Notice[]; unreadCount: number }>();
const emit = defineEmits<{ read: [id: number]; readAll: []; close: [] }>();
const heading = useTemplateRef<HTMLHeadingElement>('heading');
const unreadOnly = ref(false);
const selected = shallowRef<Notice>();
const visible = computed(() => notices.filter((item) => !unreadOnly.value || !item.read));

const openNotice = (item: Notice) => {
  selected.value = item;
  emit('read', item.id);
};

watch(selected, () => heading.value?.focus(), { flush: 'post' });
</script>

<style scoped lang="scss" src="./HeaderNotifications.scss"></style>
