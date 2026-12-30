import { Module } from '@nestjs/common';

import { HealthController } from './health.controller';

/**
 * 管理 API 仅注册进程健康检查。
 */
@Module({ controllers: [HealthController] })
export class AppModule {}
