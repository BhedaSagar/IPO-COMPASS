import { z } from 'zod';

export const ipoSegmentSchema = z.enum(['mainboard', 'sme']);

export const ipoStatusSchema = z.enum([
  'upcoming',
  'open',
  'closed',
  'allotment_pending',
  'listed',
  'withdrawn',
  'archived',
]);

export const verificationStatusSchema = z.enum(['unverified', 'ai_draft', 'verified', 'rejected']);

export const slugParamSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(1, 'Slug is required')
    .max(120, 'Slug is too long')
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Invalid slug format'),
});

export const paginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export const healthCheckDataSchema = z.object({
  service: z.string(),
  brand: z.string(),
  status: z.literal('healthy'),
  environment: z.string(),
  version: z.string(),
  timezone: z.literal('Asia/Kolkata'),
  timestampUtc: z.string(),
  timestampIst: z.string(),
});

export const apiErrorResponseSchema = z.object({
  ok: z.literal(false),
  error: z.object({
    code: z.string(),
    message: z.string(),
    details: z.unknown().optional(),
  }),
});
