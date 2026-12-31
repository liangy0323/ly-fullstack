<template>
  <div class="contributions">
    <div class="contributions__summary">
      <h2>团队贡献 <small>近一年</small></h2>
      <span>提交次数<b>{{ total.toLocaleString('zh-CN') }}</b></span>
      <span>活跃天数<b>{{ active }}</b></span>
      <span
        >最长连续<b>{{ longest }} <small>天</small></b></span
      >
    </div>
    <div ref="scroller" class="contributions__scroll">
      <div
        class="calendar"
        role="slider"
        tabindex="0"
        aria-label="选择日期查看提交次数"
        :aria-valuemin="0"
        :aria-valuemax="days.length - 1"
        :aria-valuenow="selected"
        :aria-valuetext="detail"
        @keydown.left.prevent="move(-7)"
        @keydown.right.prevent="move(7)"
        @keydown.up.prevent="move(-1)"
        @keydown.down.prevent="move(1)"
        @keydown.home.prevent="move(-days.length)"
        @keydown.end.prevent="move(days.length)"
      >
        <span v-for="month in months" :key="month.week" :style="{ gridColumn: month.week + 2, gridRow: 1 }">
          {{ month.label }}
        </span>
        <span v-for="(label, i) in ['二', '四', '六']" :key="label" :style="{ gridColumn: 1, gridRow: i * 2 + 3 }">
          {{ label }}
        </span>
        <i
          v-for="(day, i) in days"
          :key="i"
          v-memo="[selected === i]"
          :style="{ gridColumn: day.week + 2, gridRow: day.weekday + 2, background: COLORS[day.level] }"
          :class="{ current: selected === i }"
          @pointerenter="selected = i"
          @click="selected = i"
        />
      </div>
    </div>
    <div class="contributions__footer">
      <span>{{ detail }}</span>
      <span class="contributions__legend"
        >少<i v-for="color in COLORS" :key="color" :style="{ background: color }" />多</span
      >
    </div>
  </div>
</template>

<script setup lang="ts">
import { getContributions } from '../contributions';

const COLORS = ['#eff2f7', '#e0ebfe', '#c4d9fb', '#95baf8', '#6493e9'];
const { days, months, total, active, longest } = getContributions();
const selected = ref(days.length - 1);
const scroller = useTemplateRef<HTMLDivElement>('scroller');
const detail = computed(() => {
  const day = days[selected.value];
  return day.label + ' · ' + day.count + ' 次提交';
});

function move(delta: number) {
  selected.value = Math.max(0, Math.min(days.length - 1, selected.value + delta));
  nextTick(() => scroller.value?.querySelector('.current')?.scrollIntoView({ block: 'nearest', inline: 'nearest' }));
}

onMounted(() => {
  if (scroller.value) scroller.value.scrollLeft = scroller.value.scrollWidth;
});
</script>

<style scoped lang="scss" src="./ContributionCalendar.scss"></style>
