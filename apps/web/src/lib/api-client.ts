import { healthCheckDataSchema, type ApiResponse, type HealthCheckData } from '@ipo-compass/shared';
import { clientEnv } from './env';

export async function fetchApiHealth(signal?: AbortSignal): Promise<ApiResponse<HealthCheckData>> {
  const url = `${clientEnv.apiBaseUrl}/api/v1/health`;
  const response = await fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });

  const payload = (await response.json()) as ApiResponse<unknown>;
  if (!response.ok || !payload.ok) {
    return payload as ApiResponse<HealthCheckData>;
  }

  const parsed = healthCheckDataSchema.safeParse(payload.data);
  if (!parsed.success) {
    return {
      ok: false,
      error: {
        code: 'INVALID_API_RESPONSE',
        message: 'Health endpoint returned an unexpected payload shape.',
      },
    };
  }

  return { ok: true, data: parsed.data };
}
