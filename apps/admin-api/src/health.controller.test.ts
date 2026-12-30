import 'reflect-metadata';

import { NestFactory } from '@nestjs/core';
import { FastifyAdapter, type NestFastifyApplication } from '@nestjs/platform-fastify';
import { expect, it } from '@rstest/core';

import { AppModule } from './app.module';

import type { HealthStatus } from '@repo/shared/types';

it('管理 API 仅通过 /api/health 返回服务状态', async () => {
  const app = await NestFactory.create<NestFastifyApplication>(AppModule, new FastifyAdapter(), { logger: false });
  try {
    await app.init();
    const response = await app.inject({ method: 'GET', url: '/api/health' });
    expect(response.statusCode).toBe(200);
    const body = response.json<HealthStatus>();
    expect(body).toEqual({ status: 'ok', service: 'admin-api', timestamp: expect.any(String) });
    expect(new Date(body.timestamp).toISOString()).toBe(body.timestamp);
    expect((await app.inject({ method: 'GET', url: '/' })).statusCode).toBe(404);
  } finally {
    await app.close();
  }
});
