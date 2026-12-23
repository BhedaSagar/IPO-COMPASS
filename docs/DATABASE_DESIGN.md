# IPO Compass — Database Design

Database Engine: **PostgreSQL (Supabase Free Tier)**  
Core Principles: Normalized schema (3NF where practical), zero duplicated company profiles across offerings, explicit `NULL` for unavailable data (never fabricated `0`), full source traceability, immutable pre-listing research snapshots, Row Level Security (RLS) on every table, and clean support for both **Mainboard** and **SME** IPOs.

---

## 1. Entity-Relationship (ER) Diagram

```mermaid
erDiagram
    companies ||--o{ ipos : "has offerings"
    companies ||--o{ financial_years : "reports"
    companies ||--o{ industry_peers : "compares with"
    companies ||--o{ ipo_documents : "files"
    companies ||--o{ source_references : "cited in"

    financial_years ||--o| ipo_financials : "has figures"

    ipos ||--o{ ipo_dates_and_status_history : "tracks changes"
    ipos ||--o{ ipo_documents : "attaches"
    ipos ||--o{ ipo_subscriptions : "records demand"
    ipos ||--o| ipo_allotment_information : "has allotment"
    ipos ||--o| listing_performance : "tracks outcome"
    ipos ||--o{ research_reports : "evaluated by"
    ipos ||--o{ user_watchlists : "followed by"
    ipos ||--o{ scheduled_reminders : "triggers"

    research_reports ||--o{ research_findings : "contains"
    source_references ||--o{ research_findings : "evidences"
    source_references ||--o{ ipo_financials : "verifies"
    source_references ||--o{ ipo_subscriptions : "verifies"

    profiles ||--o| admin_roles : "may hold"
    profiles ||--o{ user_watchlists : "saves"
    profiles ||--o{ notification_subscriptions : "registers"
    profiles ||--o| notification_preferences : "configures"
    profiles ||--o{ scheduled_reminders : "receives"
    profiles ||--o{ audit_logs : "performs"
```

---

## 2. Schema Reference (20 Core Tables)

All primary keys default to `uuid` (`gen_random_uuid()`), except `profiles.id` which mirrors `auth.users(id)`. Timestamps are `timestamptz` (UTC). Monetary values in financial statements use `numeric(18,2)` (in **₹ Crores** unless unit column specifies otherwise) to avoid floating-point rounding drift.

### 2.1 `profiles`
- **Purpose:** Extends Supabase `auth.users` with non-sensitive display details.
- **Columns:** `id uuid PK FK(auth.users.id ON DELETE CASCADE)`, `display_name text`, `email_snapshot text` (read-only convenience), `timezone text NOT NULL DEFAULT 'Asia/Kolkata'`, `created_at timestamptz`, `updated_at timestamptz`.
- **Indexes:** PK on `id`.
- **Access / RLS:** User can SELECT/UPDATE own row only. Admin can SELECT metadata. Never stores PAN, UPI, demat, or phone numbers.

### 2.2 `admin_roles`
- **Purpose:** Role-based access control separating public users from internal editors/reviewers.
- **Columns:** `user_id uuid PK FK(profiles.id ON DELETE CASCADE)`, `role text NOT NULL CHECK (role IN ('super_admin','editor','reviewer'))`, `granted_by uuid FK(profiles.id)`, `granted_at timestamptz NOT NULL DEFAULT now()`.
- **Access / RLS:** Zero public access; readable only by the user themselves (own row) or `super_admin` / service role. Only `super_admin` can modify.

### 2.3 `companies`
- **Purpose:** Master entity for each company—prevents duplication across multiple issues (e.g., future FPO/re-filing/SME-to-Mainboard migration).
- **Columns:** `id uuid PK`, `slug text UNIQUE NOT NULL`, `legal_name text NOT NULL`, `short_name text NOT NULL`, `logo_url text`, `cin text UNIQUE` (optional Corporate Identification Number), `isin text UNIQUE` (optional), `website_url text`, `sector text`, `industry text`, `incorporated_year smallint`, `headquarters text`, `short_description text`, `business_model_summary text`, `business_segments jsonb` (structured array), `revenue_sources text`, `customer_concentration text`, `supplier_concentration text`, `geographical_presence text`, `distribution_channels text`, `competitive_advantages text`, `industry_outlook text`, `promoters_summary text`, `management_summary text`, `promoter_holding_pre_pct numeric(5,2)`, `promoter_holding_post_pct numeric(5,2)`, `governance_notes text`, `legal_regulatory_notes text`, `created_at timestamptz`, `updated_at timestamptz`.
- **Indexes:** `UNIQUE(slug)`, `idx_companies_sector`, trigram/GIN index on `legal_name` and `short_name` for fast search.
- **Access / RLS:** Public SELECT for companies linked to at least one published IPO; INSERT/UPDATE/DELETE restricted to `editor`/`super_admin`.

