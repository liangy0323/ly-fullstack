<template>
  <div class="base-scrollbar" :class="{ 'base-scrollbar--dragging': dragging }">
    <div
      ref="viewport"
      class="base-scrollbar__viewport"
      role="region"
      :aria-label="label"
      :tabindex="bars.length ? 0 : undefined"
      @scroll.passive="update"
    >
      <div ref="content" class="base-scrollbar__content">
        <slot />
      </div>
    </div>
    <div
      v-for="bar in bars"
      :key="bar.axis"
      class="base-scrollbar__track"
      :class="'base-scrollbar__track--' + bar.axis"
      aria-hidden="true"
      @pointerdown="handlePress($event, bar)"
      @pointermove="handleMove($event, bar)"
      @lostpointercapture="dragging = undefined"
      @wheel="handleWheel"
    >
      <div
        class="base-scrollbar__thumb"
        :style="
          bar.axis === 'vertical'
            ? { height: bar.size + 'px', transform: 'translateY(' + bar.offset + 'px)' }
            : { width: bar.size + 'px', transform: 'translateX(' + bar.offset + 'px)' }
        "
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useScrollbar } from './useScrollbar';

interface Props {
  /** 键盘和读屏用户定位滚动区域时使用的名称。 */
  label: string;
}
defineProps<Props>();
const { bars, dragging, update, handlePress, handleMove, handleWheel } = useScrollbar();
</script>

<style scoped lang="scss" src="./BaseScrollbar.scss"></style>
