import { BRAND } from '@ipo-compass/shared';

export const clientEnv = {
  appName: (import.meta.env.VITE_APP_NAME as string | undefined) || BRAND.name,
  appEnv: (import.meta.env.VITE_APP_ENV as string | undefined) || 'development',
  // Leave empty in dev so Vite proxy forwards "/api/*" to the local Hono Worker.
  apiBaseUrl: ((import.meta.env.VITE_API_BASE_URL as string | undefined) ?? '').replace(/\/+$/, ''),
} as const;
