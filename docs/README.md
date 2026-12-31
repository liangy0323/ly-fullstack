# LY Fullstack 开发文档

第一次运行项目，先看[本地开发](./guides/local-development.md)。准备改代码，按下表选择本次任务涉及的规范。仓库根目录的 [AGENTS.md](../AGENTS.md) 给编码助手提供协作入口。

## 当前能运行什么

| 模块               | 当前能力                                           | 后续设计                             |
| ------------------ | -------------------------------------------------- | ------------------------------------ |
| 管理后台           | Vue 3、Antdv Next、中台布局、分组导航与 Vue Router | 登录认证、业务页面、请求与会话       |
| 管理 API、默认 API | 各自独立的 `GET /api/health`                       | 独立授权和业务模块                   |
| 工作区包           | `@repo/shared/types` 导出健康检查响应              | 数据库和图表包已预留，尚无运行时实现 |

## 新增代码遵循的规范

Vue 组件与页面都使用具名文件，模板组件统一 PascalCase，区块按模板、脚本、样式排序。新增服务端业务接口使用 NestJS 12 原生管道与 Zod。详见[命名](./standards/common/naming.md)、[目录示例](./standards/common/directory.md)、[Vue](./standards/frontend/vue.md)和[服务端校验](./standards/backend/nestjs.md)。

管理端已完成具名组件和模板标签迁移。两个服务尚未安装 Zod 或注册校验管道。新增规则先按文档评审，自动检查范围见[工程配置](./standards/engineering.md)。

## 按任务查规范

| 任务                       | 先读                                            | 需要时再读                                                                                        |
| -------------------------- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 新建目录、组件或模块       | [目录归属](./standards/common/directory.md)     | [命名](./standards/common/naming.md)                                                              |
| 新增公共方法或跨端字段     | [TypeScript](./standards/common/typescript.md)  | [中文注释](./standards/common/comment.md)                                                         |
| 开发后台页面               | [Admin 页面](./standards/frontend/admin.md)     | [Vue 组件](./standards/frontend/vue.md)、[样式](./standards/frontend/style.md)                    |
| 设计请求与状态管理         | [Axios 接入约定](./standards/frontend/axios.md) | [Pinia 接入约定](./standards/frontend/pinia.md)、[错误处理](./standards/common/error-handling.md) |
| 调整健康检查、增加服务模块 | [NestJS](./standards/backend/nestjs.md)         | [工作区边界](./architecture/workspace.md)                                                         |
| 改构建、依赖或编辑器配置   | [工程规范](./standards/engineering.md)          | [构建与验证](./guides/build.md)                                                                   |
| 准备提交                   | [自查清单](./standards/common/code-review.md)   | [贡献指南](../CONTRIBUTING.md)                                                                    |

## 设计与架构

- [工作区边界](./architecture/workspace.md) 用健康检查解释类型、配置、服务和测试如何配合。
- [管理后台设计](./design/admin.md) 记录品牌资产、排版与交互评审要点。实现细节见[样式规范](./standards/frontend/style.md)。
- [静态演示方案](./architecture/demo.md) 记录正式应用与演示入口的依赖方向，以及接入后如何验证演示可以独立删除。

## 维护方式

工程命令和依赖版本以各包的 `package.json`、[工作区配置](../pnpm-workspace.yaml) 为准。当前行为与将来约定分开写。功能落地时同步更新上表、对应专题和验证步骤。一个约定只在一个地方详述，其他页面用相对链接引用。
