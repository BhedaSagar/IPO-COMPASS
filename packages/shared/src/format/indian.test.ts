import { describe, expect, it } from 'vitest';
import {
  MISSING_VALUE_LABEL,
  formatCrores,
  formatDateIN,
  formatDateTimeIST,
  formatINR,
  formatIndianNumber,
  getTodayDateIST,
} from './indian.js';

describe('Indian formatters', () => {
  it('formats Indian numbers with lakh/crore grouping', () => {
    expect(formatIndianNumber(125000)).toBe('1,25,000');
    expect(formatIndianNumber(12345678.5, { maximumFractionDigits: 2 })).toBe('1,23,45,678.5');
    expect(formatIndianNumber(null)).toBe(MISSING_VALUE_LABEL);
    expect(formatIndianNumber(undefined)).toBe(MISSING_VALUE_LABEL);
    expect(formatIndianNumber(Number.NaN)).toBe(MISSING_VALUE_LABEL);
  });

  it('formats INR currency amounts including negatives', () => {
    expect(formatINR(14850)).toBe('₹14,850');
    expect(formatINR(-125000)).toBe('-₹1,25,000');
    expect(formatINR(null)).toBe(MISSING_VALUE_LABEL);
  });

  it('formats Crore amounts explicitly without inventing zeros', () => {
    expect(formatCrores(420.5)).toBe('₹420.50 Cr');
    expect(formatCrores(-18.25)).toBe('-₹18.25 Cr');
    expect(formatCrores(undefined)).toBe(MISSING_VALUE_LABEL);
  });

  it('formats calendar dates as DD MMM YYYY without timezone drift', () => {
    expect(formatDateIN('2026-12-24')).toBe('24 Dec 2026');
    expect(formatDateIN('2026-01-05')).toBe('05 Jan 2026');
    expect(formatDateIN('invalid')).toBe(MISSING_VALUE_LABEL);
    expect(formatDateIN(null)).toBe(MISSING_VALUE_LABEL);
  });

  it('formats timestamps in Asia/Kolkata IST', () => {
    // 2026-12-23T19:55:00Z === 2026-12-24 01:25 IST
    const utc = new Date('2026-12-23T19:55:00.000Z');
    expect(formatDateTimeIST(utc)).toBe('24 Dec 2026, 01:25 IST');
    expect(getTodayDateIST(utc)).toBe('2026-12-24');
  });
});
