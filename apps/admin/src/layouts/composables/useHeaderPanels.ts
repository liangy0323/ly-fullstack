import { useRoute } from 'vue-router';

/**
 * 原生 popover 负责互斥、外部点击和 Esc。浮层紧跟对应按钮，窄屏时靠视口右侧对齐。
 */
export function useHeaderPanels() {
  const route = useRoute();
  const activePanel = shallowRef<HTMLElement>();
  const closePanel = () => activePanel.value?.hidePopover();

  const alignPanel = () => {
    const panel = activePanel.value;
    const anchor = panel?.previousElementSibling?.getBoundingClientRect();
    if (!panel || !anchor) return;
    panel.style.setProperty('--panel-top', anchor.bottom + 9 + 'px');
    panel.style.setProperty('--panel-right', window.innerWidth - anchor.right + 'px');
  };

  const handleToggle = (event: Event) => {
    const panel = event.currentTarget as HTMLElement;
    if ((event as ToggleEvent).newState === 'open') {
      activePanel.value = panel;
      alignPanel();
    } else if (activePanel.value === panel) {
      activePanel.value = undefined;
    }
  };

  watch(() => route.fullPath, closePanel);
  onMounted(() => window.addEventListener('resize', alignPanel));
  onUnmounted(() => window.removeEventListener('resize', alignPanel));
  return { activePanel, handleToggle, closePanel };
}
