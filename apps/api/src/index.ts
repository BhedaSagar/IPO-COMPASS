import { Hono } from 'hono';
import { secureHeaders } from 'hono/secure-headers';
import type { AppEnv } from './env.js';
import { corsMiddleware } from './middleware/cors.js';
import { errorHandler, notFoundHandler } from './middleware/error-handler.js';
import { v1Router } from './routes/index.js';

export function createApp() {
  const app = new Hono<AppEnv>();

  // Attach request correlation ID
  app.use('*', async (c, next) => {
    const requestId = c.req.header('x-request-id') || crypto.randomUUID();
    c.set('requestId', requestId);
    c.header('X-Request-Id', requestId);
    await next();
  });

  // Security headers & strict allowlist CORS
  app.use('*', secureHeaders());
  app.use('/api/*', corsMiddleware);

  // Versioned API routes
  app.route('/api/v1', v1Router);

  // Centralized error & 404 handling
  app.notFound(notFoundHandler);
  app.onError(errorHandler);

  return app;
}

const app = createApp();

export default app;
