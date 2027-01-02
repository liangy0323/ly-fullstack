<template>
  <svg
    class="badge"
    :class="'badge--' + rank"
    width="21"
    height="24"
    viewBox="0 0 24 28"
    role="img"
    :aria-label="'第' + rank + '名'"
  >
    <defs>
      <linearGradient :id="id" x1=".2" x2=".8" y2="1">
        <stop stop-color="var(--light)" />
        <stop offset=".32" stop-color="var(--metal)" />
        <stop offset=".53" stop-color="var(--light)" />
        <stop offset="1" stop-color="var(--metal)" />
      </linearGradient>
    </defs>
    <path d="M5 14 1 25l5-1 3 3.5 3-10 3 10 3-3.5 5 1-4-11Z" fill="var(--ribbon)" />
    <path d="M5 14 2 22l8 2 2-6 2 6 8-2-3-8Z" fill="var(--ink)" opacity=".25" />
    <path
      d="M10.4 1a3.6 3.6 0 0 1 3.2 0l7 3.7a3 3 0 0 1 1.6 2.7v7.8a3 3 0 0 1-1.6 2.7l-7 3.7a3.6 3.6 0 0 1-3.2 0l-7-3.7a3 3 0 0 1-1.6-2.7V7.4a3 3 0 0 1 1.6-2.7Z"
      :fill="'url(#' + id + ')'"
      stroke="var(--metal)"
    />
    <circle cx="12" cy="11.3" r="8" fill="var(--light)" fill-opacity=".55" stroke="white" stroke-opacity=".8" />
    <text
      x="12"
      y="16.1"
      text-anchor="middle"
      fill="var(--ink)"
      font-family="Arial, sans-serif"
      font-size="14"
      font-weight="bold"
    >
      {{ rank }}
    </text>
  </svg>
</template>

<script setup lang="ts">
defineProps<{ rank: number }>();
const id = useId();
</script>

<style scoped lang="scss">
.badge {
  flex: none;
  &--1 {
    --light: #fff5bd;
    --metal: #ffb42c;
    --ribbon: #ff8057;
    --ink: #9e5500;
  }
  &--2 {
    --light: #f1f6ff;
    --metal: #a0b5d5;
    --ribbon: #7197ed;
    --ink: #4c658a;
  }
  &--3 {
    --light: #ffedd8;
    --metal: #e89562;
    --ribbon: #cf7658;
    --ink: #97451f;
  }
}
</style>
