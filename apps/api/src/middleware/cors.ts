import { cors } from 'hono/cors';
import type { MiddlewareHandler } from 'hono';
import type { AppEnv } from '../env.js';

function parseAllowedOrigins(raw: string | undefined): string[] {
  if (!raw) {
    return ['http://localhost:5173'];
  }
  return raw
    .split(',')
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0 && origin !== '*');
}

/**
 * Strict allowlist CORS middleware. Never emits wildcard "*" for credentials/APIs.
 */
export const corsMiddleware: MiddlewareHandler<AppEnv> = (c, next) => {
  const allowedOrigins = parseAllowedOrigins(c.env?.ALLOWED_ORIGINS);
  const handler = cors({
    origin: (requestOrigin) => {
      if (!requestOrigin) {
        return '';
      }
      return allowedOrigins.includes(requestOrigin) ? requestOrigin : '';
    },
    allowMethods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowHeaders: ['Content-Type', 'Authorization', 'X-Request-Id'],
    exposeHeaders: ['X-Request-Id'],
    maxAge: 86400,
  });
  return handler(c, next);
};