### 2.4 `ipos`
- **Purpose:** Individual public offering record belonging to a company.
- **Columns:**
  - Identity: `id uuid PK`, `company_id uuid NOT NULL FK(companies.id)`, `slug text UNIQUE NOT NULL`, `issue_title text NOT NULL`, `issue_type text NOT NULL DEFAULT 'ipo' CHECK (issue_type IN ('ipo','fpo','ofs'))`, `segment text NOT NULL CHECK (segment IN ('mainboard','sme'))`, `symbol_nse text`, `symbol_bse text`, `exchanges text[] DEFAULT '{}'`.
  - Lifecycle: `status text NOT NULL CHECK (status IN ('upcoming','open','closed','allotment_pending','listed','withdrawn','archived'))` *(note: `Closing Soon` is computed dynamically in IST when `status='open'` and `close_date` is today/tomorrow)*, `is_sample_data boolean NOT NULL DEFAULT false`, `is_published boolean NOT NULL DEFAULT false`.
  - Dates (India market dates): `open_date date`, `close_date date`, `basis_of_allotment_date date`, `refund_initiation_date date`, `credit_to_demat_date date`, `listing_date date`.
  - Pricing & Size (`NULL` if undisclosed): `price_band_min numeric(12,2)`, `price_band_max numeric(12,2)`, `final_issue_price numeric(12,2)`, `face_value numeric(10,2)`, `lot_size integer CHECK (lot_size > 0)`, `min_retail_lots integer DEFAULT 1`, `total_issue_size_cr numeric(14,2)`, `fresh_issue_size_cr numeric(14,2)`, `ofs_size_cr numeric(14,2)`, `total_shares bigint`, `fresh_shares bigint`, `ofs_shares bigint`.
  - Reservations & Objectives: `qib_pct numeric(5,2)`, `nii_pct numeric(5,2)`, `snii_pct numeric(5,2)`, `bnii_pct numeric(5,2)`, `retail_pct numeric(5,2)`, `employee_quota_notes text`, `objectives_breakdown jsonb` (`[{category, amount_cr, pct, notes}]`).
  - Intermediaries: `registrar_name text`, `registrar_url text`, `brlms text[] DEFAULT '{}'`.
  - Freshness & Verification: `verification_status text NOT NULL DEFAULT 'unverified' CHECK (verification_status IN ('unverified','verified'))`, `verified_by uuid FK(profiles.id)`, `verified_at timestamptz`, `last_data_updated_at timestamptz NOT NULL DEFAULT now()`, `created_at timestamptz`, `updated_at timestamptz`.
- **Constraints:** `CHECK (price_band_max IS NULL OR price_band_min IS NULL OR price_band_max >= price_band_min)`, `CHECK (close_date IS NULL OR open_date IS NULL OR close_date >= open_date)`.
- **Indexes:** `idx_ipos_status_open_date`, `idx_ipos_segment_status`, `idx_ipos_close_date`, `UNIQUE(slug)`.
- **Access / RLS:** Public SELECT where `is_published = true`. Full write restricted to admin roles.

### 2.5 `ipo_dates_and_status_history`
- **Purpose:** Tracks every date revision, price-band change, addendum, and lifecycle transition for transparency and `information_updated` notifications.
- **Columns:** `id uuid PK`, `ipo_id uuid NOT NULL FK(ipos.id ON DELETE CASCADE)`, `change_type text NOT NULL CHECK (change_type IN ('status_change','date_change','price_band_change','issue_size_change','addendum_note'))`, `field_name text`, `old_value text`, `new_value text`, `reason text`, `source_reference_id uuid FK(source_references.id)`, `changed_by uuid FK(profiles.id)`, `changed_at timestamptz NOT NULL DEFAULT now()`.
- **Indexes:** `(ipo_id, changed_at DESC)`.
- **Access / RLS:** Public SELECT for published IPOs; admin INSERT only (append-only).

