# 文件与标识符命名

从文件名就能看出组件或函数的职责。一个概念从页面到接口、服务、测试沿用同一词根。

## 文件与目录

| 对象                       | 项目约定                                           | 示例                                                            |
| -------------------------- | -------------------------------------------------- | --------------------------------------------------------------- |
| 目录、普通 TypeScript 文件 | kebab-case                                         | `user-management/`、`format-date.ts`                            |
| Vue 页面                   | PascalCase，按职责以 `Page` 结尾                   | `LoginPage.vue`、`UserListPage.vue`                             |
| Vue 布局及其部件           | 布局用 `Layout` 后缀，应用级部件用 `App` 前缀      | `AdminLayout.vue`、`AppSidebar.vue`                             |
| 基础组件、业务组件         | 通用基础组件用 `Base` 前缀，业务组件用领域名加职责 | `BaseEmpty.vue`、`UserRoleDrawer.vue`                           |
| 组件独立样式               | 沿用组件文件名和大小写，放在组件旁                 | `AppHeader.vue`、`AppHeader.scss`                               |
| Vue 组合函数               | camelCase，文件名与主导出函数同名                  | `useUserList.ts` → `useUserList`                                |
| Store、API、服务、路由     | 按领域或职责命名，多个单词用短横线                 | `stores/auth.ts`、`api/system/user.ts`、`services/admin-api.ts` |
| NestJS 模块与 DTO          | kebab-case 加职责后缀                              | `user.service.ts`、`create-user.dto.ts`                         |
| 测试                       | 保留被测文件主名和大小写，统一追加 `.test.ts`      | `health.controller.test.ts`、`useUserList.test.ts`              |

所有手写 Vue 单文件组件都要具名，**禁止使用 `index.vue`，包括路由入口**。保留根组件 `App.vue`、TypeScript 模块入口 `index.ts`、工具配置及生成文件的约定。组件文件、导入名和[模板标签](../frontend/vue.md)使用相同拼写。仅变更大小写时通过临时文件名分两次重命名，核对 Git 记录与导入路径。

## 代码中的名字

- 类型、接口和类用 PascalCase。接口省略 `I` 前缀，如 `UserQuery`。函数和变量用 camelCase。函数以动词开头，如 `getUserList`。
- 操作处理函数用 `handleSave`，组合函数用 `useUserList`，Store 用 `useAuthStore`。模块级固定值使用 `UPPER_SNAKE_CASE`。
- 布尔值表达判断，如 `hasNextPage`、`canEdit`。并发查询、提交和删除分别用 `isQuerying`、`isSubmitting`、`deletingId`，避免状态互相覆盖。
- 单位有歧义时写进名字，如 `timeoutMs`、`sizeBytes`。外部协议字段在适配边界映射，保留 `userId`、`apiUrl` 等惯用缩写。
- SCSS 使用 BEM 类名和语义变量，如 `.user-form__footer`、`--shell-muted`。
