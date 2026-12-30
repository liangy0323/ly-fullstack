import { Controller, Get } from '@nestjs/common';

import { apps } from '../../../workspace.config.json';

import type { HealthStatus } from '@repo/shared/types';

/**
 * 健康检查无需认证，供本地启动器和部署探针使用。
 */
@Controller(apps.server['admin-api'].healthPath)
export class HealthController {
  @Get()
  getHealth(): HealthStatus {
    return { status: 'ok', service: 'admin-api', timestamp: new Date().toISOString() };
  }
}
