import { nextTick, ref } from 'vue';

// 同一次预览的布局、组件库和图表共用明暗状态，切换路由时保留。
const isDark = ref(true);

function switchMode() {
  isDark.value = !isDark.value;
  return nextTick();
}

/**
 * 鼠标和键盘操作都以按钮中心为圆心，半径覆盖视口最远的角。
 */
async function toggleMode(event: MouseEvent) {
  if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return switchMode();
  }

  const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const origin = `${x}px ${y}px`;
  const transition = document.startViewTransition(switchMode);
  try {
    await transition.ready;
  } catch {
    // 连续切换或页面转入后台时浏览器可能跳过快照，主题更新仍会执行。
    return;
  }
  document.documentElement.animate(
    { clipPath: [`circle(0 at ${origin})`, `circle(${radius}px at ${origin})`] },
    { duration: 520, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' },
  );
}

export function useColorMode() {
  return { isDark, toggleMode };
}
