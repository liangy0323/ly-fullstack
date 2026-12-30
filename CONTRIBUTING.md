# 参与 LY Fullstack 开发

先按[本地开发指南](./docs/guides/local-development.md)跑通与任务相关的应用，再从[文档索引](./docs/README.md)选择对应规范。使用编码助手时，仓库入口是 [AGENTS.md](./AGENTS.md)。

## 准备变更

1. 说明要解决的问题和可观察的验收结果。修复缺陷时先记录最短复现步骤。
2. 检查当前分支和已有修改。一次变更聚焦一个目的，避免顺带重构或全仓重排格式。
3. 优先复用现有接口与工具。修改公共契约时同时核对调用方、服务实现、测试和示例。新增依赖按[工程规范](./docs/standards/engineering.md)维护锁文件。
4. 模块完成后按[自查清单](./docs/standards/common/code-review.md)检查资源释放和异常路径。提交前运行 `pnpm check`。

## 提交与评审

在仓库根目录运行 `pnpm install` 会自动安装 Husky 钩子。提交时，lint-staged 只检查暂存文件，自动修复后重新暂存。检查失败时先用 `git diff` 和 `git diff --cached` 核对修改，再修复并重新提交。完整检查仍需运行 `pnpm check`。

commitlint 校验提交信息，格式为 `type(scope): subject`，其中范围可省略。例如 `docs(admin): 补充主题变量的加载顺序` 或 `fix: 修复健康检查响应`。常用类型有 `feat`、`fix`、`docs`、`refactor`、`test`、`build` 和 `chore`。

合并请求说明变更原因、影响范围、验证命令和结果。界面调整附相同窗口尺寸下的对比图，接口调整附请求与响应示例。清除示例中的真实账号、令牌和私密配置。列出未验证的场景以及复现方式。
