# SCSS 与 Antdv Next

后台统一使用 SCSS、BEM 和 CSS 变量。视觉取舍见[设计指南](../../design/admin.md)。编译方式以 [Rsbuild 公共配置](../../../apps/admin/build/rsbuild.base.config.ts) 为准。

## 主题与样式入口

1. [constants/modules/theme.ts](../../../apps/admin/src/constants/modules/theme.ts) 集中维护 Antdv Next 主题。全局主色等放在 `token`，单个组件的差异放在 `components`。通过 `ThemeConfig` 检查配置类型。
2. [App.vue](../../../apps/admin/src/App.vue) 在 `<AConfigProvider>` 上设置主题和简体中文，内部的 `<AApp>` 为子组件提供消息、通知与对话框上下文。需要继承主题的服务在子组件中通过 `App.useApp()` 获取。
3. 模板中的组件与图标由 `AntdvNextResolver` 按需解析。Antdv Next 在运行时注入组件样式，无需导入整库 CSS。脚本中的组件库 API、类型和语言包显式导入。
4. [main.ts](../../../apps/admin/src/main.ts) 只加载一次[全局 SCSS 入口](../../../apps/admin/src/assets/styles/index.scss)。全局选择器、字体和动画从该入口聚合，局部样式按需使用 `@use`。

## 局部样式

默认在 SFC 末尾使用 `<style scoped lang="scss">`。样式影响组件阅读时，提取到同目录的同名文件，如 `AppHeader.vue` 用 `<style scoped lang="scss" src="./AppHeader.scss"></style>` 引入样式。拆分取决于职责和可读性，不设行数阈值。多个组件确实共用的规则再提取到公共样式模块。

页面用 `.page-…`，基础组件用 `.base-…`。颜色、边框、阴影优先复用主题提供的语义变量。

```scss
.user-form {
  &__footer {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
    border-top: 1px solid var(--ant-color-border-secondary);
  }
}
```

## 调整组件库样式

禁止用 `:deep()` 穿透子组件。依赖内部 DOM 层级会使样式在组件升级时失效，挂载到 body 的弹层还可能脱离父组件作用域。按影响范围选择公开能力。

1. 全局视觉用主题 `token`，同类控件共性用 `components` 下的组件级配置。
2. 局部差异用公开属性、插槽、语义化 `classNames` 或 `styles`。以当前组件实际支持的 API 为准。
3. 弹层使用该组件提供的根类名或弹层类名入口。仍需覆盖时，在全局 SCSS 模块中用明确的业务类限定范围，避免无前缀的全站覆盖。

## 如何验证

同时打开使用同一组件的两个场景，检查 hover、焦点、禁用和错误态。构建后检查目标 CSS 是否重复输出，确认第二个页面没有继承仅供第一个页面使用的覆盖。
