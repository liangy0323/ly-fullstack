import { graphic } from '@repo/charts';

import type { ChartOption } from '@repo/charts';
import type { getDevices } from './metrics';

const TOOLTIP = {
  confine: true,
  renderMode: 'richText' as const,
  backgroundColor: '#fff',
  borderColor: '#e1e8f5',
  borderRadius: 9,
  padding: [10, 14],
  textStyle: { color: '#293c5c', fontSize: 13 },
};

/**
 * 横向渐变保持曲线轮廓，纵向透明度控制折线下方的层次。
 */
export const getTrendOption = (dates: string[], name: string, data: number[]): ChartOption => ({
  grid: { top: 20, right: 23, left: 48, bottom: 30 },
  tooltip: {
    ...TOOLTIP,
    trigger: 'axis',
    formatter: '{b}\n{a}  {c}',
    axisPointer: {
      type: 'cross',
      label: { show: false },
      lineStyle: { color: '#a4bafa', type: 'dashed' },
      crossStyle: { color: '#d5e1fa', type: 'dashed' },
    },
  },
  xAxis: {
    type: 'category',
    data: dates,
    boundaryGap: false,
    axisLabel: { color: '#76849e', fontSize: 12, margin: 13, hideOverlap: true },
    axisTick: { show: false },
    axisLine: { lineStyle: { color: '#e4eaf5' } },
  },
  yAxis: {
    type: 'value',
    minInterval: 1,
    splitNumber: 4,
    axisLabel: { color: '#76849e', fontSize: 12, margin: 12 },
    splitLine: { lineStyle: { type: 'dashed', color: '#e5ebf5' } },
  },
  series: [
    {
      type: 'line',
      name,
      data,
      smooth: true,
      smoothMonotone: 'x',
      showSymbol: false,
      symbol: 'circle',
      symbolSize: 9,
      itemStyle: { color: '#4279fa', borderColor: 'white', borderWidth: 2 },
      lineStyle: {
        width: 2,
        color: new graphic.LinearGradient(0, 0, 1, 0, [
          { offset: 0, color: '#779fff' },
          { offset: 0.55, color: '#4279fa' },
          { offset: 1, color: '#327fec' },
        ]),
        shadowColor: 'rgba(66,121,250,.16)',
        shadowBlur: 4,
        shadowOffsetY: 2,
      },
      areaStyle: {
        color: new graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(66,121,250,.24)' },
          { offset: 0.5, color: 'rgba(66,121,250,.09)' },
          { offset: 1, color: 'rgba(66,121,250,0)' },
        ]),
      },
      markPoint: {
        symbol: 'circle',
        symbolSize: 7,
        label: { show: false },
        itemStyle: { color: '#4279fa', borderColor: 'white', borderWidth: 2, shadowBlur: 4, shadowColor: '#4279fa66' },
        data: [{ type: 'max', name: '峰值' }],
      },
    },
  ],
});

/**
 * 中心读数由页面渲染，悬停扇区时仍能看到总量。
 */
export const getDeviceOption = (devices: ReturnType<typeof getDevices>): ChartOption => ({
  tooltip: { ...TOOLTIP, trigger: 'item', formatter: '{b}  {c}  ({d}%)' },
  series: [
    {
      type: 'pie',
      radius: ['66%', '90%'],
      padAngle: 2.4,
      label: { show: false },
      itemStyle: { borderRadius: 5 },
      emphasis: { scaleSize: 5 },
      data: devices.map(({ name, value, color }) => ({ name, value, itemStyle: { color } })),
    },
  ],
});
