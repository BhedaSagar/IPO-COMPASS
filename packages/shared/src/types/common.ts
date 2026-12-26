export type IpoSegment = 'mainboard' | 'sme';

export type IpoStatus =
  'upcoming' | 'open' | 'closed' | 'allotment_pending' | 'listed' | 'withdrawn' | 'archived';

export type VerificationStatus = 'unverified' | 'ai_draft' | 'verified' | 'rejected';

export interface ApiErrorPayload {
  code: string;
  message: string;
  details?: unknown;
}

export interface ApiSuccessResponse<T> {
  ok: true;
  data: T;
}

export interface ApiErrorResponse {
  ok: false;
  error: ApiErrorPayload;
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

export interface HealthCheckData {
  service: string;
  brand: string;
  status: 'healthy';
  environment: string;
  version: string;
  timezone: 'Asia/Kolkata';
  timestampUtc: string;
  timestampIst: string;
}
