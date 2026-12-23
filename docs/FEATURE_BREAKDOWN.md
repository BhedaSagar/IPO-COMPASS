# IPO Compass — Feature Breakdown & Prioritization

This document breaks every feature into granular items with priority levels, release scope (`MVP` vs `Post-MVP`), dependencies, and phase mappings.

### Priority Legend

- **P0 — Essential MVP:** Required for a trustworthy, useful, publicly launchable first release.
- **P1 — Important MVP:** Strongly recommended for MVP launch (included in roadmap phases 0–14).
- **P2 — Deferred / Post-MVP:** Valuable enhancements tracked in Phase 15; do not build during MVP.

---

## 1. Feature Matrix

### Module A — IPO Dashboard

| ID | Feature | Priority | Scope | Depends On | Phase |
| :--- | :--- | :--- | :--- | :--- | :--- |
| A-01 | Responsive homepage hero + market overview header | P0 | MVP | Design System | Phase 3 |
| A-02 | Status tabs: Upcoming, Open, Closing Soon, Closed, Allotment Pending, Listed, Historical | P0 | MVP | A-01 | Phase 3 |
| A-03 | IPO Card (name, monogram/logo, segment, dates, countdown, price band, lot, min inv, size, listing date, status) | P0 | MVP | Shared formatters | Phase 3 |
| A-04 | Search by company name | P0 | MVP | A-03 | Phase 3 |
| A-05 | Filter by Mainboard / SME and by Status | P0 | MVP | A-03 | Phase 3 |
| A-06 | Sort by Opening Date / Closing Date | P0 | MVP | A-03 | Phase 3 |
| A-07 | Live IST closing countdown timer | P1 | MVP | A-03 | Phase 3 |
| A-08 | Last updated timestamp (IST) per card/section | P0 | MVP | DB API | Phase 3 / 4 |
| A-09 | Clear `MOCK / SAMPLE` badge support for pre-DB demos | P0 | MVP | A-03 | Phase 3 |
| A-10 | Watchlist heart/bell quick toggle on card | P1 | MVP | Auth + Watchlist | Phase 10 |
| A-11 | Calendar grid / timeline view of IPO dates | P1 | MVP | A-03 | Phase 3 |
| A-12 | Saved custom filter presets & sector filters | P2 | Future | Phase 14 launch | Phase 15 |

### Module B — Complete IPO Detail Page

| ID | Feature | Priority | Scope | Depends On | Phase |
| :--- | :--- | :--- | :--- | :--- | :--- |
| B-01 | Hero header with issue status, dates, price band, segment, quick actions | P0 | MVP | DB API | Phase 6 |
| B-02 | Issue summary grid (Total, Fresh, OFS, Lot Size, Min Inv, Registrar, BRLMs, Exchanges) | P0 | MVP | B-01 | Phase 6 |
| B-03 | Timeline stepper (Open → Close → Allotment → Refund/Credit → Listing) | P0 | MVP | B-01 | Phase 6 |
| B-04 | Official prospectus document links (DRHP, RHP, Addendum, Price Band Ad) | P0 | MVP | `ipo_documents` | Phase 6 |
| B-05 | Share reservation breakdown (QIB / NII / sNII / bNII / Retail / Employee) | P1 | MVP | B-01 | Phase 6 |
| B-06 | Subscription status display (verified + timestamped only) | P1 | MVP | `ipo_subscriptions` | Phase 6 |
| B-07 | Allotment info & official registrar link | P1 | MVP | `ipo_allotment_information` | Phase 6 |
| B-08 | Explicit `Unavailable / Pending / Not Disclosed` states | P0 | MVP | Shared components | Phase 6 |
| B-09 | Sticky section navigation (Overview / Research / Financials / Risks / Calculator / Listing) | P1 | MVP | B-01 | Phase 6 |
| B-10 | Actual listing summary banner once listed | P1 | MVP | Module G | Phase 12 |

### Module C — Company Research

