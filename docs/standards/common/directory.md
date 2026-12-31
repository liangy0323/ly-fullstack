# 目录归属

从使用范围决定文件放在哪里。页面专用的组件和组合函数留在页面旁，出现真实复用需求后再提升到应用级。首次有代码时再建目录。

## 管理端

以下是 `apps/admin/src/` 的目标组织示例。用户管理、请求层和 Store 展示将来的写法，当前可运行能力见[文档首页](../../README.md)。

```text
src/
├── App.vue
├── constants/
│   ├── index.ts
│   └── modules/theme.ts
├── layouts/
│   ├── AdminLayout.vue
│   └── components/
│       ├── AppHeader.vue
│       ├── AppHeader.scss
│       └── AppSidebar.vue
├── views/
│   ├── auth/LoginPage.vue
│   ├── error/NotFoundPage.vue
│   └── system/user/
│       ├── UserListPage.vue
│       ├── components/
│       │   ├── UserFormModal.vue
│       │   └── UserRoleDrawer.vue
│       └── composables/useUserList.ts
├── api/system/user.ts
├── services/admin-api.ts
├── stores/auth.ts
└── router/modules/workspace.ts
```

- 新增管理页时先建一个具名 `*Page.vue`。路由负责地址与懒加载，目录表达业务归属，二者无需逐段相同。
- 组件直接放在所属目录。单独抽出样式时文件并排放置。只有需要组织多个协作文件时才新建子目录，组件仍保留名称。
- 仅 `components/base/` 参与本地组件自动扫描。跨页面业务组件放在 `components/<domain>/`，显式导入。跨页面组合函数放在 `composables/`。
- 管理端全局常量按职责放在 [constants/modules/](../../../apps/admin/src/constants/modules)，由 [constants/index.ts](../../../apps/admin/src/constants/index.ts) 统一命名导出。使用方从 `@/constants` 导入，如 `import { ADMIN_THEME } from '@/constants'`。页面私有常量留在页面旁。
- [构建配置](../../../apps/admin/build)与应用源码分开。[assets](../../../apps/admin/src/assets) 放源码引用的资源，[public](../../../apps/admin/public) 放需要固定公开路径的资源。演示专属代码遵守[静态演示边界](../../architecture/demo.md)。

## 服务端与跨包代码

- 每个服务在 `src/modules/<domain>/` 组织模块、控制器、服务和 `dto/`。校验 Schema 与推导类型放在对应 DTO 文件。服务内复用的管道、守卫和过滤器归入各自的 `src/common/`。
- [共享类型](../../../packages/shared/src/types)只描述跨端传输的安全字段。服务端按[工作区边界](../../architecture/workspace.md)从公开类型入口导入。
- 公开模块用 `index.ts` 聚合命名导出。模块内部直接引用实现文件，避免循环依赖。组合函数和服务实例从具体文件引入。
- 测试与被测模块同目录，遵守[命名约定](./naming.md)。配置测试任务时确认实际发现范围，当前自动化覆盖见[构建指南](../../guides/build.md)。
