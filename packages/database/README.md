# @repo/database

预留给 PostgreSQL 17 和 Prisma 的服务端专用包。后续在此维护 Schema、迁移、种子数据和生成的 Client。

当前无运行时依赖，健康检查无需连接数据库。浏览器应用只使用 `@repo/shared/types` 中的接口类型。
