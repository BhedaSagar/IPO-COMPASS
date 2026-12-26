/**
 * Centralized brand configuration for IPO Compass.
 * Keep all product naming, taglines, locale defaults, and compliance copy here
 * so branding can be updated without modifying feature logic.
 */
export interface BrandConfig {
  readonly name: string;
  readonly shortName: string;
  readonly tagline: string;
  readonly description: string;
  readonly country: 'IN';
  readonly currency: 'INR';
  readonly currencySymbol: '₹';
  readonly locale: 'en-IN';
  readonly timezone: 'Asia/Kolkata';
  readonly educationalDisclaimer: string;
  readonly sampleDataNotice: string;
  readonly apiVersion: 'v1';
}

export const BRAND: BrandConfig = {
  name: 'IPO Compass',
  shortName: 'IC',
  tagline: 'Clear, evidence-based Indian IPO research and reminders.',
  description:
    'An India-focused educational IPO research, financial intelligence, and reminder platform — free from hype, GMP chatter, and black-box scores.',
  country: 'IN',
  currency: 'INR',
  currencySymbol: '₹',
  locale: 'en-IN',
  timezone: 'Asia/Kolkata',
  educationalDisclaimer:
    'IPO Compass provides factual information, financial filing summaries, and hypothetical mathematical calculators strictly for educational and informational purposes. Nothing on this platform constitutes SEBI-registered investment advice, a research recommendation, or a solicitation to buy, sell, or apply for any security. Always read the official RHP and consult a SEBI-registered adviser before investing.',
  sampleDataNotice:
    'SAMPLE / MOCK DATA — Displayed strictly for demonstration and layout verification. Not real IPO or financial information.',
  apiVersion: 'v1',
};
