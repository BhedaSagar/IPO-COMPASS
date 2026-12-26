import { Hono } from 'hono';
import {
  BRAND,
  formatDateTimeIST,
  type ApiSuccessResponse,
  type HealthCheckData,
} from '@ipo-compass/shared';
import type { AppEnv } from '../env.js';

export const healthRouter = new Hono<AppEnv>();

healthRouter.get('/', (c) => {
  const now = new Date();
  const payload: ApiSuccessResponse<HealthCheckData> = {
    ok: true,
    data: {
      service: 'ipo-compass-api',
      brand: c.env?.APP_NAME || BRAND.name,
      status: 'healthy',
      environment: c.env?.ENVIRONMENT || 'development',
      version: '0.1.0',
      timezone: BRAND.timezone,
      timestampUtc: now.toISOString(),
      timestampIst: formatDateTimeIST(now),
    },
  };

  c.header('Cache-Control', 'no-store');
  return c.json(payload, 200);
});
