# LY Fullstack v2

基于 pnpm workspace 和 Turborepo 的全栈项目。当前包含一个 Vue 3 管理端和两个独立的 NestJS 12 + Fastify 服务，启动无需数据库或环境文件。

[开发文档](./docs/README.md) · [工作区架构](./docs/architecture/workspace.md) · [设计指南](./docs/design/admin.md) · [参与开发](./CONTRIBUTING.md) · [AI 协作](./AGENTS.md)

## 本地开发

使用 Node.js 24 或以上版本，仓库通过 `packageManager` 固定 pnpm 12.31.0。在仓库根目录运行以下命令。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

| 应用             | 本地地址                         | 功能                                  |
| ---------------- | -------------------------------- | ------------------------------------- |
| `apps/admin`     | http://localhost:8081/           | Rsbuild + Vue 3，入口为 `src/App.vue` |
| `apps/admin-api` | http://localhost:3000/api/health | 管理端健康检查                        |
| `apps/api`       | http://localhost:3001/api/health | 默认服务健康检查                      |

单独开发某个应用可使用 `pnpm --filter @repo/admin dev`、`pnpm --filter @repo/admin-api dev` 或 `pnpm --filter @repo/api dev`。

本地端口和健康检查路径统一维护在 [workspace.config.json](./workspace.config.json)。两个服务的 `GET /api/health` 返回 `status`、`service` 和 ISO 时间戳 `timestamp`，只检查进程能否响应 HTTP 请求。

## 管理后台

[路由入口](./apps/admin/src/router/index.ts)将独立登录页 `/login` 与[控制台布局](./apps/admin/src/layouts/AdminLayout.vue)分开。根路径进入 `/dashboard`，顶栏、侧栏和菜单搜索（Ctrl/Cmd + K）共用一份[菜单样例](./apps/admin/src/constants/modules/menu.ts)。在「系统管理 → 菜单管理」可切换目录展示方式并预览侧栏，刷新后恢复默认。尚未接入认证、授权或业务接口。

`apps/admin/build/` 下的 Rsbuild 配置按 base、dev、prod 分层。运行 `pnpm --filter @repo/admin build:test` 可使用测试环境构建，常规构建使用生产环境。两者共用生产拆包配置。

Vue API、Antdv Next 组件和图标按需自动导入。插件生成的 `auto-imports.d.ts` 和 `components.d.ts` 随代码提交。[App.vue](./apps/admin/src/App.vue) 统一设置简体中文和[品牌主题](./apps/admin/src/constants/modules/theme.ts)，全局样式由 `src/assets/styles/index.scss` 加载一次。

## 检查与构建

- `pnpm check` 依次执行类型检查、ESLint、Oxfmt 格式检查、Rstest 和构建。
- `pnpm build` 将产物生成到各应用的 `dist/`。前端使用 Rsbuild，服务端使用 Nest CLI 的 Rspack 构建器。单独检查类型可运行 `pnpm typecheck`。
- 构建后可分别运行 `pnpm --filter @repo/admin-api start` 和 `pnpm --filter @repo/api start`，每个服务均可通过环境变量 `PORT` 指定监听端口。

## 工作区包

- `packages/shared` 通过 `@repo/shared/types` 提供共享类型，目前只有健康检查响应类型。
- `packages/database` 预留给服务端 PostgreSQL 和 Prisma，暂未接入。
- [`packages/charts`](./packages/charts/README.md) 按需注册 ECharts 6。[工作台](./apps/admin/src/views/dashboard/WorkbenchPage.vue)使用本地样例预览访问趋势和终端分布。
