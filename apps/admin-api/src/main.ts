import 'reflect-metadata';

import { NestFactory } from '@nestjs/core';
import { FastifyAdapter, type NestFastifyApplication } from '@nestjs/platform-fastify';

import { apps } from '../../../workspace.config.json';
import { AppModule } from './app.module';

/**
 * 部署时允许通过 PORT 覆盖注册表中的本地端口。
 */
async function bootstrap(): Promise<void> {
  const port = Number(process.env.PORT ?? apps.server['admin-api'].localPort);
  if (!Number.isInteger(port) || port < 1 || port > 65_535) {
    throw new Error('PORT 必须是 1 到 65535 之间的整数');
  }

  const app = await NestFactory.create<NestFastifyApplication>(AppModule, new FastifyAdapter());
  app.enableShutdownHooks();
  await app.listen(port, '0.0.0.0');
}

void bootstrap().catch((error: unknown) => {
  console.error('LY Fullstack 管理 API 启动失败', error);
  process.exitCode = 1;
});
