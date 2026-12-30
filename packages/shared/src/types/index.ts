/**
 * 仅表示服务进程能响应 HTTP 请求，不探测外部依赖。
 */
export interface HealthStatus {
  status: 'ok';
  service: 'admin-api' | 'api';
  timestamp: string;
}
