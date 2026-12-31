# Vue 3.5 单文件组件

一个文件定义一个组件，使用 Composition API 和 `<script setup lang="ts">`。**先写模板，再写脚本，最后写样式**，省略空区块。打开文件先看页面结构，再追踪状态和行为。

## 模板与命名

- 页面、布局和子组件全部使用[具名文件](../common/naming.md)。文件名可以表达组件名时，直接使用 Vue 的名称推断。只有需要额外组件选项时才写 `defineOptions`。
- **SFC 模板中的组件统一用 PascalCase**，包括 `<AButton />`、`<SearchOutlined />`、`<RouterView />`、`<Transition />`、`<BaseEmpty />` 和 `<UserFormModal />`。自动导入与显式导入遵守相同规则。
- 原生元素以及 Vue 特殊元素 `<template>`、`<slot>`、`<component :is="…">` 保持小写。多词属性和事件监听用 kebab-case，如 `:selected-ids`、`@submit-success`。保留组件库定义的插槽名和指令参数。
- 只有基础组件参与本地自动扫描。业务组件显式导入。脚本导入按框架与第三方、应用服务与组合函数、业务组件、类型分组。

## 输入和事件

Vue 3.5 优先使用响应式 Props 解构和原生默认值。父组件持有选中记录，下面的 `UserSelectionBar.vue` 只负责发出清空请求。

```vue
<template>
  <AButton :disabled="disabled || !hasSelection" @click="handleClear">清空选择</AButton>
</template>

<script setup lang="ts">
interface Props {
  /**
   * 由父组件维护的已选记录标识。
   */
  selectedIds: readonly string[];
  /**
   * 批量操作期间可锁定选择，默认允许清空。
   */
  disabled?: boolean;
}

interface Emits {
  clear: [];
}

const { selectedIds, disabled = false } = defineProps<Props>();
const emit = defineEmits<Emits>();
const hasSelection = computed(() => selectedIds.length > 0);
const handleClear = () => emit('clear');
</script>
```

- 需要持续追踪解构属性时，向 `watch` 或组合函数传 getter，如 `watch(() => pageSize, handlePageSizeChange)`。只需要当次值时直接传值。详见 [Vue Props](https://vuejs.org/guide/components/props.html#reactive-props-destructure)。
- 使用 `Props` 和 `Emits` 描述输入输出，事件参数用命名元组。双向绑定用 `defineModel`。通过事件通知父组件替换复杂对象，避免直接修改传入记录。只暴露父组件确实需要的方法。

## 状态与副作用

- 组件负责渲染、事件和就近的状态。业务逻辑超过 20 行时，将响应式流程提取到 `useXxx.ts`，纯计算提取到普通函数。
- 简单状态用 `ref`，模板中重复的计算、筛选和排序用 `computed`。大列表使用 `shallowRef` 时替换引用，列表使用稳定业务键。
- DOM 引用匹配实际元素，第三方实例用官方类型。侦听器只观察必要字段。创建副作用的组件或组合函数负责取消过期请求、清理计时器和关闭连接。详见[错误处理](../common/error-handling.md)。
