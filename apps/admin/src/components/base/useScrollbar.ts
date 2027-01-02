type Axis = 'vertical' | 'horizontal';

interface ScrollBar {
  axis: Axis;
  size: number;
  offset: number;
  travel: number;
  range: number;
}

// 轨道两端各留 4px。长列表保留可拖拽的最小滑块，滚动距离按实际剩余行程映射。
function measure(axis: Axis, visible: number, total: number, scroll: number): ScrollBar {
  const length = Math.max(0, visible - 8);
  const range = Math.max(0, total - visible);
  const minimum = Math.min(24, length / 2);
  const size = Math.max(minimum, (length * visible) / (total || 1));
  const travel = length - size;
  const progress = range ? Math.min(1, Math.max(0, scroll / range)) : 0;
  return { axis, size, offset: travel * progress, travel, range };
}

/**
 * 原生容器负责滚动，覆盖在边缘的轨道只同步位置和处理指针操作。
 */
export function useScrollbar() {
  const viewport = useTemplateRef<HTMLDivElement>('viewport');
  const content = useTemplateRef<HTMLDivElement>('content');
  const bars = shallowRef<ScrollBar[]>([]);
  const dragging = ref<Axis>();
  let grabOffset = 0;
  let observer: ResizeObserver;

  function update() {
    const el = viewport.value;
    if (!el) return;
    bars.value = [
      measure('vertical', el.clientHeight, el.scrollHeight, el.scrollTop),
      measure('horizontal', el.clientWidth, el.scrollWidth, el.scrollLeft),
    ].filter((bar) => bar.range && bar.travel);
    // 拖动过程中窗口放大可能直接移除轨道，此时元素收不到 lostpointercapture。
    if (dragging.value && !bars.value.some((bar) => bar.axis === dragging.value)) dragging.value = undefined;
  }

  function position(event: PointerEvent, axis: Axis) {
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    return axis === 'vertical' ? event.clientY - rect.top : event.clientX - rect.left;
  }

  function handleMove(event: PointerEvent, bar: ScrollBar) {
    const el = viewport.value;
    const track = event.currentTarget as HTMLElement;
    if (!el || dragging.value !== bar.axis || !track.hasPointerCapture(event.pointerId)) return;
    const progress = (position(event, bar.axis) - grabOffset) / bar.travel;
    el[bar.axis === 'vertical' ? 'scrollTop' : 'scrollLeft'] = progress * bar.range;
  }

  function handlePress(event: PointerEvent, bar: ScrollBar) {
    if (event.button !== 0 || !event.isPrimary || dragging.value) return;
    const track = event.currentTarget as HTMLElement;
    event.preventDefault();
    track.setPointerCapture(event.pointerId);
    dragging.value = bar.axis;
    // 点击空白轨道时滑块居中，直接拖动时保留原抓取位置。
    grabOffset = event.target === track ? bar.size / 2 : position(event, bar.axis) - bar.offset;
    handleMove(event, bar);
  }

  function handleWheel(event: WheelEvent) {
    const el = viewport.value;
    if (!el || event.ctrlKey) return;
    event.preventDefault();
    const unit =
      event.deltaMode === WheelEvent.DOM_DELTA_PAGE
        ? el.clientHeight
        : event.deltaMode === WheelEvent.DOM_DELTA_LINE
          ? 16
          : 1;
    el.scrollBy(event.deltaX * unit, event.deltaY * unit);
  }

  onMounted(() => {
    observer = new ResizeObserver(update);
    observer.observe(viewport.value!);
    observer.observe(content.value!);
    update();
  });
  onBeforeUnmount(() => observer.disconnect());

  return { bars, dragging, update, handlePress, handleMove, handleWheel };
}
