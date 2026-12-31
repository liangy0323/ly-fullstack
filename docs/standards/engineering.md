# 工程配置

## 依赖和工作区

- 使用 Node.js 24 及以上版本，pnpm 版本见[根清单](../../package.json)的 `packageManager`。从仓库根目录运行命令。
- 公共依赖版本集中在 [pnpm-workspace.yaml](../../pnpm-workspace.yaml) 的 `catalog`，使用方用 `catalog:` 声明。内部依赖使用 `workspace:*`，只加到实际使用它的包。
- 修改依赖后执行 `pnpm install`，同时检查清单和锁文件。用 `pnpm install --frozen-lockfile` 复验，遇到版本或同伴依赖冲突先查依赖来源。
- [turbo.json](../../turbo.json) 定义任务依赖和缓存。开发任务常驻且不缓存，构建产物为各应用的 `dist/**`。影响任务结果的配置要纳入缓存输入。

## 管理后台

| 配置                                                  | 职责                                                                |
| ----------------------------------------------------- | ------------------------------------------------------------------- |
| [base](../../apps/admin/build/rsbuild.base.config.ts) | 入口、HTML 模板、别名、Vue、Sass 和按需导入                         |
| [dev](../../apps/admin/build/rsbuild.dev.config.ts)   | 注册表端口、端口冲突即失败、热更新                                  |
| [prod](../../apps/admin/build/rsbuild.prod.config.ts) | 测试和生产共用内容哈希、Vue 与 Vue Router 同组、Antdv Next 单独拆包 |

`@/*` 指向当前应用 `src/*`。改动别名时同步 [Admin tsconfig](../../apps/admin/tsconfig.json) 和 Rsbuild。`auto-imports.d.ts`、`components.d.ts` 随代码提交，缺少声明时检查解析器和自动扫描目录，重新构建生成。禁止手改声明绕过问题。

## 检查与编辑器

- 管理端源码使用浏览器全局变量。ESLint 从 `apps/admin/auto-imports.d.ts` 读取自动导入的只读变量。具名组件优先从文件名推断名称。
- TypeScript 6 独立检查类型。前端使用 `vue-tsc --noEmit`，服务和共享包使用 `tsc --noEmit`。打包成功不能代替类型检查。
- [ESLint](../../eslint.config.mjs) 负责代码检查，[Oxfmt](../../.oxfmtrc.json) 负责格式。缩进、引号、换行等以工具配置为准。`pnpm format` 会写入整个项目，局部修改优先用 `pnpm exec oxfmt --write <文件>`。
- [.vscode](../../.vscode/settings.json) 随仓库维护。工作区启用 Oxfmt 保存格式化并关闭 Oxlint。推荐扩展见 [extensions.json](../../.vscode/extensions.json)。编辑器插件不能代替仓库命令。
- 每次交付前在根目录运行 `pnpm check`。遇到失败保留退出码，说明失败阶段。分项命令和产物检查见[构建指南](../guides/build.md)。

## 规范与检查分工

- **已启用**　ESLint 使用 TypeScript recommended 和 Vue essential 等规则，Oxfmt 负责排版。实际覆盖范围以仓库配置为准。
- **待补充的自动检查**　校验 SFC 区块顺序、模板组件 PascalCase、属性与事件命名、纯类型导入。模板检查需覆盖自动导入的组件、图标和路由组件。类型导入检查需覆盖 Nest 依赖注入场景，避免误删运行时引用。
- **代码评审**　检查目录归属、组件拆分、接口和校验边界、跨服务隔离、资源释放与竞态。构建通过后仍要按功能进行浏览器或 HTTP 验证。

## Git 提交检查

- 根目录的 `prepare` 脚本在安装依赖时启用 Husky。需要恢复钩子时运行 `pnpm run prepare`。只维护 `.husky/` 下的钩子脚本，`.husky/_/` 由 Husky 生成。
- [pre-commit](../../.husky/pre-commit) 按[根清单](../../package.json)的 lint-staged 配置检查暂存文件。脚本和 Vue 文件先执行 ESLint 自动修复，再执行 Oxfmt，避免并发写入。样式、HTML、配置和 Markdown 文件只执行 Oxfmt。使用 `--no-stash` 跳过自动备份，失败时核对暂存区和工作区的差异。
- [commit-msg](../../.husky/commit-msg) 使用 [commitlint 配置](../../commitlint.config.mjs)校验提交信息，示例见[贡献指南](../../CONTRIBUTING.md)。

## 配置变更

应用名称、路径、端口和健康路径统一维护在 [workspace.config.json](../../workspace.config.json)。同时核对包名、启动脚本、测试和文档链接。浏览器产物中只能出现可公开的信息。服务端私密配置由运行环境提供。
