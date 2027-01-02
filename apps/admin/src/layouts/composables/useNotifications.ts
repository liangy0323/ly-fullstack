import { AppstoreOutlined, CloudServerOutlined, SafetyCertificateOutlined, TeamOutlined } from '@antdv-next/icons';

const NOTICES = [
  {
    id: 1,
    title: '菜单配置已更新',
    summary: '系统管理下的菜单顺序已调整',
    text: '系统管理下的菜单顺序已调整，可前往菜单管理预览最新的导航结构。',
    time: '5 分钟前',
    icon: AppstoreOutlined,
    kind: 'menu',
    route: 'SystemMenu',
    link: '查看菜单',
  },
  {
    id: 2,
    title: '服务巡检完成',
    summary: '管理端和公共接口均运行正常',
    text: '管理端与公共接口均运行正常，最近一次健康检查未发现异常。',
    time: '26 分钟前',
    icon: CloudServerOutlined,
    kind: 'service',
    route: 'MonitorServices',
    link: '查看服务监控',
  },
  {
    id: 3,
    title: '新成员加入团队',
    summary: '研发中心新增 2 名成员，请确认角色',
    text: '研发中心新增 2 名成员，请在用户管理中确认成员的角色与访问范围。',
    time: '1 小时前',
    icon: TeamOutlined,
    kind: 'team',
    route: 'SystemUsers',
    link: '查看用户管理',
  },
  {
    id: 4,
    title: '管理员账户登录',
    summary: '登录设备为 Windows · Chrome',
    text: '管理员在 Windows 设备上使用 Chrome 登录了控制台，详细信息可在登录日志中查看。',
    time: '昨天 18:32',
    icon: SafetyCertificateOutlined,
    kind: 'login',
    route: 'LoginLogs',
    link: '查看登录日志',
  },
];

/**
 * 已读状态只在当前控制台预览期间保留。
 */
export function useNotifications() {
  const readIds = reactive(new Set([4]));
  const notices = computed(() => NOTICES.map((item) => ({ ...item, read: readIds.has(item.id) })));
  const unreadCount = computed(() => notices.value.filter((item) => !item.read).length);
  const markRead = (id: number) => readIds.add(id);
  const markAllRead = () => NOTICES.forEach(({ id }) => markRead(id));

  return { notices, unreadCount, markRead, markAllRead };
}

export type Notice = (typeof NOTICES)[number] & { read: boolean };
