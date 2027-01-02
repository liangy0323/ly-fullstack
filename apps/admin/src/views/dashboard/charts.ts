import { graphic } from '@repo/charts';

import { getDailyChange, getDates, INDICATORS } from './metrics';

import type { ChartOption } from '@repo/charts';
import type { getMetrics } from './metrics';

// ECharts 画布不继承页面的 CSS 配色，切换模式时同步刷新坐标轴和提示框。
export function getChartTheme(dark: boolean) {
  return {
    axis: dark ? '#9caac3' : '#687996',
    line: dark ? '#303849' : '#dce3f1',
    grid: dark ? '#282f3c' : '#edf1f9',
    marker: dark ? '#171a23' : 'white',
    zero: dark ? '#2b303e' : '#e3eaf6',
    barFade: dark ? 'a8' : '62',
    negativeOpacity: dark ? 0.7 : 0.48,
    tooltip: {
      confine: true,
      backgroundColor: dark ? 'rgba(32,37,48,.97)' : 'rgba(255,255,255,.97)',
      borderColor: dark ? '#384358' : '#e1e8f5',
      borderRadius: 7,
      padding: [8, 12],
      textStyle: { color: dark ? '#e6eaf4' : '#293c5c', fontSize: 12 },
    },
  };
}

type ChartTheme = ReturnType<typeof getChartTheme>;

const fade = (color: string) =>
  new graphic.LinearGradient(0, 0, 0, 1, [
    { offset: 0, color: color + '38' },
    { offset: 1, color: color + '00' },
  ]);

/**
 * 三项访问指标共用日期轴，指针悬停时按同一天对比数值。
 */
export const getTrendOption = ({ dates, series }: ReturnType<typeof getMetrics>, theme: ChartTheme): ChartOption => ({
  grid: { top: 10, right: 21, left: 48, bottom: 28 },
  tooltip: {
    ...theme.tooltip,
    trigger: 'axis',
    axisPointer: { lineStyle: { color: '#91b1fa', type: 'dashed' } },
  },
  xAxis: {
    type: 'category',
    data: dates,
    boundaryGap: false,
    axisLabel: { color: theme.axis, fontSize: 11, margin: 12, hideOverlap: true },
    axisTick: { show: false },
    axisLine: { lineStyle: { color: theme.line } },
  },
  yAxis: {
    type: 'value',
    splitNumber: 5,
    axisLabel: { color: theme.axis, fontSize: 11, margin: 10 },
    splitLine: { lineStyle: { color: theme.grid } },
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
    itemStyle: { borderColor: theme.marker, borderWidth: 2 },
    lineStyle: { width: 1.6 },
    areaStyle: { color: fade(color), opacity: 0.36 },
  })),
});

/**
 * 中心读数由页面渲染，悬停扇区时仍能看到总量。
 */
export const getDeviceOption = (devices: ReturnType<typeof getMetrics>['devices'], theme: ChartTheme): ChartOption => ({
  tooltip: { ...theme.tooltip, trigger: 'item', formatter: '{b}  {c}  ({d}%)' },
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
  theme: ChartTheme,
): ChartOption {
  const data = [...values];
  const peak = Math.max(...data);
  return {
    grid: { top: 7, bottom: 3, left: 0, right: 0 },
    tooltip: {
      ...theme.tooltip,
      trigger: 'axis',
      formatter: '{b}<br/>{a}  {c}' + unit,
      padding: [4, 8],
    },
    xAxis: {
      type: 'category',
      data: dates,
      boundaryGap: type === 'bar',
      axisTick: { show: false },
      axisLabel: { show: false },
      axisLine: { show: data.some((value) => value < 0), lineStyle: { color: theme.zero } },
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
                itemStyle: { color, borderColor: theme.marker, borderWidth: 2 },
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
                  { offset: 1, color: color + theme.barFade },
                ]),
              },
              data: data.map((value) => ({
                value,
                itemStyle: {
                  opacity: value === peak ? 1 : value < 0 ? theme.negativeOpacity : 0.8,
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
export function getIndicators(theme: ChartTheme) {
  const dates = getDates(14);
  return INDICATORS.map((item) => {
    const value = item.values.at(-1)!;
    const previous = item.values.at(-2)!;
    const growth = item.kind === 'growth';
    return {
      title: item.title,
      value: (growth && value > 0 ? '+' : '') + value.toLocaleString('zh-CN') + item.unit,
      ...getDailyChange(value, previous),
      changeColor: growth ? 'var(--growth)' : 'var(--positive)',
      option: getIndicatorOption(item, dates, theme),
    };
  });
}
