import { zValidator } from '@hono/zod-validator';
import type { ValidationTargets } from 'hono';
import type { z } from 'zod';
import { buildErrorResponse } from '../lib/errors.js';

/**
 * Reusable Zod validator producing the standard IPO Compass API error envelope.
 */
export function validateRequest<Target extends keyof ValidationTargets, Schema extends z.ZodType>(
  target: Target,
  schema: Schema,
) {
  return zValidator(target, schema, (result, c) => {
    if (!result.success) {
      return c.json(
        buildErrorResponse(
          'VALIDATION_ERROR',
          'Request validation failed.',
          result.error.issues.map((issue) => ({
            path: issue.path.join('.'),
            message: issue.message,
          })),
        ),
        400,
      );
    }
    return undefined;
  });
}
