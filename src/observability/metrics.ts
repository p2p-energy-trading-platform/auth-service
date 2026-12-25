import { Counter, Gauge, Histogram, Registry, collectDefaultMetrics } from '@prometheus-io/client';

export const metricsRegistry = new Registry();

collectDefaultMetrics({
  register: metricsRegistry,
});

export const httpRequestsTotal = new Counter({
  name: 'auth_http_requests_total',
  help: 'Total HTTP requests handled by the auth service',
  labelNames: ['method', 'route', 'status_code'],
  registers: [metricsRegistry],
});

export const httpRequestDuration = new Histogram({
  name: 'auth_http_request_duration_seconds',
  help: 'HTTP request duration in seconds',
  labelNames: ['method', 'route'],
  registers: [metricsRegistry],
});

export const grpcAuthOperationsTotal = new Counter({
  name: 'auth_grpc_operations_total',
  help: 'Total authentication operations handled by gRPC',
  labelNames: ['operation', 'outcome'],
  registers: [metricsRegistry],
});

export const grpcAuthOperationDuration = new Histogram({
  name: 'auth_grpc_operation_duration_seconds',
  help: 'Authentication operation duration in seconds for gRPC',
  labelNames: ['operation'],
  registers: [metricsRegistry],
});

export const grpcAuthServiceAvailable = new Gauge({
  name: 'auth_grpc_service_available',
  help: 'Whether the gRPC authentication service is listening',
  registers: [metricsRegistry],
});

grpcAuthServiceAvailable.set(0);