### 2.6 `financial_years`
- **Purpose:** Normalized reporting period definitions supporting full FYs (`FY24`, `FY25`) and interim/stub periods (`9M FY26`, `H1 FY26`).
- **Columns:** `id uuid PK`, `company_id uuid NOT NULL FK(companies.id ON DELETE CASCADE)`, `label text NOT NULL` (e.g., `'FY25'`, `'9M FY26'`), `fiscal_year_end date NOT NULL`, `period_start date`, `period_end date NOT NULL`, `months_covered smallint NOT NULL CHECK (months_covered BETWEEN 1 AND 12)`, `period_type text NOT NULL CHECK (period_type IN ('FY','HY','9M','Q','STUB'))`, `basis text NOT NULL DEFAULT 'consolidated' CHECK (basis IN ('consolidated','standalone'))`, `is_interim boolean NOT NULL DEFAULT false`, `is_audited boolean NOT NULL DEFAULT true`, `is_restated boolean NOT NULL DEFAULT false`, `created_at timestamptz`.
- **Constraints:** `UNIQUE (company_id, label, basis)`.
- **Indexes:** `(company_id, period_end DESC)`.
- **Access / RLS:** Public SELECT for published companies; admin write.

### 2.7 `ipo_financials`
- **Purpose:** Base financial statement figures (all stored in `₹ Crores` except EPS in `₹`). Ratios are computed deterministically in application/shared code (optional cached columns noted only if clearly marked derived).
- **Columns:**
  - `id uuid PK`, `financial_year_id uuid UNIQUE NOT NULL FK(financial_years.id ON DELETE CASCADE)`.
  - Unit & Source: `currency text NOT NULL DEFAULT 'INR'`, `unit_note text DEFAULT 'INR Crores (EPS in INR)'`, `source_reference_id uuid FK(source_references.id)`, `verification_status text NOT NULL DEFAULT 'unverified' CHECK (verification_status IN ('unverified','ai_draft','verified','rejected'))`, `verified_by uuid FK(profiles.id)`, `verified_at timestamptz`.
  - Income Statement: `revenue_cr numeric(18,2)`, `other_income_cr numeric(18,2)`, `ebitda_cr numeric(18,2)`, `depreciation_cr numeric(18,2)`, `finance_cost_cr numeric(18,2)`, `pbt_cr numeric(18,2)`, `pat_cr numeric(18,2)`, `eps_basic numeric(12,2)`, `eps_diluted numeric(12,2)`.
  - Balance Sheet: `total_assets_cr numeric(18,2)`, `total_liabilities_cr numeric(18,2)`, `total_borrowings_cr numeric(18,2)`, `cash_and_equivalents_cr numeric(18,2)`, `net_worth_cr numeric(18,2)`.
  - Cash Flow: `operating_cash_flow_cr numeric(18,2)`, `investing_cash_flow_cr numeric(18,2)`, `financing_cash_flow_cr numeric(18,2)`.
  - Optional Disclosed Ratios (only when directly quoted from RHP for cross-check against computed values): `reported_roe_pct numeric(8,2)`, `reported_roce_pct numeric(8,2)`, `reported_de_ratio numeric(8,2)`.
  - `notes text`, `created_at timestamptz`, `updated_at timestamptz`.
- **Access / RLS:** Public SELECT only when `verification_status = 'verified'` and parent company has a published IPO.

### 2.8 `source_references`
- **Purpose:** Canonical evidence ledger linking facts, financials, risks, and findings to verifiable official or secondary disclosures.
- **Columns:** `id uuid PK`, `company_id uuid FK(companies.id)`, `ipo_id uuid FK(ipos.id)`, `source_tier text NOT NULL CHECK (source_tier IN ('regulatory_filing','exchange_disclosure','company_ir','registrar','secondary_source'))`, `source_name text NOT NULL` (e.g., `'SEBI'`, `'RHP'`, `'NSE India'`), `document_title text NOT NULL`, `source_url text NOT NULL`, `publication_date date`, `page_reference text` (e.g., `'pp. 28–31, Risk Factor #4'`), `extraction_date date`, `verification_status text NOT NULL DEFAULT 'unverified' CHECK (verification_status IN ('unverified','verified','outdated','broken_link'))`, `notes text`, `created_at timestamptz`.
- **Indexes:** `(ipo_id)`, `(company_id)`, `(source_tier)`.
- **Access / RLS:** Public SELECT for sources referenced by published content; admin write.

