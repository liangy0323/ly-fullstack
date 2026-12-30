# SCSS 与 Element Plus

后台统一使用 SCSS、BEM 和 CSS 变量。视觉取舍见[设计指南](../../design/admin.md)。编译方式以 [Rsbuild 公共配置](../../../apps/admin/build/rsbuild.base.config.ts) 为准。

## 两条加载路径

| 路径                       | 入口                                                                              | 可以放什么                                              |
| -------------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------- |
| 每个 SCSS 编译单元自动注入 | [element-plus/index.scss](../../../apps/admin/src/assets/element-plus/index.scss) | 只转发变量、函数和 mixin，当前以 `lyTheme` 命名空间加载 |
| 整个应用加载一次           | [styles/index.scss](../../../apps/admin/src/assets/styles/index.scss)             | 全局基础样式、选择器、主题变量声明、组件覆盖、动画      |

1. 修改 Element Plus 编译变量时，在 [modules/var.scss](../../../apps/admin/src/assets/element-plus/modules/var.scss) 的 `@forward … with` 中集中配置。该文件当前只转发上游变量。
2. 需要实际输出 CSS 的规则从 [main.ts](../../../apps/admin/src/main.ts) 已加载的全局入口聚合。`:root`、`@font-face`、`@keyframes` 和普通选择器都不能进入自动注入链。
3. Vue 模板组件与服务 API 由 `ElementPlusResolver` 按需引入 Sass。不要再引入全量 CSS 或手写组件样式路径。类型使用 `import type`，语言包继续显式导入。

## 局部样式

简单组件使用 scoped SCSS。超过 50 行或需要拆模块时提取到同目录 SCSS，保持原作用域。页面用 `.page-…`，基础组件用 `.base-…`。颜色、边框、阴影优先复用语义变量。新增主题时通过根节点变量切换，避免逐个组件改色。

```scss
.user-form {
  &__footer {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
    border-top: 1px solid var(--el-border-color-light);
  }
}
```

禁止使用 `:deep()` 穿透子组件。优先使用组件公开的属性、插槽或 CSS 变量。必须覆盖内部结构时，在全局样式模块用业务 Block 限定作用范围。弹层挂到 body 时，把作用域类直接交给弹层。通用覆盖和单页覆盖分开维护。

## 如何验证

同时打开使用同一组件的两个场景，检查 hover、焦点、禁用和错误态。构建后检查目标 CSS 是否重复输出，确认第二个页面没有继承仅供第一个页面使用的覆盖。
