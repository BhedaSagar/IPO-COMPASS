# IPO Compass — Product Requirements Document (PRD)

This document defines the functional requirements (FR), non-functional requirements (NFR), user stories, and acceptance criteria across all eight modules of **IPO Compass**.

---

## 1. Functional Requirements by Module

### Module A — IPO Dashboard

- **FR-A1 — Status Categorization:** Display IPOs grouped or filterable across seven lifecycle categories:
  1. `Upcoming` (announced / DRHP filed / dates scheduled or announced)
  2. `Open` (currently accepting applications in IST window)
  3. `Closing Soon` (derived view: `Open` and closing within the next 24 hours / same calendar day IST)
  4. `Closed` (bidding closed, awaiting listing or allotment)
  5. `Allotment Pending` (bidding closed, allotment not yet finalized/confirmed)
  6. `Listed` (listed within the active tracking window, e.g., last 180 days)
  7. `Historical` (archived listed IPOs or withdrawn/lapsed issues, explicitly labeled)
- **FR-A2 — IPO Card Content:** Each card must display company name, logo (or clean typographic monogram fallback when unavailable), segment (`Mainboard` / `SME`), open date, close date, live countdown to closing (for `Open`/`Closing Soon` only), price band (`₹min – ₹max`), lot size, minimum retail investment (`maxPrice × lotSize`), total issue size (`₹ Cr`), listing date (or `TBA`), and current status badge.
- **FR-A3 — Search, Filter, Sort:**
  - Instant search by company name (and ticker/symbol when available).
  - Filter by segment: `All` | `Mainboard` | `SME`.
  - Filter by status (matching FR-A1).
  - Sort by: Opening date (asc/desc), Closing date (asc/desc), Issue size (optional).
- **FR-A4 — Watchlist Integration:** Users can toggle an IPO into their watchlist from the card or detail page (prompts sign-in if unauthenticated).
- **FR-A5 — Freshness & Honesty:** Display a visible `Last updated` timestamp (formatted in `Asia/Kolkata`) on every time-sensitive section/card. Never display fabricated live subscription ticks or fake market tickers.

### Module B — Complete IPO Detail Page

- **FR-B1 — Basic Information:** Company name, industry/sector, plain-language description, Mainboard/SME classification, open date, close date, tentative/confirmed allotment date, listing date, price band, lot size, minimum retail investment (and HNI/sNII/bNII lots when available), total issue size, Fresh Issue amount, Offer for Sale (OFS) amount, registrar, book-running lead managers (BRLMs), exchanges (NSE/BSE), and links to official prospectus documents (DRHP, RHP, Addendum, Price Band Ad).
- **FR-B2 — Issue Structure & Reservations:** Share reservation breakdown (QIB, NII/HNI including sNII/bNII split if applicable, Retail/RII, Employee/Shareholder quotas when applicable) with percentages and share counts where disclosed.
- **FR-B3 — Subscription, Allotment & Listing Blocks:**
  - Subscription data by investor category *only* when verified and timestamped with source.
  - Allotment information (date, registrar portal link, basis of allotment note if available).
  - Actual listing data (NSE/BSE listing price, opening/high/low/close on listing day if verified).
- **FR-B4 — Missing Data Handling:** Unavailable values must render as `Not disclosed`, `Pending`, or `Unavailable`—never as `₹0`, `0x`, or blank misleading fields.
- **FR-B5 — Research & Calculator Navigation:** Clear tabbed or anchored navigation between *Overview*, *Company Research*, *Financials & Valuation*, *Assessment & Risks*, *P&L Calculator*, and *Listing Performance*.

### Module C — Company Research

- **FR-C1 — About the Company:** Incorporation year, core business activity, products/services, industry, customer segments, revenue model, and plain-language explanation ("How this company makes money in 60 seconds").
- **FR-C2 — Business Overview:** Business segments, revenue mix by segment and geography, customer concentration, supplier concentration, distribution channels, competitive advantages (moats), and industry outlook (sourced).
- **FR-C3 — Management & Promoters:** Promoter names and backgrounds, key managerial personnel, pre-IPO and post-IPO promoter shareholding (when disclosed), notable shareholding changes, corporate governance disclosures, and material disclosed legal/regulatory proceedings—presented strictly factually without unsupported allegations.
- **FR-C4 — Financial Analysis:**
  - Multi-year historical tables (3+ FYs plus latest stub/interim period whenever disclosed in DRHP/RHP).
  - Consolidated vs Standalone indicator clearly displayed.
  - Core metrics: Revenue from Operations, Revenue Growth (%), EBITDA, EBITDA Margin (%), PAT, PAT Margin (%), EPS (Basic & Diluted), Total Assets, Total Liabilities, Total Borrowings (Debt), Net Worth, Operating Cash Flow (OCF), Investing Cash Flow (ICF), Financing Cash Flow (FCF), ROE (%), ROCE (%), Debt-to-Equity (D/E).
  - Interactive charts for revenue, profit, margins, debt, and cash flows.
  - Plain-language tooltips / explainer callouts distinguishing revenue growth from profit growth, and accounting profit (PAT) from operating cash flow (OCF).
  - Every computed ratio is calculated deterministically from stored base figures (with formula note).