### 2.9 `ipo_documents`
- **Purpose:** Official downloadable/linked filing records (DRHP, RHP, Addendum, Price Band Ad, Anchor Allocation, Basis of Allotment, Annual Reports).
- **Columns:** `id uuid PK`, `company_id uuid NOT NULL FK(companies.id)`, `ipo_id uuid FK(ipos.id)`, `doc_type text NOT NULL CHECK (doc_type IN ('drhp','rhp','prospectus','addendum','price_band_ad','anchor_allocation','basis_of_allotment','annual_report','investor_presentation','other'))`, `title text NOT NULL`, `file_url text NOT NULL`, `filing_date date`, `page_count integer`, `file_size_mb numeric(8,2)`, `sha256_hash text` (tracks exact version used in local Ollama runs), `source_reference_id uuid FK(source_references.id)`, `created_at timestamptz`.
- **Indexes:** `(ipo_id, doc_type)`.
- **Access / RLS:** Public SELECT for published IPOs; admin write.

### 2.10 `industry_peers`
- **Purpose:** Comparable listed peer records for valuation context—strictly chosen for business-model relevance.
- **Columns:** `id uuid PK`, `company_id uuid NOT NULL FK(companies.id ON DELETE CASCADE)`, `ipo_id uuid FK(ipos.id)`, `peer_name text NOT NULL`, `exchange_symbol text`, `industry_fit_note text NOT NULL` (explains *why* peer is comparable or where business model differs), `revenue_cr numeric(18,2)`, `pat_cr numeric(18,2)`, `eps numeric(12,2)`, `pe_ratio numeric(10,2)`, `pb_ratio numeric(10,2)`, `ev_ebitda numeric(10,2)`, `roe_pct numeric(8,2)`, `roce_pct numeric(8,2)`, `market_cap_cr numeric(18,2)`, `data_as_of_date date`, `source_reference_id uuid FK(source_references.id)`, `created_at timestamptz`, `updated_at timestamptz`.
- **Access / RLS:** Public SELECT for published IPOs; admin write.

### 2.11 `ipo_subscriptions`
- **Purpose:** Time-stamped official subscription snapshots (inserted only when reliably sourced).
- **Columns:** `id uuid PK`, `ipo_id uuid NOT NULL FK(ipos.id ON DELETE CASCADE)`, `as_of_timestamp timestamptz NOT NULL`, `day_number smallint`, `qib_times numeric(10,2)`, `nii_times numeric(10,2)`, `snii_times numeric(10,2)`, `bnii_times numeric(10,2)`, `retail_times numeric(10,2)`, `employee_times numeric(10,2)`, `shareholder_times numeric(10,2)`, `total_times numeric(10,2)`, `source_reference_id uuid FK(source_references.id)`, `verification_status text NOT NULL DEFAULT 'verified' CHECK (verification_status IN ('unverified','verified'))`, `created_at timestamptz`.
- **Indexes:** `(ipo_id, as_of_timestamp DESC)`.
- **Access / RLS:** Public SELECT where `verification_status = 'verified'`; admin write.

### 2.12 `ipo_allotment_information`
- **Purpose:** Allotment metadata, registrar lookup link, and basis-of-allotment notes.
- **Columns:** `id uuid PK`, `ipo_id uuid UNIQUE NOT NULL FK(ipos.id ON DELETE CASCADE)`, `allotment_status text NOT NULL DEFAULT 'pending' CHECK (allotment_status IN ('pending','expected_soon','finalized','delayed'))`, `allotment_date date`, `registrar_name text`, `allotment_check_url text`, `basis_of_allotment_notes text`, `retail_allotment_ratio text` (e.g., `'1 in 8 lots (approx)'` only when officially disclosed), `source_reference_id uuid FK(source_references.id)`, `updated_at timestamptz`.
- **Access / RLS:** Public SELECT for published IPOs; admin write.

### 2.13 `listing_performance`
- **Purpose:** Actual post-listing outcome record and milestone returns—strictly distinct from hypothetical calculator scenarios.
- **Columns:** `id uuid PK`, `ipo_id uuid UNIQUE NOT NULL FK(ipos.id ON DELETE CASCADE)`, `issue_price numeric(12,2)`, `listing_date date`, `listing_exchange text` (`'NSE' \| 'BSE'`), `listing_price numeric(12,2)`, `listing_day_high numeric(12,2)`, `listing_day_low numeric(12,2)`, `listing_day_close numeric(12,2)`, `price_1w numeric(12,2)`, `date_1w date`, `price_1m numeric(12,2)`, `date_1m date`, `price_3m numeric(12,2)`, `date_3m date`, `price_6m numeric(12,2)`, `date_6m date`, `price_1y numeric(12,2)`, `date_1y date`, `latest_price numeric(12,2)`, `latest_price_as_of timestamptz`, `latest_price_source text`, `frozen_research_report_id uuid FK(research_reports.id)`, `retrospective_notes text` (openly records misses & lessons), `source_reference_id uuid FK(source_references.id)`, `updated_at timestamptz`.
- **Note:** Return `%` and `₹` gains are derived deterministically in code from `issue_price` and milestone prices.
- **Access / RLS:** Public SELECT for published IPOs; admin write.

