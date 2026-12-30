# 目录归属

先判断谁消费这段代码，再确定它的目录。以下路径相对仓库根目录。标有“按需”的目录在首次产生对应代码时创建。

| 内容                           | 放置位置                                                                             | 约束                                               |
| ------------------------------ | ------------------------------------------------------------------------------------ | -------------------------------------------------- |
| 管理后台编译、开发服务器、拆包 | [apps/admin/build](../../../apps/admin/build)                                        | 应用入口保持轻量                                   |
| 管理后台页面和局部逻辑         | `apps/admin/src/views/<domain>/<page>/`（按需）                                      | 页面私有组件、组合函数跟随页面                     |
| 多页复用的基础组件             | `apps/admin/src/components/base/`（按需）                                            | 这里才参与本地组件自动扫描                         |
| 跨页面业务组件                 | `apps/admin/src/components/<domain>/`（按需）                                        | 显式导入，避免变成全局组件                         |
| 静态资源                       | [src/assets](../../../apps/admin/src/assets) 和 [public](../../../apps/admin/public) | 源码引用资源放 assets，固定公开路径的图标放 public |
| 接口契约                       | [packages/shared/src/types](../../../packages/shared/src/types)                      | 只放多端共同消费的安全类型                         |
| 服务端业务                     | 各服务的 `src/modules/<domain>/`（按需）                                             | DTO 跟随模块，跨模块能力限定在本服务               |
| 测试                           | 被测模块同目录的 `*.test.ts`                                                         | 保持在对应应用的测试发现范围内                     |

## 模块入口

公开模块使用 `index.ts` 聚合命名导出。模块内部直接引用实现文件，避免经自身入口绕回形成循环依赖。内容增长后再拆 `modules/`。单个简单文件无需加一层空目录。

- 简单 Vue 组件直接使用 `user-avatar.vue`。需要独立样式和组合函数时改为 `user-avatar/index.vue`，配套文件同目录。
- 按文件引入 `composables/use-*.ts`。服务实例也从具体文件导入，便于识别请求发往哪个后端。
- 跨包只使用公开导出，禁止通过相对路径进入兄弟应用或包的内部。包的依赖方向见[工作区边界](../../architecture/workspace.md)。

## 示例

下面是将来用户列表变复杂后的组织示意。只用到列表时先写页面和查询逻辑。

```text
views/system/user/
├── index.vue
├── components/
│   └── user-form/
│       ├── index.vue
│       └── user-form.scss
└── composables/
    └── use-user-list.ts
```

如果角色选择器只在此表单使用，留在表单附近。第二个页面也要使用且数据协议一致时，再移入业务组件。
