# TypeScript 与共享类型

仓库使用 TypeScript 6、严格模式和隔离编译。基础配置见 [tsconfig.base.json](../../../tsconfig.base.json)，服务端覆盖项见 [tsconfig.server.json](../../../tsconfig.server.json)。

## 声明与推断

- 局部变量、简单返回值优先推断。外部输入、公共契约、空数组和可空引用显式声明，避免意外推断过宽或过窄。
- 对象形状用 `interface`，联合、字面量和工具类型用 `type`。有限取值用字面量联合，需要运行时列表时从 `as const` 推导，避免重复维护枚举和值。
- 不新增 `any`。框架确实要求的后端 DTO 兼容点限定在边界并解释原因。未知输入用 `unknown`，经校验或收窄后再读取。断言和接口声明不会校验外部数据。
- 纯类型使用 `import type`。Nest 在运行时需要的类、装饰器、注入令牌必须保留值导入。

## 类型放在哪里

| 使用方             | 归属                                       |
| ------------------ | ------------------------------------------ |
| 单个组件           | 组件中的 `Props`、`Emits` 和局部状态       |
| 同一应用的多个模块 | 应用自己的 `src/types`，按领域拆分         |
| 多端传输           | `@repo/shared/types`，只包含允许传输的字段 |
| 数据库实现         | 将来的 `@repo/database` 服务端包           |
| 环境变量           | 各应用自行声明和解析                       |

## 示例

两个服务都从同一个[类型入口](../../../packages/shared/src/types/index.ts)导入 `HealthStatus`。以下对象会在编译期检查字段，同时保留具体服务名称的字面量。

```ts
import type { HealthStatus } from '@repo/shared/types';

const status = {
  status: 'ok',
  service: 'admin-api',
  timestamp: new Date().toISOString(),
} satisfies HealthStatus;
```

跨端字段变化时同步核对生产者、消费者和测试。服务端显式挑选要返回的字段，不能通过类型断言把数据库记录直接当作 HTTP 响应。
