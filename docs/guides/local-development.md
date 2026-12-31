# 本地开发

从包含 [package.json](../../package.json) 和 [pnpm-workspace.yaml](../../pnpm-workspace.yaml) 的仓库根目录运行。当前启动无需数据库、容器或环境文件。

## 首次启动

```sh
node --version
pnpm --version
pnpm install --frozen-lockfile
pnpm dev
```

Node.js 需要 24 或更高版本。pnpm 版本以根清单的 `packageManager` 为准。`pnpm dev` 同时启动三个应用。只开发一个应用时，改用下表中的单独启动命令，避免重复占用端口。

| 应用     | 单独启动                            | 默认访问地址                                         |
| -------- | ----------------------------------- | ---------------------------------------------------- |
| 后台     | `pnpm --filter @repo/admin dev`     | [后台首页](http://localhost:8081/)                   |
| 管理服务 | `pnpm --filter @repo/admin-api dev` | [管理端健康检查](http://localhost:3000/api/health)   |
| 默认服务 | `pnpm --filter @repo/api dev`       | [默认服务健康检查](http://localhost:3001/api/health) |

## 判断启动是否成功

根地址跳转至 `/dashboard`。用 Ctrl/Cmd + K 搜索“用户管理”并回车，检查 `/system/users`、标题和侧栏高亮。折叠侧栏后切换页面、前进和后退，折叠状态应保留。独立访问 `/login` 不显示控制台外壳。当前登录页为预览，无内置账号。

在另一个终端运行以下命令，分别检查两个 API。

```sh
curl -i http://localhost:3000/api/health
curl -i http://localhost:3001/api/health
```

两个请求都应返回 HTTP 200。以下是管理端响应示例。默认服务的 `service` 为 `api`，时间戳按请求生成。

```json
{
  "status": "ok",
  "service": "admin-api",
  "timestamp": "2026-12-30T08:00:00.000Z"
}
```

## 常见问题

| 现象                   | 先检查                                                                                                                |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------- |
| 端口已占用             | 查看是否重复启动，确认占用进程归属。需要改默认端口时更新[注册表](../../workspace.config.json)，不要在源码另写一个端口 |
| API 根路径返回 404     | 使用完整路径 `/api/health`。当前没有根路由                                                                            |
| API 提示端口非法       | 检查服务进程的 `PORT`。未设置时从注册表取值，空字符串也会校验失败                                                     |
| Vue API 或组件缺少类型 | 在根目录运行 `pnpm --filter @repo/admin build` 生成声明，再运行 `pnpm --filter @repo/admin typecheck`                 |
| 冻结安装失败           | 核对 pnpm 版本、清单与锁文件是否配套。若报依赖不可用，检查项目仓库源和具体包版本                                      |

使用 Ctrl+C 停止开发进程。验证生产产物前先释放相同端口，步骤见[构建与验证](./build.md)。