### 2.14 `research_reports`
- **Purpose:** Versioned research assessments enabling AI-draft isolation, human review gating, and immutable pre-listing snapshots.
- **Columns:** `id uuid PK`, `ipo_id uuid NOT NULL FK(ipos.id ON DELETE CASCADE)`, `version_number integer NOT NULL DEFAULT 1`, `status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','ai_draft','needs_review','approved','published','rejected','archived'))`, `is_frozen_at_listing boolean NOT NULL DEFAULT false`, `executive_summary text`, `business_quality_label text`, `financial_health_label text`, `valuation_label text`, `risk_level_label text`, `overall_assessment_label text`, `dimension_assessments jsonb` (11 structured evaluation dimensions + rubric rules applied), `methodology_version text NOT NULL DEFAULT '1.0'`, `confidence_level text CHECK (confidence_level IN ('high','medium','low'))`, `confidence_rationale text`, `unanswered_questions text[]`, `ai_generated boolean NOT NULL DEFAULT false`, `ai_model_name text`, `ai_model_version text`, `ai_run_timestamp timestamptz`, `research_date date`, `reviewed_by uuid FK(profiles.id)`, `reviewed_at timestamptz`, `published_at timestamptz`, `rejection_reason text`, `created_at timestamptz`, `updated_at timestamptz`.
- **Constraints:** `UNIQUE (ipo_id, version_number)`.
- **Indexes:** `(ipo_id, status, version_number DESC)`.
- **Access / RLS:** Public SELECT strictly where `status = 'published'`. All drafts/AI drafts visible only to admin roles.

### 2.15 `research_findings`
- **Purpose:** Individual positive observations, negative observations, risks, or governance flags linked to a research report and backed by a source reference.
- **Columns:** `id uuid PK`, `research_report_id uuid NOT NULL FK(research_reports.id ON DELETE CASCADE)`, `finding_type text NOT NULL CHECK (finding_type IN ('positive','negative','risk','objective_note','anomaly'))`, `category text NOT NULL` (e.g., `'debt'`, `'cash_flow'`, `'customer_concentration'`, `'valuation'`, `'legal'`, `'promoter'`, `'competition'`, `'industry'`, `'regulatory'`), `severity text CHECK (severity IN ('high','medium','low','watch'))`, `title text NOT NULL`, `explanation text NOT NULL`, `quantitative_evidence text`, `source_reference_id uuid FK(source_references.id)`, `page_reference text`, `sort_order integer DEFAULT 0`, `created_at timestamptz`.
- **Indexes:** `(research_report_id, finding_type, sort_order)`.
- **Access / RLS:** Inherits visibility from parent `research_reports.status = 'published'`.

### 2.16 `user_watchlists`
- **Purpose:** Saved/followed IPOs per authenticated user.
- **Columns:** `user_id uuid NOT NULL FK(profiles.id ON DELETE CASCADE)`, `ipo_id uuid NOT NULL FK(ipos.id ON DELETE CASCADE)`, `created_at timestamptz NOT NULL DEFAULT now()`.
- **Primary Key:** `(user_id, ipo_id)`.
- **Access / RLS:** Strict user-own-row policy (`auth.uid() = user_id`) for SELECT/INSERT/DELETE.

### 2.17 `notification_subscriptions`
- **Purpose:** Browser Web Push subscription endpoints per user device.
- **Columns:** `id uuid PK`, `user_id uuid NOT NULL FK(profiles.id ON DELETE CASCADE)`, `endpoint text UNIQUE NOT NULL`, `p256dh_key text NOT NULL`, `auth_key text NOT NULL`, `user_agent_summary text`, `platform text` (`'android' \| 'ios_pwa' \| 'desktop' \| 'other'`), `is_active boolean NOT NULL DEFAULT true`, `failure_count smallint NOT NULL DEFAULT 0`, `last_success_at timestamptz`, `last_failure_at timestamptz`, `created_at timestamptz`, `updated_at timestamptz`.
- **Indexes:** `(user_id, is_active)`, `UNIQUE(endpoint)`.
- **Access / RLS:** User can SELECT/INSERT/DELETE own subscriptions. Cron dispatcher uses service role on Cloudflare Worker only.

