import type { ApiErrorResponse } from '@ipo-compass/shared';

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly details?: unknown;

  constructor(statusCode: number, code: string, message: string, details?: unknown) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}

export function buildErrorResponse(
  code: string,
  message: string,
  details?: unknown,
): ApiErrorResponse {
  const error: ApiErrorResponse['error'] = { code, message };
  if (details !== undefined) {
    error.details = details;
  }
  return { ok: false, error };
}
