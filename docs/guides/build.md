# 构建与验证

## 提交前检查

在仓库根目录执行 `pnpm check`。它按下表依次运行，任一步失败会中止后续阶段。修复后重新运行完整检查。

| 命令                | 实际检查范围                                             |
| ------------------- | -------------------------------------------------------- |
| `pnpm typecheck`    | Admin 使用 vue-tsc，两套 API、图表包和共享类型包使用 tsc |
| `pnpm lint`         | ESLint 检查当前配置覆盖的代码                            |
| `pnpm format:check` | Oxfmt 只检查格式，忽略配置中的产物、锁文件和生成声明     |
| `pnpm test`         | 两个服务的 Rstest 测试，通过 Fastify 注入请求            |
| `pnpm build`        | 各应用独立构建，产物写入各自的 `dist/`                   |

Turbo 输出中标注缓存命中时，任务复用了上次结果。当前没有后台浏览器自动化任务，页面效果需要另行检查。

## 预览管理后台

```sh
pnpm --filter @repo/admin build
pnpm --filter @repo/admin preview
```

打开终端显示的预览地址，检查标题、浏览器图标、中文环境和侧栏导航。检查开发者工具的网络面板，确认 HTML 引用的脚本、样式和图标都能加载。

正式版使用 HTML5 History。生产服务器应让前端页面请求回退到 `index.html`，保留静态资源与 API 自身的响应。发布前直接刷新 `/system/users` 和 `/login` 并访问一个不存在的路径，确认页面、独立登录和布局内 404 正常。GitHub Pages 演示的路由模式另按[演示方案](../architecture/demo.md)验证。

`pnpm --filter @repo/admin build:test` 选择 test 环境并复用生产拆包规则，写入同一产物目录。需要正式产物时重新运行生产构建。静态站点只使用后台的 `dist/` 内容。

## 运行服务端产物

完成根构建后，在已安装依赖的工作区分别启动两个服务。每个命令占用一个终端。

```sh
pnpm --filter @repo/admin-api start
```

```sh
pnpm --filter @repo/api start
```

按[本地验证步骤](./local-development.md)检查两个服务的状态码、标识和时间戳。若启动时覆盖了 `PORT`，使用实际监听端口。服务端产物运行仍需要 Node.js 和运行时依赖。

本地构建不会自动创建 Release、发布静态站点、启动数据库或部署 API。交付时分别记录本地验证和目标环境验证的结果。
