# LY Fullstack 协作约定

从[项目入口](./README.md)确认可运行能力，从[文档索引](./docs/README.md)选择任务所需的规范。管理后台已有中台布局和 Vue Router，登录及业务页仍为占位，两套 NestJS 服务各自提供健康检查。文档中标记为接入约定或设计方案的内容不能当作已有实现。

## 工作方式

1. 先确认工作区、分支、相关代码和未提交修改。明确假设与验收结果。多步任务说明简要计划，目标有关键歧义时先澄清。
2. 优先保证正确性和可读性。先找现有实现，再考虑标准库、平台能力和已有依赖。按真实复用需求抽象，优先显式依赖和组合。
3. 限定修改范围。保留他人改动，只清理本次引入的无用代码。同步更新受影响的中文注释、测试和文档。
4. 用可复现的失败场景验证修复。每个模块都检查资源释放、空数据、失败恢复、重复操作和异步竞态。

## 架构边界

- 依赖从应用指向包。禁止跨应用导入源码，管理 API 与默认 API 的认证、守卫、会话和业务模块各自独立。
- NestJS 仅通过 `import type` 从 `@repo/shared/types` 引入共享类型。数据库包限服务端使用，不依赖 NestJS。禁止把 Prisma 类型直接传到前端。图表包不承载业务组件。
- 本地端口和健康路径由 [workspace.config.json](./workspace.config.json) 维护。服务允许 `PORT` 覆盖。不要在源码另设本地默认值。
- Vue 使用 Composition API，一文件一个具名组件，禁用 `index.vue`。组件文件和模板组件标签统一 PascalCase，页面用 `Page` 后缀。按模板、脚本、样式排序。业务逻辑超过 20 行抽到组合函数或辅助函数。
- 优先推断类型，禁止新增显式 `any`，DTO 也遵守此规则。业务请求校验统一用 NestJS 12 的 `StandardSchemaValidationPipe` 和 Zod，Schema 留在对应服务内。
- 后台统一使用 Rsbuild、Antdv Next 和 SCSS。外部 UI 仅供参考，禁止带入其构建体系和业务组件。
- 各后端使用独立请求实例和拦截器。演示能力集中在可删除的 `apps/admin/demo/`，正式代码不依赖演示目录。

## 按任务阅读

| 任务       | 规范                                                                                                                                                             |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 通用       | [注释](./docs/standards/common/comment.md)、[自查](./docs/standards/common/code-review.md)                                                                       |
| 文件与类型 | [命名](./docs/standards/common/naming.md)、[目录](./docs/standards/common/directory.md)、[TypeScript](./docs/standards/common/typescript.md)                     |
| 后台开发   | [Admin](./docs/standards/frontend/admin.md)、[Vue](./docs/standards/frontend/vue.md)、[样式](./docs/standards/frontend/style.md)、[设计](./docs/design/admin.md) |
| 状态与请求 | [Pinia](./docs/standards/frontend/pinia.md)、[Axios](./docs/standards/frontend/axios.md)、[异常](./docs/standards/common/error-handling.md)                      |
| 服务与包   | [NestJS](./docs/standards/backend/nestjs.md)、[工作区边界](./docs/architecture/workspace.md)                                                                     |
| 构建与演示 | [工程配置](./docs/standards/engineering.md)、[演示方案](./docs/architecture/demo.md)                                                                             |

## 完成前

在根目录运行 `pnpm check`，依次执行类型检查、ESLint、Oxfmt 格式检查、Rstest 和构建。不得吞掉失败码。按[构建与验证](./docs/guides/build.md)补充相关的浏览器或 HTTP 检查。文档变更核对相对链接与实际命令。报告改动范围、验证结果和未覆盖项。