- **FR-C5 — IPO Valuation:**
  - Post-issue and pre-issue valuation metrics (where derivable and clearly labeled): P/E, P/B, EV/EBITDA, EPS, Market Cap at upper price band.
  - Comparable listed peer table (selected strictly for business-model relevance; never forced irrelevant peers).
  - Qualitative valuation narrative: explains whether valuation appears *Relatively Inexpensive*, *Broadly Reasonable*, *Rich / Expensive*, or *Insufficient Data for Peer Comparison*—with context on growth, margins, and model differences.
- **FR-C6 — IPO Objectives:** Exact breakdown of intended proceeds: Business Expansion / CapEx, Debt Repayment, Working Capital, Acquisitions, General Corporate Purposes, Issue Expenses, and OFS proceeds (explicitly clarifying which money enters the company vs goes to selling shareholders).
- **FR-C7 — Risk Analysis:** Prominent, categorized list of disclosed and researched risks (Debt, Weak Cash Flow, Customer Concentration, Supplier Dependency, Declining Profitability, Competition, Regulatory, Legal/Litigation, Promoter/Governance, Industry, Valuation, Product Concentration, Other Material Risks). Each risk includes severity tag (`High` / `Medium` / `Low` / `Watch`), plain-language explanation, quantitative evidence (where available), and source reference with page number.

### Module D — Honest IPO Review & Assessment Engine

- **FR-D1 — Eleven Evaluation Dimensions:** Structured evaluation across:
  1. Business Quality
  2. Revenue Growth
  3. Profitability
  4. Cash-Flow Quality
  5. Debt Position
  6. Management & Promoter Disclosures
  7. Industry Outlook
  8. Competitive Position
  9. IPO Valuation
  10. IPO Fund Utilization
  11. Risk Factors
- **FR-D2 — Five Rolled-Up Assessments:** Separate, transparent ratings/labels (not black-box numbers) for:
  - Business Quality
  - Financial Health
  - Valuation Attractiveness
  - Risk Level
  - Overall Research Assessment (descriptive research summary, *not* a buy/apply signal)
- **FR-D3 — Mandatory Evidence Structure:** Every published assessment must display:
  - Positive factors
  - Negative factors
  - Important risks
  - Unanswered questions
  - Supporting financial evidence
  - Linked source documents
  - Research date & reviewer verification status
  - Confidence level (`High` / `Medium` / `Low`, based on data completeness & disclosure clarity)
  - Full link/drawer to the written methodology explaining every band and rule.
- **FR-D4 — Deterministic Explainability:** Any numeric sub-indicator (if used in Phase 7) must be computed by a documented deterministic rubric from verified inputs—never randomly generated by an LLM.
- **FR-D5 — Regulatory Guardrail:** No personalized financial advice, no guaranteed-return wording, no "Apply / Avoid / Must Buy" labels, and a persistent concise educational disclaimer on research and calculator views.

### Module E — Profit & Loss Scenario Calculator

- **FR-E1 — User Inputs:** IPO issue price (defaults to upper band when launched from a detail page), number of lots, shares per lot (auto-filled from IPO if available), allotted shares (defaults to `lots × sharesPerLot`, editable for partial allotment), and hypothetical listing/selling price.
- **FR-E2 — Deterministic Outputs:**
  - Total Investment = `Issue Price × Shares Allotted` (and optional Applied Amount vs Blocked Amount clarity when partial allotment is entered).
  - Hypothetical Selling Value = `Hypothetical Selling Price × Shares Allotted`.
  - Gross Profit / Loss = `(Selling Price - Purchase Price) × Number of Shares`.
  - Return Percentage = `((Selling Price - Purchase Price) / Purchase Price) × 100`.
- **FR-E3 — Scenario Comparison:** Editable Bear-case, Base-case, and Bull-case scenarios displayed side by side and visualized as a clean comparison chart (bar/waterfall/diverging chart).
- **FR-E4 — Clear Labelling:** Prominent label stating all scenarios are **hypothetical mathematical illustrations**—not forecasts or probability estimates. Explicit note that displayed figures **exclude brokerage, STT, stamp duty, GST, depository charges, and capital-gains taxes** unless explicitly toggled with documented assumptions (default: excluded).

### Module F — Smart IPO Notification System

