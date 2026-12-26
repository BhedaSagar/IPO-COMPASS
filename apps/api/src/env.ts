import { z } from 'zod';

/**
 * Environment bindings provided by Cloudflare Workers runtime.
 * Secrets (e.g., SUPABASE_SERVICE_ROLE_KEY, VAPID_PRIVATE_KEY) will be added
 * in Phase 4 and Phase 11 via Wrangler secrets — never hardcoded here.
 */
export interface Bindings {
  ENVIRONMENT: string;
  ALLOWED_ORIGINS: string;
  APP_NAME: string;
}

export interface Variables {
  requestId: string;
}

export interface AppEnv {
  Bindings: Bindings;
  Variables: Variables;
}

export const envSchema = z.object({
  ENVIRONMENT: z.enum(['development', 'staging', 'production']).default('development'),
  ALLOWED_ORIGINS: z.string().default('http://localhost:5173'),
  APP_NAME: z.string().min(1).default('IPO Compass'),
});
