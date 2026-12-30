# Vue 组件

管理后台使用 Vue 3 Composition API。一个文件只定义一个组件。按 `<template>`、`<script setup lang="ts">`、`<style scoped lang="scss">` 排列，省略空区块。现有根组件见 [App.vue](../../../apps/admin/src/App.vue)。

## 组件边界

- 组件负责渲染、事件和就近的交互状态。业务逻辑超过 20 行时，响应式流程抽到 `use-*.ts`，纯计算抽到普通函数。
- 导入按框架与第三方、应用服务与组合函数、业务组件、类型分组。只在实际需要时写分组注释。组件在脚本中用 PascalCase，模板里用 kebab-case。
- 使用 `Props`、`Emits` 命名输入输出类型。通过 `props.xxx` 读取输入，默认值用 `withDefaults`。双向绑定使用 `defineModel`，复杂对象的变更通过事件通知父组件。
- 事件参数使用命名元组，操作函数以 `handle` 开头。只用 `defineExpose` 暴露父组件确实需要的最少方法。

## 示例

此示例只演示输入、事件和派生状态。父组件拥有选中项，子组件只发出清空请求。

```vue
<template>
  <el-button :disabled="!hasSelection" @click="handleClear">清空选择</el-button>
</template>

<script setup lang="ts">
interface Props {
  /**
   * 由父组件维护的已选记录标识。
   */
  selectedIds: readonly string[];
}

interface Emits {
  clear: [];
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();
const hasSelection = computed(() => props.selectedIds.length > 0);
const handleClear = () => emit('clear');
</script>
```

## 状态与副作用

- 简单状态用 `ref`，派生值用 `computed`。大列表采用 `shallowRef` 时通过替换引用触发更新。列表使用稳定业务键。
- 在模板里保持表达式简短。需要反复计算的筛选、排序或格式化放入派生数据。
- 侦听器只观察必要字段，异步副作用处理过期结果。DOM 引用使用匹配的元素类型，第三方实例使用官方实例类型。
- 创建副作用的组合函数负责注销。把请求取消、计时器清理和长连接关闭放在对应的失效或卸载时机。详细场景见[错误处理](../common/error-handling.md)。