### 2.18 `notification_preferences`
- **Purpose:** Per-user opt-in toggles and quiet hours.
- **Columns:** `user_id uuid PK FK(profiles.id ON DELETE CASCADE)`, `notify_new_ipo boolean DEFAULT false`, `notify_opening boolean DEFAULT true`, `notify_closing_tomorrow boolean DEFAULT true`, `notify_closing_today boolean DEFAULT true`, `notify_allotment_approaching boolean DEFAULT true`, `notify_allotment_update boolean DEFAULT true`, `notify_listing boolean DEFAULT true`, `notify_important_update boolean DEFAULT true`, `closing_today_time_ist time DEFAULT '09:00'`, `quiet_hours_start_ist time DEFAULT '22:00'`, `quiet_hours_end_ist time DEFAULT '07:30'`, `updated_at timestamptz`.
- **Access / RLS:** Strict `auth.uid() = user_id`.

### 2.19 `scheduled_reminders`
- **Purpose:** Queue & duplicate-prevention ledger for Cron-triggered notifications.
- **Columns:** `id uuid PK`, `user_id uuid NOT NULL FK(profiles.id ON DELETE CASCADE)`, `ipo_id uuid NOT NULL FK(ipos.id ON DELETE CASCADE)`, `event_type text NOT NULL CHECK (event_type IN ('new_ipo','opening','closing_tomorrow','closing_today','allotment_approaching','allotment_update','listing','important_update'))`, `target_date_ist date NOT NULL`, `dedupe_key text UNIQUE NOT NULL` (e.g., `'{user_id}:{ipo_id}:{event_type}:{target_date_ist}'`), `payload jsonb NOT NULL`, `status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','processing','sent','skipped','failed'))`, `attempts smallint NOT NULL DEFAULT 0`, `error_message text`, `scheduled_for timestamptz NOT NULL`, `sent_at timestamptz`, `created_at timestamptz`.
- **Indexes:** `(status, scheduled_for)`, `UNIQUE(dedupe_key)`.
- **Access / RLS:** No public access; user may SELECT own reminders history if desired; Worker service role manages lifecycle.

### 2.20 `audit_logs`
- **Purpose:** Immutable compliance & security trail for all admin/editorial mutations.
- **Columns:** `id uuid PK`, `actor_user_id uuid FK(profiles.id)`, `actor_role text`, `action text NOT NULL` (e.g., `'ipo.create'`, `'research.publish'`, `'financial.verify'`, `'announcement.send'`), `entity_type text NOT NULL`, `entity_id uuid`, `summary text NOT NULL`, `diff_before jsonb`, `diff_after jsonb`, `created_at timestamptz NOT NULL DEFAULT now()`.
- **Indexes:** `(entity_type, entity_id, created_at DESC)`, `(created_at DESC)`.
- **Access / RLS:** Zero public access; SELECT only for `super_admin` / `reviewer`. Append-only (no UPDATE/DELETE policies granted).

---

## 3. Storage Budget Estimate (Supabase Free: 500 MB)

- 500 Mainboard + SME IPOs with 4 FY rows each, 15 findings, 10 sources, and 5 peers ≈ **15–25 MB** including indexes.
- 5,000 users with watchlists, push subscriptions, and rolling 90-day reminder logs ≈ **15–30 MB**.
- **Rule:** Never store large 300-page DRHP/RHP PDFs inside Supabase Storage (1 GB free limit)! Store official links to SEBI/Exchange/Company URLs instead, and keep downloaded PDFs strictly on the founder's local machine for Ollama processing.
- Total projected MVP DB footprint: **< 60 MB** (< 12% of the 500 MB free limit).

---

## 4. Database Security Summary

1. `ALTER TABLE <table> ENABLE ROW LEVEL SECURITY;` mandatory on **all 20 tables** from migration `0001`.
2. Public (`anon`) role gets `SELECT` only on published/verified rows—never `INSERT/UPDATE/DELETE`.
3. Helper Postgres function `public.has_admin_role(allowed_roles text[])` (`SECURITY DEFINER`, safe `search_path`) keeps RLS policies readable and fast.
4. `service_role` key is stored solely in Cloudflare Worker secrets—never shipped to `apps/web` or committed to Git.