- **FR-F1 — Account & Watchlist:** Registration, login, logout, profile management, follow/unfollow IPOs, view saved IPOs.
- **FR-F2 — Reminder Types:** Support user toggles for:
  1. New IPO announced
  2. IPO opening reminder
  3. IPO closing tomorrow (IST)
  4. IPO closing today (IST)
  5. Allotment date approaching
  6. Allotment status update (when admin publishes verified update)
  7. Listing date reminder
  8. Important IPO information updated (price band/date change/addendum)
- **FR-F3 — Web Push Delivery:** Native Web Push API, Service Worker, VAPID authentication, Cloudflare Workers Cron Triggers operating on `Asia/Kolkata` schedule logic.
- **FR-F4 — Deduplication & Respect:** Database-enforced idempotency keys prevent duplicate sends per `(user, ipo, event_type, target_date)`. Respect browser permission denial and per-user preferences. Quiet hours support (default: avoid 22:00–07:30 IST).
- **FR-F5 — Platform Guidance:** Clear in-app helper explaining browser notification limits, specifically the iOS requirement to add the site to the **Home Screen** (iOS 16.4+, standalone PWA mode).

### Module G — Listing Performance Tracker

- **FR-G1 — Actual Outcome Storage:** Record issue price, actual listing price (NSE/BSE with source), listing gain/loss (`₹` and `%`), listing-day OHLC where verified, and milestone snapshots: 1 week, 1 month, 3 months, 6 months, 1 year (only when reliably sourced and timestamped).
- **FR-G2 — Visual Separation:** Clearly separate *Actual Historical Performance* from *Hypothetical Scenarios*.
- **FR-G3 — Research Accountability Log:** Link each listed IPO's actual outcome back to its frozen pre-listing research assessment snapshot (`research_report_version`), including a "What changed / Lesson noted" field. Never delete or hide misses.

### Module H — Admin Dashboard

- **FR-H1 — Access Control:** Protected by Supabase Auth + `admin_roles` RBAC (`super_admin`, `editor`, `reviewer`, `research_bot_local` limited draft role optional). Public users can never mutate official data.
- **FR-H2 — CRUD & Workflow:** Manage companies, IPOs, date revisions & status transitions, financial years & line items, official documents, peers, research reports (Draft → Needs Review → Approved → Published → Archived), source references, subscriptions, allotment updates, listing performance, and notification announcements.
- **FR-H3 — Verification Controls:** Every financial record and research report tracks `verification_status` (`unverified`, `ai_draft`, `verified`, `rejected`), `verified_by`, and `verified_at`.
- **FR-H4 — Audit Logging:** Every create/update/delete/publish/approve action on official tables records actor, timestamp, entity, and before/after diff summary in `audit_logs`.

---

## 2. Non-Functional Requirements (NFR)

| Category | Requirement | Target / Standard |
| :--- | :--- | :--- |
| **Performance** | Fast initial load on Indian 4G/mobile networks | Lighthouse Performance ≥ 90 on static public views; code-split charts/admin routes. |
| **Availability** | Public site uptime independent of founder's PC | 100% served from Cloudflare Pages/Workers + Supabase; zero runtime link to local Ollama. |
| **Cost** | MVP operating budget | ₹0/month (strict free-tier compliance; see `COST_AND_SERVICE_LIMITS.md`). |
| **Timezone & Locale** | Consistent Indian conventions | Store timestamps in UTC (`timestamptz`); compute schedules & display dates in `Asia/Kolkata`. |
| **Accessibility** | Inclusive UI | WCAG 2.1 AA contrast, full keyboard navigation, semantic HTML, ARIA labels, `prefers-reduced-motion`, textual chart summaries. |
| **Responsiveness** | Fluid layout across devices | Tested at `360px`, `390px`, `768px`, `1024px`, `1280px`, and `1440px+`. |
| **Security** | Least-privilege & secret hygiene | Supabase RLS on all tables, Zod validation on API inputs, CORS allowlist, no secrets in Git/frontend, no PII beyond email/display name/push endpoints. |
| **Accuracy** | Zero fabricated data | Missing data is `NULL` in DB and rendered explicitly; deterministic math for all ratios and P&L calculations. |
| **Maintainability** | Modular monorepo structure | Strict TypeScript, shared types/schemas/formatters, clear docs updated each phase. |

---

## 3. Core User Stories & Acceptance Criteria

### Story 1 — Checking Closing-Soon IPOs (Retail Investor)
> *As a busy retail investor, I want to immediately see which Mainboard IPOs are closing today or tomorrow, with lot size, minimum investment, and a countdown, so I don't miss an application window.*

