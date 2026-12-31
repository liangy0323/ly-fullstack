/**
 * 仅表示服务进程能响应 HTTP 请求，不探测外部依赖。
 */
export interface HealthStatus {
  /**
   * 服务正常响应时固定返回 ok。
   */
  status: 'ok';
  /**
   * 实际响应探针的应用标识，用于区分管理服务和默认服务。
   */
  service: 'admin-api' | 'api';
  /**
   * 服务端生成响应时的 UTC 时间，采用 ISO 8601 格式。
   */
  timestamp: string;
}
