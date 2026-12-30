# 命名

名字要让读者看出对象、动作和作用范围。一个概念在页面、接口和共享类型中使用同一词根。

| 对象                      | 约定                                               | 示例                                                |
| ------------------------- | -------------------------------------------------- | --------------------------------------------------- |
| 普通文件、目录            | kebab-case                                         | `user-form`、`use-user-list.ts`                     |
| NestJS 文件               | 领域名加职责后缀                                   | `health.controller.ts`、`health.controller.test.ts` |
| Vue 组件                  | 文件为 kebab-case，导入为 PascalCase，模板用短横线 | `user-avatar.vue`、`UserAvatar`、`<user-avatar />`  |
| 类型、接口、类            | PascalCase，接口无 I 前缀                          | `HealthStatus`、`UserQuery`                         |
| 函数、变量                | camelCase，函数从动词起笔                          | `getHealth`、`selectedIds`                          |
| 布尔值                    | 表达可以回答是或否的问题                           | `isLoading`、`hasNextPage`、`canEdit`               |
| 事件处理、组合函数、Store | `handle`、`use`、`use…Store`                       | `handleSave`、`useUserList`、`useSessionStore`      |
| 模块级固定值              | UPPER_SNAKE_CASE                                   | `PAGE_SIZE_OPTIONS`、`API_GET_USER_LIST`            |
| 样式                      | BEM 类名和语义化 CSS 变量                          | `.user-form__footer`、`--color-text-secondary`      |

## 边界与例外

- 保留框架约定的 `App.vue`、`index.vue`、`*.config.ts` 和工具生成文件名。
- 时间、时长、容量在含义不明确时标注单位，如 `timeoutMs`、`sizeBytes`。避免混用秒和毫秒。
- 查询、提交、删除并发时分别命名为 `isQuerying`、`isSubmitting`、`deletingId`。单一 `loading` 容易被另一项操作提前清掉。
- 外部协议使用固定字段名时，在适配边界做一次映射。保留约定的缩写，如 `userId`、`apiUrl`。
