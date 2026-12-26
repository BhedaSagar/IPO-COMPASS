import type { ErrorHandler, NotFoundHandler } from 'hono';
import type { ContentfulStatusCode } from 'hono/utils/http-status';
import type { AppEnv } from '../env.js';
import { AppError, buildErrorResponse } from '../lib/errors.js';

export const notFoundHandler: NotFoundHandler<AppEnv> = (c) => {
  return c.json(buildErrorResponse('NOT_FOUND', 'Requested endpoint does not exist.'), 404);
};

export const errorHandler: ErrorHandler<AppEnv> = (err, c) => {
  if (err instanceof AppError) {
    return c.json(
      buildErrorResponse(err.code, err.message, err.details),
      err.statusCode as ContentfulStatusCode,
    );
  }

  const isProd = c.env?.ENVIRONMENT === 'production';
  console.error(`[${c.get('requestId') ?? 'unknown'}] Unhandled API error:`, err);

  return c.json(
    buildErrorResponse(
      'INTERNAL_ERROR',
      isProd ? 'An unexpected server error occurred.' : err.message || 'Internal server error.',
    ),
    500,
  );
};
