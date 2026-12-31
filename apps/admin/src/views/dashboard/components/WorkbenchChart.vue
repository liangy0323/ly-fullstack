<template>
  <div ref="host" role="img" :aria-label="label"></div>
</template>

<script setup lang="ts">
import { initChart } from '@repo/charts';

import type { ChartOption } from '@repo/charts';

interface Props {
  /** 工作台根据时间区间与指标生成的完整选项。 */
  option: ChartOption;
  /** 非视觉浏览时提供相同统计口径的摘要。 */
  label: string;
}

const { option, label } = defineProps<Props>();
const host = useTemplateRef<HTMLDivElement>('host');

onMounted(() => {
  const element = host.value;
  if (!element) return;
  const chart = initChart(element);
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const update = () =>
    chart.setOption({
      ...option,
      animation: !motion.matches,
      animationDuration: 650,
      animationDurationUpdate: 360,
      animationEasing: 'cubicOut',
    });
  const stop = watch(() => option, update, { immediate: true });
  const observer = new ResizeObserver(() => {
    if (chart.getWidth() !== element.clientWidth || chart.getHeight() !== element.clientHeight) chart.resize();
  });
  observer.observe(element);
  motion.addEventListener('change', update);
  onBeforeUnmount(() => {
    stop();
    motion.removeEventListener('change', update);
    observer.disconnect();
    chart.dispose();
  });
});
</script>
