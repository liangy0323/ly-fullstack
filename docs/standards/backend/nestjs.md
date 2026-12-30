# NestJS 服务端

管理 API 和默认 API 都使用 NestJS 12 与 Fastify。当前每个服务只注册健康检查。服务目录独立，测试也在各自应用中运行。

## 当前实现

| 步骤                                      | 管理端                                                                   | 默认服务                                                           |
| ----------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------ |
| 读取端口、创建 Fastify 应用、注册关闭钩子 | [main.ts](../../../apps/admin-api/src/main.ts)                           | [main.ts](../../../apps/api/src/main.ts)                           |
| 装配控制器                                | [app.module.ts](../../../apps/admin-api/src/app.module.ts)               | [app.module.ts](../../../apps/api/src/app.module.ts)               |
| 返回服务标识和时间                        | [health.controller.ts](../../../apps/admin-api/src/health.controller.ts) | [health.controller.ts](../../../apps/api/src/health.controller.ts) |
| 注入 HTTP 请求验证响应                    | [健康检查测试](../../../apps/admin-api/src/health.controller.test.ts)    | [健康检查测试](../../../apps/api/src/health.controller.test.ts)    |

健康路径来自[应用注册表](../../../workspace.config.json)，已包含 `/api`。新增全局前缀时检查最终 URL，避免重复拼接。端口优先读取 `PORT`，缺省时读取本服务的 `localPort`。值必须是 1 到 65535 的整数，禁止在源码另设默认端口。

## 扩展业务时

1. 在对应应用的 `src/modules/<domain>/` 中按领域放置 Module、Controller、Service 和 `dto/`。根模块负责装配。简单健康响应可以直接在控制器生成。
2. Controller 负责输入和输出边界。DTO 做运行时结构校验，Service 负责状态、授权范围和关联约束。页面隐藏按钮无法替代服务端授权。
3. 多模块复用的 Guard、拦截器和过滤器放本服务的 `src/common/`。管理账号、终端用户、令牌和守卫按服务隔离。禁止跨应用导入源码。
4. 服务私有类型和常量分别归入本服务的 `src/types` 和 `src/constants`。跨端契约只通过 `import type … from '@repo/shared/types'` 使用。
5. 数据库接入后统一在数据库包维护 Schema、迁移与生成客户端。业务服务显式映射响应，限制返回字段。多表写入保证一致性，失败路径覆盖回滚。

## 编译与验证

Nest CLI 在开发和构建时使用 Rspack。两端使用相同的 [TypeScript 服务端配置](../../../tsconfig.server.json)，模块解析为 NodeNext。相对导入沿用当前服务的写法。依赖注入需要实际运行时值，接口等纯类型依赖应使用显式令牌。

Rstest 发现 `src/**/*.test.ts`。接口测试通过 `app.init()` 和 Fastify `inject` 验证路由与响应，在 `finally` 中关闭应用。新增校验或守卫时同时测试合法与非法请求。涉及装饰器、元数据或启动配置的修改，再实际运行开发服务与构建产物，核对结果一致。
