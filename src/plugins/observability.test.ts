import Fastify from 'fastify';
import { describe, expect, it } from 'vitest';

import observabilityPlugin from './observability.js';

describe('observability plugin', () => {
  it('uses registered route templates and a fixed fallback for unknown routes', async () => {
    const app = Fastify();
    await app.register(observabilityPlugin);
    app.get('/users/:userId', async () => ({ ok: true }));

    try {
      await app.inject({ method: 'GET', url: '/users/private-user-id' });
      await app.inject({ method: 'GET', url: '/unknown/private-user-id' });

      const response = await app.inject('/metrics');

      expect(response.body).toContain(
        'auth_http_requests_total{method="GET",route="/users/:userId",status_code="200"}',
      );
      expect(response.body).toContain(
        'auth_http_requests_total{method="GET",route="unmatched",status_code="404"}',
      );
      expect(response.body).not.toContain('private-user-id');
    } finally {
      await app.close();
    }
  });
});
