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

## 业务请求校验

**选型已确定，依赖和管道尚未接入。** 新增业务接口统一使用 NestJS 12 原生 `StandardSchemaValidationPipe` 和 Zod。每个服务在引入首个需要校验的接口时独立装配全局管道。现有健康检查不需要请求 Schema。

### 从请求到 Controller

1. 在服务启动时注册 `app.useGlobalPipes(new StandardSchemaValidationPipe())`。装饰器只记录 Schema，必须有管道执行校验。HTTP 测试启动应用时也要使用相同配置。
2. 在领域 `dto/` 中导出 Schema 和推导类型。写入对象默认使用 `z.strictObject` 拒绝多余字段。嵌套对象分别决定允许的字段。
3. Controller 用 `@Body({ schema: createUserSchema })`、`@Query({ schema: listUsersSchema })` 或 `@Param('id', { schema: userIdSchema })` 显式声明校验。未声明 Schema 的参数会原样通过。
4. 保持管道默认转换行为。Controller 接收 `z.infer<typeof schema>` 推导的输出。需要描述转换前输入时才用 `z.input<typeof schema>`。Schema 在服务端运行，跨端只共享[传输类型](../common/typescript.md)。

以下为 `src/modules/user/dto/create-user.dto.ts` 的最小示例。

```ts
import { z } from 'zod';

/**
 * 用户名去除首尾空白后仍须有内容。额外字段由接口直接拒绝。
 */
export const createUserSchema = z.strictObject({
  username: z.string().trim().min(1, '用户名不能为空'),
});

export type CreateUserDto = z.infer<typeof createUserSchema>;
```

### 参数转换与反馈

- 查询和路径参数通常是字符串。页码、ID 等按契约显式转换，并校验整数、范围与空值。默认值只用于允许缺省的参数。
- 只接受 `true` 和 `false` 时，可用 `z.enum(['true', 'false']).transform((value) => value === 'true')`。避免直接对查询字符串使用 `z.coerce.boolean()`，非空字符串 `'false'` 也会转成真值。
- 面向用户的校验提示用中文，覆盖类型错误和额外字段。默认管道返回 HTTP 400 与扁平消息列表。需要表单逐项回显时，用 `exceptionFactory` 保留字段路径、数组索引和消息，按前后端约定输出。不要让前端拆解拼接后的字符串。
- Schema 负责输入格式。资源是否存在、操作权限和关联冲突仍由服务端业务逻辑判断。详见 [NestJS 校验指南](https://docs.nestjs.com/techniques/validation)。

## 编译与验证

Nest CLI 在开发和构建时使用 Rspack。两端使用相同的 [TypeScript 服务端配置](../../../tsconfig.server.json)，模块解析为 NodeNext。相对导入沿用当前服务的写法。依赖注入需要实际运行时值，接口等纯类型依赖应使用显式令牌。

Rstest 发现 `src/**/*.test.ts`。接口测试通过 `app.init()` 和 Fastify `inject` 验证路由与响应，在 `finally` 中关闭应用。新增校验或守卫时同时测试合法与非法请求。涉及装饰器、元数据或启动配置的修改，再实际运行开发服务与构建产物，核对结果一致。

接入校验时至少覆盖正常写入、未知字段、空白输入、数字转换、布尔字符串和嵌套字段错误。用真实 HTTP 参数断言 Controller 收到的值，并验证非法请求在进入业务逻辑前被拒绝。
