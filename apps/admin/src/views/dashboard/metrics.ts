import { MENU_ROWS } from '@/utils/menu';

// 按日对齐三条曲线，末项为今天。日期选择仅影响访问统计及其分布、排行。
const SERIES = [
  {
    name: '浏览量',
    color: '#4279fa',
    values: [
      5130, 5250, 4310, 6010, 5270, 6610, 4720, 5120, 6510, 6280, 5340, 4170, 5720, 6820, 5150, 7430, 3270, 4820, 4610,
      5340, 6760, 5640, 5100, 6030, 7960, 6290, 5840, 8423, 5977, 7910,
    ],
  },
  {
    name: '访客数',
    color: '#24c49c',
    values: [
      3010, 3320, 2950, 3870, 3270, 4250, 3030, 3490, 3950, 3480, 3170, 2800, 3740, 4380, 3660, 4750, 1810, 2940, 2820,
      3420, 4480, 4160, 3500, 4160, 5100, 4570, 4620, 5298, 4010, 5660,
    ],
  },
  {
    name: '活跃用户',
    color: '#a270ff',
    values: [
      1580, 1830, 1640, 2150, 1900, 2540, 1840, 1920, 1970, 1910, 1630, 1400, 1920, 2450, 2130, 2730, 790, 1480, 1220,
      1630, 2100, 1790, 1490, 1850, 2580, 2080, 2170, 2917, 2380, 2660,
    ],
  },
];

/**
 * 昨日为零时没有可比较的基数。
 */
export function getDailyChange(value: number, previous: number) {
  const rate = previous ? ((value - previous) / Math.abs(previous)) * 100 : 0;
  return {
    direction: Math.sign(rate),
    change: previous ? (rate > 0 ? '+' : '') + rate.toFixed(1) + '%' : '—',
  };
}

const USER_TOTAL = 12846;
const NET_GROWTH = 176;

/**
 * 今日概览独立于趋势周期，用户总数和访问量与下方的净增长、浏览量样例对齐。
 */
export const DAILY_STATS = (
  [
    { title: '用户总数', value: USER_TOTAL, previous: USER_TOTAL - NET_GROWTH, kind: 'group' },
    { title: '今日新增', value: 198, previous: 188, kind: 'signup' },
    { title: '今日访问量', value: SERIES[0].values.at(-1)!, previous: SERIES[0].values.at(-2)!, kind: 'visits' },
    { title: '在线人数', value: 386, previous: 391, kind: 'online' },
  ] as const
).map((stat) => ({ ...stat, ...getDailyChange(stat.value, stat.previous) }));

export const RESPONSE_TIME = 42;

/**
 * 最近两周的独立样例。变化率按最后两天计算，响应耗时下降表示改善。
 */
export const INDICATORS = [
  {
    kind: 'retention',
    title: '用户留存率',
    unit: '%',
    color: '#4279fa',
    type: 'line',
    values: [61, 62.5, 61.8, 64.6, 64.2, 65, 63.7, 67.4, 66.3, 65.9, 68.2, 69.5, 67.3, 68.4],
  },
  {
    kind: 'requests',
    title: '接口请求量',
    unit: '',
    color: '#32bd79',
    type: 'bar',
    values: [45100, 52400, 46300, 54800, 68200, 64400, 86900, 73300, 97200, 60800, 52100, 83100, 76550, 86429],
  },
  {
    kind: 'responseTime',
    title: '平均响应时间',
    unit: ' ms',
    color: '#a270ff',
    type: 'line',
    values: [33, 39, 37, 41, 48, 46, 40, 41, 39, 35, 38, 47, 46, RESPONSE_TIME],
  },
  {
    title: '用户净增长',
    kind: 'growth',
    unit: '',
    color: '#ff983f',
    type: 'bar',
    values: [-42, -76, 69, 97, 62, 37, -56, -82, 47, 65, 105, -44, 142, NET_GROWTH],
  },
] as const;

export const RECENT_OPERATIONS = [
  { user: '林知远', prefix: '更新了', target: '运营专员', suffix: '的菜单权限', time: '5 分钟前' },
  { user: '陈雨晴', prefix: '为', target: '张明', suffix: '开通了管理后台账号', time: '18 分钟前' },
  { user: '陆泽宇', prefix: '将', target: '登录日志', suffix: '移至日志审计分组', time: '32 分钟前' },
  { user: '苏可', prefix: '在研发中心下新增', target: '前端组', suffix: '', time: '1 小时前' },
];

const DEVICES = [
  { name: '桌面端', color: '#5487ff', share: 0.562 },
  { name: '移动端', color: '#5dcea4', share: 0.315 },
  { name: '平板端', color: '#b998ff', share: 0.123 },
];

const PAGE_SHARES = [
  { name: 'SystemUsers', share: 0.247 },
  { name: 'Overview', share: 0.193 },
  { name: 'SystemMenu', share: 0.126 },
  { name: 'MonitorServices', share: 0.094 },
  { name: 'OperationLogs', share: 0.062 },
];

/**
 * 排行只展示菜单里仍然可跳转的页面，按当期总浏览量生成演示读数。
 */
function getRanking(views: number) {
  return PAGE_SHARES.flatMap(({ name, share }) => {
    const page = MENU_ROWS.find(({ item }) => item.name === name)?.item;
    return page?.type === 'MENU' ? [{ name, title: page.title, value: Math.round(views * share) }] : [];
  });
}

/**
 * 使用本地日期，避免跨时区显示前一天。
 */
export function getDates(days: number) {
  const today = new Date();
  return Array.from({ length: days }, (_, i) => {
    const date = new Date(today);
    date.setDate(today.getDate() - days + 1 + i);
    return [date.getMonth() + 1, date.getDate()].map((v) => String(v).padStart(2, '0')).join('/');
  });
}

/**
 * 终端分布与排行统一按当期浏览量计算。
 */
export function getMetrics(days: number) {
  const dates = getDates(days);
  const series = SERIES.map(({ name, color, values }) => ({ name, color, data: values.slice(-days) }));
  const total = series[0].data.reduce((sum, value) => sum + value, 0);
  let remaining = total;
  const devices = DEVICES.map(({ name, color, share }, i) => {
    const value = i === DEVICES.length - 1 ? remaining : Math.round(total * share);
    remaining -= value;
    return { name, color, value, percent: total ? ((value / total) * 100).toFixed(1) : '0.0' };
  });
  return { dates, series, total, devices, ranking: getRanking(total) };
}