| ID | Feature | Priority | Scope | Depends On | Phase |
| :--- | :--- | :--- | :--- | :--- | :--- |
| C-01 | About the company (plain-language model, products, customers, revenue sources) | P0 | MVP | DB Schema | Phase 6 |
| C-02 | Business overview (segments, geo mix, customer/supplier concentration, moats, outlook) | P1 | MVP | C-01 | Phase 6 |
| C-03 | Management & promoters (backgrounds, shareholding pre/post, governance, legal disclosures) | P1 | MVP | C-01 | Phase 6 |
| C-04 | Multi-year financial statements table (consolidated/standalone labeled) | P0 | MVP | `ipo_financials` | Phase 6 / 7 |
| C-05 | Deterministic financial ratio engine (growth, margins, ROE, ROCE, D/E, EPS) | P0 | MVP | C-04 | Phase 7 |
| C-06 | Interactive financial charts (Revenue, EBITDA/PAT, Margins, Debt, Cash Flow) | P0 | MVP | C-05 + Recharts | Phase 7 |
| C-07 | Beginner explainer tooltips (Revenue vs Profit, PAT vs Operating Cash Flow) | P1 | MVP | C-04 | Phase 7 |
| C-08 | Valuation metrics (P/E, P/B, EV/EBITDA, Market Cap at upper band) | P0 | MVP | C-05 | Phase 7 |
| C-09 | Comparable listed peers table & valuation context narrative | P1 | MVP | `industry_peers` | Phase 7 |
| C-10 | IPO objectives breakdown (Fresh issue uses vs OFS share) with visual bar | P0 | MVP | C-01 | Phase 6 |
| C-11 | Categorized Risk Analysis with evidence & DRHP/RHP page citations | P0 | MVP | `research_findings` | Phase 6 / 7 |
| C-12 | Side-by-side comparison of two IPOs | P2 | Future | Post-MVP | Phase 15 |

### Module D — Honest IPO Review & Assessment Engine

| ID | Feature | Priority | Scope | Depends On | Phase |
| :--- | :--- | :--- | :--- | :--- | :--- |
| D-01 | 11-dimension structured rubric documented publicly | P0 | MVP | Module C | Phase 7 |
| D-02 | 5 rolled-up assessment cards (Business, Financial Health, Valuation, Risk, Overall) | P0 | MVP | D-01 | Phase 7 |
| D-03 | Positives, Negatives, Material Risks, and Unanswered Questions sections | P0 | MVP | D-01 | Phase 7 |
| D-04 | Research date, confidence level, verification status & source links | P0 | MVP | `source_references` | Phase 7 |
| D-05 | Methodology explainer page (`/methodology`) | P0 | MVP | D-01 | Phase 7 |
| D-06 | Educational disclaimer banner (no Apply/Avoid, no personalized advice) | P0 | MVP | Global Layout | Phase 2 |
| D-07 | Local Ollama PDF extraction & draft generation pipeline | P1 | MVP | Phase 4–7 | Phase 8 |
| D-08 | Human verification & approval gate before publishing AI drafts | P0 | MVP | D-07 + Admin | Phase 8 |
| D-09 | Automated anomaly checks (e.g., PAT > 0 while OCF < 0, debt spike) | P1 | MVP | C-05 | Phase 7 / 8 |

### Module E — Profit & Loss Scenario Calculator

| ID | Feature | Priority | Scope | Depends On | Phase |
| :--- | :--- | :--- | :--- | :--- | :--- |
| E-01 | Standalone `/calculator` page + embedded tab inside IPO Detail | P0 | MVP | Design System | Phase 9 |
| E-02 | Inputs: issue price, lots, shares/lot, shares allotted, hypothetical listing price | P0 | MVP | E-01 | Phase 9 |
| E-03 | Outputs: investment, selling value, gross P&L (₹), return (%) | P0 | MVP | E-02 | Phase 9 |
| E-04 | Bear / Base / Bull scenario builder + interactive comparison chart | P0 | MVP | E-03 | Phase 9 |
| E-05 | Hypothetical & excludes-charges/taxes disclaimer banner | P0 | MVP | E-01 | Phase 9 |
| E-06 | Optional tax/charges toggle with explicit editable assumption rates | P2 | Future | Post-MVP | Phase 15 |
| E-07 | Unit tests for edge cases (partial allotment, zero gain, negative listing, large lots) | P0 | MVP | E-03 | Phase 9 |

### Module F — Smart IPO Notification System

| ID | Feature | Priority | Scope | Depends On | Phase |
| :--- | :--- | :--- | :--- | :--- | :--- |
| F-01 | Email/password auth (Supabase Auth) + optional magic link / OAuth later | P0 | MVP | Supabase | Phase 10 |
| F-02 | User profile & Watchlist page (`/watchlist`) | P0 | MVP | F-01 | Phase 10 |
| F-03 | Per-user notification preferences (8 event types + quiet hours) | P1 | MVP | F-02 | Phase 10 |
| F-04 | Web Push Service Worker + VAPID key setup | P1 | MVP | F-02 | Phase 11 |
| F-05 | Cloudflare Workers Cron Trigger scheduler (`Asia/Kolkata` aware) | P1 | MVP | F-04 | Phase 11 |
| F-06 | Duplicate-prevention ledger (`scheduled_reminders` unique key) | P0 | MVP | F-05 | Phase 11 |
| F-07 | Dead subscription pruning (`410 Gone` / `404` cleanup) | P1 | MVP | F-05 | Phase 11 |
| F-08 | iOS Home Screen PWA install guidance banner | P1 | MVP | F-04 | Phase 11 |
| F-09 | Email / Telegram / WhatsApp reminder channels | P2 | Future | Post-MVP | Phase 15 |
| F-10 | Offline PWA caching for previously viewed IPO research | P2 | Future | Post-MVP | Phase 15 |