- **AC1:** Homepage highlights `Open` and `Closing Soon` IPOs above or immediately below the hero with IST closing countdowns.
- **AC2:** Minimum investment matches `upper_price_band × lot_size` (computed, never hardcoded inconsistently).
- **AC3:** Last updated timestamp is visible in `DD MMM YYYY, HH:mm IST`.
- **AC4:** When zero IPOs are currently open, an honest empty state shows the next upcoming IPO(s) instead of fake entries.

### Story 2 — Understanding a Company Before Applying (Beginner Investor)
> *As a first-time investor, I want a plain-language summary of what a company does, whether it makes cash profits, how much debt it has, and what the main risks are, so I can make an informed decision.*

- **AC1:** Detail page opens with a concise "Company at a Glance" summary and business model explanation free of unexplained jargon.
- **AC2:** Financial section displays Revenue, PAT, OCF, and Debt visually and explicitly notes when Revenue rises faster than PAT or when PAT is positive while OCF is negative.
- **AC3:** Risk section is visible without deep scrolling inside hidden tabs and cites the DRHP/RHP section/page.
- **AC4:** No "Apply" or "Avoid" recommendation appears anywhere on the page.

### Story 3 — Checking Potential Listing Outcomes (Investor)
> *As an investor, I want to enter my allotted shares and test Bear/Base/Bull hypothetical listing prices so I know how much ₹ I could gain or lose.*

- **AC1:** Calculator matches `(Selling − Purchase) × Shares` exactly across unit tests.
- **AC2:** Partial allotment (e.g., 1 lot allotted out of 3 applied) is clearly handled.
- **AC3:** Hypothetical and excludes-charges/taxes notices are clearly visible.

### Story 4 — Getting Timely Closing Reminders (Mobile User)
> *As a mobile user, I want to follow an IPO and get a push notification the day before and the morning of closing, without getting spammed with duplicates.*

- **AC1:** User signs in, clicks "Remind Me / Follow", and toggles desired event types.
- **AC2:** Cron trigger running twice on the same day sends at most one reminder per `(user, ipo, event_type, target_date)`.
- **AC3:** On iOS Safari outside standalone mode, a clear instruction explains how to add the app to Home Screen to enable Web Push.

### Story 5 — Publishing Verified AI-Assisted Research (Admin)
> *As the site administrator, I want to run Ollama locally on an RHP PDF, review and correct the extracted numbers and draft summary, and publish only after verification.*

- **AC1:** AI draft lands with `verification_status = 'ai_draft'` and is invisible to public queries (enforced by RLS).
- **AC2:** Publishing requires an authenticated admin action and creates an audit log entry.
- **AC3:** Model name, version, generation timestamp, and source page references are retained on the report.

---

## 4. Identified Requirement Gaps & Resolutions

During Phase 0 analysis, the following subtle edge cases were identified and resolved in our design:

| Gap / Potential Conflict | Resolution |
| :--- | :--- |
| **IPO date revisions & extensions:** Indian IPOs occasionally extend closing dates or revise price bands via addendum. | Added `ipo_dates_and_status_history` to preserve change history and automatically flag `information_updated` notification events. |
| **Consolidated vs Standalone financials:** Companies may present both in the RHP. | Store `basis` (`consolidated` \| `standalone`) explicitly on financial rows and default to Consolidated (as per standard equity analysis), clearly badging whichever is shown. |
| **Stub/interim financial periods:** e.g., 6M FY26 or 9M FY26 alongside full FY23–FY25. | Do not treat stub periods as full years in YoY growth or P/E calculations; flag `is_interim` + `months_covered` and annualize only with an explicit disclosure label. |
| **Cloudflare Workers Free 10ms CPU limit vs Web Push crypto:** Node `web-push` fails on Workers and bulk encryption can exceed 10ms CPU. | Use Web Crypto API (`crypto.subtle`) and batched cron dispatch (see `NOTIFICATION_ARCHITECTURE.md`). |
| **Supabase Free 7-day inactivity pause:** Dormant free DB pauses automatically. | Scheduled Workers Cron heartbeat/reminder checks naturally keep the project active; also document manual unpause fallback. |
| **Brand configurability:** Working name "IPO Compass" may change later. | Centralize brand name, tagline, logo asset, legal entity/disclaimer strings, and social links in `packages/shared/src/config/brand.ts`. |
| **SME vs Mainboard nuances:** SME IPOs often have larger lot sizes (₹1L+ minimum), half-yearly reporting, and different lot multiples. | Store `segment` (`mainboard` \| `sme`), `min_lots`, `lot_size`, and flexible `period_type` (`FY`, `HY`, `Q`, `9M`, `STUB`) in the schema from day one. |
| **Pre-listing vs Post-listing Research Integrity:** Changing an old assessment after listing breaks accountability. | Snapshot published research reports as immutable versions (`version_number`, `is_frozen_at_listing`) before updating post-listing commentary. |
