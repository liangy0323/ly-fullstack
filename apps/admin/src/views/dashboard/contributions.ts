/**
 * 按本地日历生成近 365 天的演示记录，同一天刷新时保留相同的贡献数。
 */
export function getContributions(today = new Date()) {
  const start = new Date(today);
  start.setDate(start.getDate() - 364);
  const offset = (start.getDay() + 6) % 7;
  const formatter = new Intl.DateTimeFormat('zh-CN', { month: 'long', day: 'numeric', weekday: 'short' });
  const months: { week: number; label: string }[] = [];
  let total = 0;
  let active = 0;
  let streak = 0;
  let longest = 0;
  const days = Array.from({ length: 365 }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    const week = Math.floor((index + offset) / 7);
    const weekday = (index + offset) % 7;
    if (date.getDate() === 1 && week < 51) months.push({ week, label: date.getMonth() + 1 + '月' });

    const seed = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;
    const sample = Math.sin(seed * 78.233) * 43758.5453;
    const intensity = (sample - Math.floor(sample)) * (weekday < 5 ? 1 : 0.64);
    const count = Math.floor(intensity ** 2 * 24);
    total += count;
    if (count) active++;
    streak = count ? streak + 1 : 0;
    longest = Math.max(longest, streak);
    const level = [1, 5, 10, 18].filter((threshold) => count >= threshold).length;
    const label = formatter.format(date);
    return { week, weekday, label, count, level };
  });
  return { days, months, total, active, longest };
}
