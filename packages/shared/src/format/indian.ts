import { BRAND } from '../config/brand.js';

export const MISSING_VALUE_LABEL = '—';

const INDIAN_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

function isValidFiniteNumber(value: number | null | undefined): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

/**
 * Formats a number using the Indian numbering system (e.g. 1,25,000).
 * Never substitutes 0 for missing values.
 */
export function formatIndianNumber(
  value: number | null | undefined,
  options?: { minimumFractionDigits?: number; maximumFractionDigits?: number },
): string {
  if (!isValidFiniteNumber(value)) {
    return MISSING_VALUE_LABEL;
  }

  return new Intl.NumberFormat(BRAND.locale, {
    minimumFractionDigits: options?.minimumFractionDigits ?? 0,
    maximumFractionDigits: options?.maximumFractionDigits ?? 2,
  }).format(value);
}

/**
 * Formats an amount in INR (₹) using Indian grouping (e.g. ₹1,25,000).
 */
export function formatINR(
  value: number | null | undefined,
  options?: { minimumFractionDigits?: number; maximumFractionDigits?: number },
): string {
  if (!isValidFiniteNumber(value)) {
    return MISSING_VALUE_LABEL;
  }

  const sign = value < 0 ? '-' : '';
  const formatted = formatIndianNumber(Math.abs(value), options);
  return `${sign}${BRAND.currencySymbol}${formatted}`;
}

/**
 * Formats an amount already denominated in INR Crores (e.g. ₹420.50 Cr).
 */
export function formatCrores(
  valueInCr: number | null | undefined,
  options?: { maximumFractionDigits?: number },
): string {
  if (!isValidFiniteNumber(valueInCr)) {
    return MISSING_VALUE_LABEL;
  }

  const sign = valueInCr < 0 ? '-' : '';
  const formatted = formatIndianNumber(Math.abs(valueInCr), {
    minimumFractionDigits: 2,
    maximumFractionDigits: options?.maximumFractionDigits ?? 2,
  });
  return `${sign}${BRAND.currencySymbol}${formatted} Cr`;
}

/**
 * Formats an ISO date string (YYYY-MM-DD) or Date as "DD MMM YYYY" in Asia/Kolkata.
 */
export function formatDateIN(input: Date | string | null | undefined): string {
  if (!input) {
    return MISSING_VALUE_LABEL;
  }

  // Handle pure calendar date YYYY-MM-DD without timezone drift
  if (typeof input === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(input)) {
    const parts = input.split('-').map(Number);
    const year = parts[0];
    const month = parts[1];
    const day = parts[2];
    if (!year || !month || !day || month < 1 || month > 12 || day < 1 || day > 31) {
      return MISSING_VALUE_LABEL;
    }
    const monthName = INDIAN_MONTHS[month - 1];
    if (!monthName) {
      return MISSING_VALUE_LABEL;
    }
    return `${String(day).padStart(2, '0')} ${monthName} ${year}`;
  }

  const date = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(date.getTime())) {
    return MISSING_VALUE_LABEL;
  }

  const parts = new Intl.DateTimeFormat('en-IN', {
    timeZone: BRAND.timezone,
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).formatToParts(date);

  const day = parts.find((p) => p.type === 'day')?.value;
  const month = parts.find((p) => p.type === 'month')?.value;
  const year = parts.find((p) => p.type === 'year')?.value;
  if (!day || !month || !year) {
    return MISSING_VALUE_LABEL;
  }
  return `${day} ${month} ${year}`;
}

/**
 * Formats a timestamp as "DD MMM YYYY, HH:mm IST" in Asia/Kolkata.
 */
export function formatDateTimeIST(input: Date | string | null | undefined): string {
  if (!input) {
    return MISSING_VALUE_LABEL;
  }

  const date = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(date.getTime())) {
    return MISSING_VALUE_LABEL;
  }

  const datePart = formatDateIN(date);
  const timeParts = new Intl.DateTimeFormat('en-GB', {
    timeZone: BRAND.timezone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date);

  const hour = timeParts.find((p) => p.type === 'hour')?.value ?? '00';
  const minute = timeParts.find((p) => p.type === 'minute')?.value ?? '00';
  return `${datePart}, ${hour}:${minute} IST`;
}

/**
 * Returns today's calendar date in Asia/Kolkata formatted as YYYY-MM-DD.
 */
export function getTodayDateIST(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: BRAND.timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);

  const year = parts.find((p) => p.type === 'year')?.value;
  const month = parts.find((p) => p.type === 'month')?.value;
  const day = parts.find((p) => p.type === 'day')?.value;
  return `${year}-${month}-${day}`;
}