### Module G — Listing Performance Tracker

| ID | Feature | Priority | Scope | Depends On | Phase |
| :--- | :--- | :--- | :--- | :--- | :--- |
| G-01 | Listing performance table (Issue vs Listing price, gain ₹ / %) | P1 | MVP | Module B | Phase 12 |
| G-02 | Milestone returns: Listing Day, 1W, 1M, 3M, 6M, 1Y | P1 | MVP | G-01 | Phase 12 |
| G-03 | Performance vs Issue Price chart | P1 | MVP | G-02 | Phase 12 |
| G-04 | Frozen pre-listing research snapshot vs actual outcome view | P1 | MVP | Module D | Phase 12 |
| G-05 | Methodology retrospective notes ("Never hide misses") | P1 | MVP | G-04 | Phase 12 |
| G-06 | Licensed real-time post-listing price feed | P2 | Future | Commercial licensing | Phase 15 |
| G-07 | Portfolio-level tracking across applied IPOs | P2 | Future | Post-MVP | Phase 15 |

### Module H — Admin Dashboard

| ID | Feature | Priority | Scope | Depends On | Phase |
| :--- | :--- | :--- | :--- | :--- | :--- |
| H-01 | RBAC-protected `/admin` route & API middleware | P0 | MVP | Auth + `admin_roles` | Phase 4 / 5 |
| H-02 | Company & IPO CRUD + status lifecycle manager | P0 | MVP | H-01 | Phase 5 |
| H-03 | Financial statement & FY data entry editor with inline ratio preview | P0 | MVP | H-02 | Phase 5 / 7 |
| H-04 | Official document & source reference manager | P0 | MVP | H-02 | Phase 5 |
| H-05 | Research draft review, diff, approve, reject & publish workflow | P0 | MVP | Module D / Phase 8 | Phase 8 |
| H-06 | Notification announcement broadcaster (for important updates/allotment) | P1 | MVP | Module F | Phase 11 |
| H-07 | Audit log viewer (`audit_logs`) | P1 | MVP | H-01 | Phase 5 |
| H-08 | CSV/JSON export & manual backup trigger | P1 | MVP | H-01 | Phase 13 |

### Platform & Cross-Cutting Features

| ID | Feature | Priority | Scope | Depends On | Phase |
| :--- | :--- | :--- | :--- | :--- | :--- |
| X-01 | Dark-first + polished Light theme toggle (persisted) | P0 | MVP | Design System | Phase 2 |
| X-02 | Centralized brand configuration (`brand.ts`) | P0 | MVP | Foundation | Phase 1 |
| X-03 | About, Methodology, Compliance/Disclaimer & Privacy pages | P0 | MVP | Layout | Phase 2 / 7 |
| X-04 | SEO metadata, Open Graph cards & sitemap for public IPO pages | P1 | MVP | Phase 6 | Phase 13 |
| X-05 | Hindi / Gujarati / regional language support | P2 | Future | Post-MVP | Phase 15 |
| X-06 | Mobile native app (React Native / Expo) | P2 | Future | Post-MVP | Phase 15 |

---

## 2. MVP vs Future Summary

- **MVP (Phases 0–14):** Full Mainboard-priority (SME-ready) public dashboard, detailed company research pages, deterministic financial ratio & valuation framework, honest evidence-based assessments, P&L scenario calculator, local Ollama research assistant with human verification gate, authenticated watchlist + Web Push reminders (Cloudflare Cron + VAPID), post-listing outcome tracker, secure admin dashboard with audit logs, full QA, and ₹0 deployment on Cloudflare + Supabase + GitHub.
- **Post-MVP (Phase 15):** Licensed market-data APIs, multi-IPO comparison matrix, side-by-side tax-adjusted calculator mode, extra notification channels (email/Telegram), advanced historical analytics, regional Indian languages, offline PWA enhancements, and potential native mobile app.
