import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { Hono } from 'hono';
import { healthCheckDataSchema } from '@ipo-compass/shared';
import type { AppEnv, Bindings } from './env.js';
import { createApp } from './index.js';
import { AppError } from './lib/errors.js';
import { validateRequest } from './middleware/validate.js';
import { errorHandler } from './middleware/error-handler.js';

const testBindings: Bindings = {
  ENVIRONMENT: 'development',
  ALLOWED_ORIGINS: 'http://localhost:5173',
  APP_NAME: 'IPO Compass',
};

describe('API foundation', () => {
  it('returns healthy status envelope on GET /api/v1/health', async () => {
    const app = createApp();
    const res = await app.request('/api/v1/health', {}, testBindings);

    expect(res.status).toBe(200);
    expect(res.headers.get('x-request-id')).toBeTruthy();

    const body = (await res.json()) as { ok: boolean; data: unknown };
    expect(body.ok).toBe(true);
    expect(healthCheckDataSchema.safeParse(body.data).success).toBe(true);
  });

  it('returns standardized 404 JSON for unknown routes', async () => {
    const app = createApp();
    const res = await app.request('/api/v1/does-not-exist', {}, testBindings);

    expect(res.status).toBe(404);
    const body = (await res.json()) as { ok: boolean; error: { code: string } };
    expect(body.ok).toBe(false);
    expect(body.error.code).toBe('NOT_FOUND');
  });

  it('enforces strict CORS allowlist (allows configured origin, rejects others)', async () => {
    const app = createApp();

    const allowed = await app.request(
      '/api/v1/health',
      { headers: { Origin: 'http://localhost:5173' } },
      testBindings,
    );
    expect(allowed.headers.get('access-control-allow-origin')).toBe('http://localhost:5173');

    const blocked = await app.request(
      '/api/v1/health',
      { headers: { Origin: 'https://evil.example.com' } },
      testBindings,
    );
    expect(blocked.headers.get('access-control-allow-origin')).toBeNull();
  });

  it('returns standardized validation error details via validateRequest middleware', async () => {
    const testApp = new Hono<AppEnv>();
    testApp.post(
      '/check',
      validateRequest('json', z.object({ count: z.number().int().min(1) })),
      (c) => c.json({ ok: true }),
    );
    testApp.onError(errorHandler);

    const res = await testApp.request(
      '/check',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ count: 0 }),
      },
      testBindings,
    );

    expect(res.status).toBe(400);
    const body = (await res.json()) as { ok: boolean; error: { code: string; details: unknown[] } };
    expect(body.ok).toBe(false);
    expect(body.error.code).toBe('VALIDATION_ERROR');
    expect(Array.isArray(body.error.details)).toBe(true);
    expect(body.error.details.length).toBeGreaterThan(0);
  });

  it('maps AppError cleanly in centralized errorHandler', async () => {
    const testApp = new Hono<AppEnv>();
    testApp.get('/boom', () => {
      throw new AppError(403, 'FORBIDDEN', 'Admin access required.');
    });
    testApp.onError(errorHandler);

    const res = await testApp.request('/boom', {}, testBindings);
    expect(res.status).toBe(403);
    const body = (await res.json()) as { ok: boolean; error: { code: string; message: string } };
    expect(body.ok).toBe(false);
    expect(body.error.code).toBe('FORBIDDEN');
    expect(body.error.message).toBe('Admin access required.');
  });
});
