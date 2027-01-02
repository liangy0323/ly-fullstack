import { graphic } from '@repo/charts';

import { getDates, INDICATORS } from './metrics';

import type { ChartOption } from '@repo/charts';
import type { getMetrics } from './metrics';

const TOOLTIP = {
  confine: true,
  backgroundColor: 'rgba(255,255,255,.97)',
  borderColor: '#e1e8f5',
  borderRadius: 7,
  padding: [8, 12],
  textStyle: { color: '#293c5c', fontSize: 12 },
};

const fade = (color: string) =>
  new graphic.LinearGradient(0, 0, 0, 1, [
    { offset: 0, color: color + '38' },
    { offset: 1, color: color + '00' },
  ]);

/**
 * 三项访问指标共用日期轴，指针悬停时按同一天对比数值。
 */
export const getTrendOption = ({ dates, series }: ReturnType<typeof getMetrics>): ChartOption => ({
  grid: { top: 16, right: 21, left: 48, bottom: 28 },
  tooltip: {
    ...TOOLTIP,
    trigger: 'axis',
    axisPointer: { lineStyle: { color: '#91b1fa', type: 'dashed' } },
  },
  xAxis: {
    type: 'category',
    data: dates,
    boundaryGap: false,
    axisLabel: { color: '#687996', fontSize: 11, margin: 12, hideOverlap: true },
    axisTick: { show: false },
    axisLine: { lineStyle: { color: '#dce3f1' } },
  },
  yAxis: {
    type: 'value',
    splitNumber: 5,
    axisLabel: { color: '#687996', fontSize: 11, margin: 10 },
    splitLine: { lineStyle: { color: '#edf1f9' } },
  },
  series: series.map(({ name, color, data }) => ({
    type: 'line' as const,
    name,
    data,
    color,
    smooth: 0.38,
    showSymbol: false,
    symbol: 'circle',
    symbolSize: 7,
    itemStyle: { borderColor: 'white', borderWidth: 2 },
    lineStyle: { width: 1.6 },
    areaStyle: { color: fade(color), opacity: 0.36 },
  })),
});

/**
 * 中心读数由页面渲染，悬停扇区时仍能看到总量。
 */
export const getDeviceOption = (devices: ReturnType<typeof getMetrics>['devices']): ChartOption => ({
  tooltip: { ...TOOLTIP, trigger: 'item', formatter: '{b}  {c}  ({d}%)' },
  series: [
    {
      type: 'pie',
      radius: ['76%', '89%'],
      padAngle: 2,
      label: { show: false },
      itemStyle: { borderRadius: 4 },
      emphasis: { scaleSize: 4 },
      data: devices.map(({ name, value, color }) => ({ name, value, itemStyle: { color } })),
    },
  ],
});

/**
 * 折线突出波动，柱图保留零基线，负增长柱向下延伸。
 */
function getIndicatorOption(
  { type, values, color, title, unit }: (typeof INDICATORS)[number],
  dates: string[],
): ChartOption {
  const data = [...values];
  const peak = Math.max(...data);
  return {
    grid: { top: 7, bottom: 3, left: 0, right: 0 },
    tooltip: {
      ...TOOLTIP,
      trigger: 'axis',
      formatter: '{b}<br/>{a}  {c}' + unit,
      padding: [4, 8],
      textStyle: { fontSize: 12 },
    },
    xAxis: {
      type: 'category',
      data: dates,
      boundaryGap: type === 'bar',
      axisTick: { show: false },
      axisLabel: { show: false },
      axisLine: { show: data.some((value) => value < 0), lineStyle: { color: '#e3eaf6' } },
    },
    yAxis: {
      type: 'value',
      show: false,
      min: type === 'line' ? ({ min, max }) => min - (max - min) * 0.5 : undefined,
    },
    series:
      type === 'line'
        ? [
            {
              type,
              name: title,
              data,
              color,
              smooth: 0.38,
              showSymbol: false,
              lineStyle: { width: 1.5 },
              areaStyle: { color: fade(color) },
              markPoint: {
                symbol: 'circle',
                symbolSize: 7,
                label: { show: false },
                itemStyle: { color, borderColor: 'white', borderWidth: 2 },
                data: [{ type: 'max', name: '峰值' }],
              },
            },
          ]
        : [
            {
              type,
              name: title,
              color,
              barWidth: '50%',
              itemStyle: {
                color: new graphic.LinearGradient(0, 0, 0, 1, [
                  { offset: 0, color },
                  { offset: 1, color: color + '62' },
                ]),
              },
              data: data.map((value) => ({
                value,
                itemStyle: {
                  opacity: value === peak ? 1 : value < 0 ? 0.48 : 0.8,
                  borderRadius: value < 0 ? [0, 0, 3, 3] : [3, 3, 0, 0],
                },
              })),
            },
          ],
  };
}

/**
 * 小图始终展示近两周，读数和环比由同一组样例生成。
 */
export function getIndicators() {
  const dates = getDates(14);
  return INDICATORS.map((item) => {
    const value = item.values.at(-1)!;
    const previous = item.values.at(-2)!;
    const rate = ((value - previous) / Math.abs(previous)) * 100;
    const growth = item.kind === 'growth';
    return {
      title: item.title,
      value: (growth && value > 0 ? '+' : '') + value.toLocaleString('zh-CN') + item.unit,
      decreased: rate < 0,
      change: (rate > 0 ? '+' : '') + rate.toFixed(1) + '%',
      changeColor: growth ? '#bc560b' : '#078c59',
      option: getIndicatorOption(item, dates),
    };
  });
}
