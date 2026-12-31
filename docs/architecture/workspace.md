# 工作区边界

应用是可独立启动的单元。包只提供明确的公共能力。源码依赖从 `apps` 指向 `packages`，包不反向引用应用，应用之间也不互相导入源码。

## 当前依赖

```text
apps/admin       → Vue、Antdv Next、Vue Router，中台外壳和页面占位
apps/admin-api   → @repo/shared/types → HealthStatus
apps/api         → @repo/shared/types → HealthStatus
```

三者读取同一份[应用注册表](../../workspace.config.json)。[管理后台开发配置](../../apps/admin/build/rsbuild.dev.config.ts)读取前端端口。两套 API 在各自的启动入口读取服务端口，在控制器读取各自的健康检查路径。注册表提供配置，Turborepo 根据各包脚本调度任务。

## 跟踪一次健康检查

1. 请求 `GET /api/health`。访问默认服务时，[入口](../../apps/api/src/main.ts)创建 Fastify 应用，[根模块](../../apps/api/src/app.module.ts)注册健康控制器。
2. [控制器](../../apps/api/src/health.controller.ts)返回服务标识 `api`、状态 `ok` 和 ISO 时间戳。[管理 API](../../apps/admin-api/src/health.controller.ts)独立返回 `admin-api`。
3. 两者复用 [HealthStatus](../../packages/shared/src/types/index.ts)。[共享包清单](../../packages/shared/package.json)只导出 `./types` 类型入口。类型导入不会为服务增加共享包的运行时代码。
4. [默认服务测试](../../apps/api/src/health.controller.test.ts)和[管理端测试](../../apps/admin-api/src/health.controller.test.ts)分别断言公开路径、服务名、时间戳及根路径的 404。路径变更时保留独立的外部契约断言，防止测试与实现共同读错同一个值。

## 扩展能力时如何选位置

| 新需求                          | 归属                                          | 边界                                                        |
| ------------------------------- | --------------------------------------------- | ----------------------------------------------------------- |
| 浏览器和 API 都要使用的响应结构 | `packages/shared/src/types`                   | 服务端只使用 `@repo/shared/types`。浏览器工具不进入服务依赖 |
| 管理账号和权限                  | `apps/admin-api`                              | 默认 API 的终端用户会话独立设计                             |
| Schema、迁移、种子和生成客户端  | [database](../../packages/database/README.md) | 仅服务端可用。包不依赖 NestJS，Prisma 类型不得直接传到前端  |
| 图表按需注册、初始化、公共类型  | [charts](../../packages/charts/README.md)     | 具体配置、业务转换、主题和实例销毁归应用                    |
| 仅用于在线体验的内存数据        | [Admin 演示目录](./demo.md)                   | 可单独删除，正式应用和共享包都不依赖它                      |

图表包提供 ECharts 6 的按需注册和类型，随管理端一起构建。数据库当前只有包清单与说明。
