import { MENU_ROWS } from '@/utils/menu';

// 最近 60 天的本地样例，末项为今天。
const VISITS = [
  3270, 4710, 6300, 5290, 6850, 5090, 4530, 5470, 5120, 7180, 6420, 4810, 3610, 5320, 5150, 4310, 5100, 7280, 4610,
  6470, 5370, 3240, 4560, 5620, 6130, 4510, 5820, 4820, 5130, 5250, 4310, 6010, 5270, 6610, 4720, 5120, 6510, 6280,
  5340, 4170, 5720, 6820, 5150, 7430, 6690, 5020, 3240, 4580, 4160, 6720, 5550, 4860, 5640, 8320, 6770, 5350, 6930,
  6410, 7530, 7910,
];

const SERIES = [
  { name: '浏览量', shares: [0.562, 0.315], values: VISITS },
  { name: '访客数', shares: [0.436, 0.472], values: VISITS.map((v, i) => Math.round(v * (0.36 + (i % 5) * 0.045))) },
  { name: '新增用户', shares: [0.329, 0.519], values: VISITS.map((v, i) => Math.round(v * (0.015 + (i % 3) * 0.005))) },
];

const todayNew = SERIES[2].values.at(-1)!;
const totalUsers = 12846;

/** 今日数据与趋势图使用同一天的样例值，切换统计周期时保持不变。 */
export const DAILY_STATS = [
  { title: '用户总数', value: totalUsers, previous: totalUsers - todayNew, kind: 'group' },
  { title: '今日新增', value: todayNew, previous: SERIES[2].values.at(-2)!, kind: 'signup' },
  { title: '今日访问量', value: VISITS.at(-1)!, previous: VISITS.at(-2)!, kind: 'visits' },
  { title: '在线人数', value: 386, previous: 402, kind: 'online' },
] as const;

export const RECENT_OPERATIONS = [
  { user: '林知远', module: '角色管理', action: '更新了「运营专员」的菜单权限', time: '5 分钟前' },
  { user: '陈雨晴', module: '用户管理', action: '为张明开通了管理后台账号', time: '18 分钟前' },
  { user: '陆泽宇', module: '菜单管理', action: '将「登录日志」移至日志审计分组', time: '32 分钟前' },
  { user: '苏可', module: '部门管理', action: '在研发中心下新增前端组', time: '1 小时前' },
];

const DEVICES = [
  { name: '桌面端', color: '#4279fa' },
  { name: '移动端', color: '#81acff' },
  { name: '平板端', color: '#bed7ff' },
];

const sum = (values: number[]) => values.reduce((acc, v) => acc + v, 0);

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
export function getRanking(views: number) {
  return PAGE_SHARES.flatMap(({ name, share }) => {
    const page = MENU_ROWS.find(({ item }) => item.name === name)?.item;
    return page?.type === 'MENU' ? [{ name, title: page.title, value: Math.round(views * share) }] : [];
  });
}

/**
 * 按本地日期截取等长对比区间，折线与右侧终端分布始终统计同一个指标。
 */
export function getMetrics(days: number) {
  const today = new Date();
  const dates = Array.from({ length: days }, (_, i) => {
    const day = new Date(today);
    day.setDate(day.getDate() - days + 1 + i);
    return [day.getMonth() + 1, day.getDate()].map((v) => String(v).padStart(2, '0')).join('/');
  });
  const series = SERIES.map(({ name, shares, values }) => {
    const data = values.slice(-days);
    const total = sum(data);
    const previous = sum(values.slice(-2 * days, -days));
    const change = previous ? ((total - previous) / previous) * 100 : null;
    return { name, data, total, change, shares };
  });
  return { dates, series };
}

/**
 * 最后一项吸收四舍五入的尾差，保持合计与趋势总数一致。
 */
export function getDevices(total: number, shares: number[]) {
  let remaining = total;
  return DEVICES.map(({ name, color }, i) => {
    const value = i === DEVICES.length - 1 ? remaining : Math.round(total * shares[i]);
    remaining -= value;
    return { name, color, value, percent: total ? ((value / total) * 100).toFixed(1) : '0.0' };
  });
}
