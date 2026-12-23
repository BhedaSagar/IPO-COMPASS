# IPO Compass — Detailed Development Phases Roadmap

Every phase below is a self-contained, testable milestone. **No phase starts until the previous phase is completed, verified, documented, and explicitly approved by the user.**

---

## Roadmap Overview

```mermaid
flowchart LR
    P0["P0: Blueprint"] --> P1["P1: Foundation"]
    P1 --> P2["P2: Design System"]
    P2 --> P3["P3: Public Dashboard (Mock)"]
    P3 --> P4["P4: DB & API"]
    P4 --> P5["P5: Admin IPO Data"]
    P5 --> P6["P6: IPO Detail Pages"]
    P6 --> P7["P7: Research & Ratios"]
    P7 --> P8["P8: Local Ollama AI"]
    P8 --> P9["P9: P&L Calculator"]
    P9 --> P10["P10: Auth & Watchlist"]
    P10 --> P11["P11: Push Notifications"]
    P11 --> P12["P12: Listing Tracker"]
    P12 --> P13["P13: QA & Security"]
    P13 --> P14["P14: Free Deployment"]
    P14 --> P15["P15: Future Post-MVP"]
```

---

### Phase 0 — Discovery & Project Planning *(Current — Completed)*
- **Objective:** Produce a complete, consistent, zero-code architectural and product blueprint inside the existing repository.
- **Deliverables:** All 16 `docs/*.md` files, updated `README.md`, `.env.example`, `.gitignore`.
- **Completion Criteria:** Zero contradictions across docs, clear DB ER diagram, verified free-tier limits, zero application code written.
- **Git Checkpoint:** `docs: complete phase 0 blueprint and architecture planning`

### Phase 1 — Project Foundation
- **Objective:** Establish the clean npm-workspaces monorepo without building product pages yet.
- **Dependencies:** Phase 0 approved.
- **Tasks:**
  - Set up `package.json` workspaces (`apps/web`, `apps/api`, `packages/shared`).
  - Scaffold Vite + React + TypeScript + Tailwind CSS in `apps/web`.
  - Scaffold Cloudflare Workers + Hono + TypeScript (`wrangler.toml`) in `apps/api` with `/api/v1/health`.
  - Create `packages/shared` with `config/brand.ts`, Indian formatters (`₹`, Indian numbering, `DD MMM YYYY`, `Asia/Kolkata`), and starter Zod types.
  - Install Motion for React, Lucide icons, Recharts, Radix UI primitives / utilities, Vitest, ESLint, Prettier.
  - Configure scripts (`dev`, `build`, `lint`, `typecheck`, `test`).
- **Testing:** `typecheck`, `lint`, `build`, formatter unit tests pass; web dev server & worker local dev start cleanly.
- **Git Checkpoint:** `feat(phase-1): initialize monorepo foundation and shared config`

### Phase 2 — Design System & UI Foundation
- **Objective:** Build the dark-first + polished light visual language and reusable component primitives.
- **Dependencies:** Phase 1.
- **Tasks:**
  - Implement semantic CSS variables and Tailwind tokens (dark ink `#0B1020`, teal `#00D4B8`, light theme equivalents).
  - Self-host/bundle typography (`Inter` / `Geist`, tabular numerals).
  - Build global Shell (Navbar, mobile nav, Footer with educational disclaimer, theme toggle with persistence).
  - Build reusable UI primitives: Button, Badge, StatusPill, Card, Input, Select, Tabs (animated `layoutId`), Dialog/Drawer, Tooltip, Accordion, Skeleton, EmptyState, SampleDataBanner, MissingDataValue (`—` / `Not disclosed`).
  - Wrap app in `<MotionConfig reducedMotion="user">`.
  - Build an internal `/design-system` preview route (dev-only) and static legal/info shells (`/methodology`, `/about`, `/privacy`, `/compliance`).
- **Testing:** Contrast check (Dark & Light), keyboard focus navigation, reduced-motion check, responsive screenshots at 360px / 768px / 1280px.
- **Git Checkpoint:** `feat(phase-2): build design system, themes, and app shell`

### Phase 3 — Public IPO Dashboard (Clearly Labeled Sample Data)
- **Objective:** Deliver the complete homepage discovery experience using unmistakable `SAMPLE / MOCK` fixtures before database wiring.
- **Dependencies:** Phase 2.
- **Tasks:**
  - Homepage Hero with inline search and derived stats (strictly reflecting displayed fixture counts).
  - Urgent `Open` & `Closing Soon` showcase with live IST countdown.
  - Interactive Explorer: 7 status categories (`Upcoming`, `Open`, `Closing Soon`, `Closed`, `Allotment Pending`, `Listed`, `Historical`), `Mainboard` / `SME` filter, sorting (open/close date), card vs compact table toggle.
  - IPO Card component with monogram fallback, Fresh vs OFS mini bar, `Last updated` timestamp, and `SAMPLE DATA` ribbon.
  - Calendar timeline view (`/calendar`).
  - Prominent disclaimer banner explaining Phase 3 uses sample mock data only.
- **Testing:** Filter/search/sort unit tests, countdown IST accuracy test, responsive verification across mobile/tablet/desktop.
- **Git Checkpoint:** `feat(phase-3): implement public IPO dashboard and calendar with sample data`

### Phase 4 — Database & Backend API
- **Objective:** Provision Supabase Free (Mumbai region), deploy the 20-table schema + RLS, and connect frontend reads to the Hono Worker API.
- **Dependencies:** Phase 3.
- **Tasks:**
  - Create Supabase dev project; record `.env` locally (never commit).
  - Write numbered SQL migrations in `database/migrations/` (all 20 tables, constraints, indexes, helper role function, strict RLS on every table).
  - Create optional clearly-labeled sample dev seed in `database/seeds/`.
  - Build Hono API routes: `GET /api/v1/health`, `GET /api/v1/ipos`, `GET /api/v1/ipos/:slug`, plus Zod validation, CORS allowlist, structured error handling, cache headers.
  - Add auth JWT + `admin_roles` RBAC middleware skeleton and `/api/v1/admin/*` protected health check.
  - Connect `apps/web` dashboard to live API (with clean empty/error states if DB has zero published IPOs).
- **Testing:** RLS verification (anon cannot write or read drafts/AI drafts), API integration tests, error-state tests.
- **Git Checkpoint:** `feat(phase-4): add Supabase schema, RLS policies, and Hono API`

### Phase 5 — IPO Data Management (Admin Dashboard)
- **Objective:** Enable secure, audited manual entry and verification of Mainboard & SME IPOs.
- **Dependencies:** Phase 4.
- **Tasks:**
  - Build Admin login & RBAC-guarded `/admin` layout.
  - CRUD screens for Companies, IPOs, Date/Status Revisions (`ipo_dates_and_status_history`), Official Documents (`ipo_documents`), Source References (`source_references`), Subscriptions, Allotment info.
  - Financial Year & base financial line-item editor (with explicit unit note & consolidated/standalone basis).
  - Verification controls (`unverified` → `verified`), publish toggle, and `last_data_updated_at` stamping.
  - Append-only `audit_logs` writer & viewer.
  - Enter 2–3 real, manually verified historical/recent Mainboard IPOs (cited directly from SEBI/RHP) to validate the entire data model without mock data!
- **Testing:** Non-admin receives `403`, audit logs written on every mutation, date/price constraint checks verified.
- **Git Checkpoint:** `feat(phase-5): build admin dashboard for verified IPO data management`

### Phase 6 — Company & IPO Detail Pages
- **Objective:** Deliver the complete, trustworthy IPO Detail & Company Research reading experience.
- **Dependencies:** Phase 5.
- **Tasks:**
  - Build `/ipos/:slug` with above-the-fold summary, sticky sub-nav tabs, and right summary rail.
  - Overview tab: Timeline stepper, Fresh vs OFS bar, share reservations (QIB/NII/sNII/bNII/Retail), verified subscription block, allotment/registrar block, official prospectus links.
  - Company & Business tab: Plain-language summary, segments, revenue sources, customer/supplier concentration, geography, distribution, moats, industry outlook.
  - Promoters & Management tab: Backgrounds, pre/post shareholding, governance & factual legal disclosures.
  - IPO Objectives breakdown visualization.
  - Risks & Sources drawer/section with page references.
  - Honest `Not disclosed` / `Pending` / `Unavailable` rendering everywhere.
- **Testing:** Verify missing fields never show `0`, broken/non-HTTP URLs rejected, mobile sticky tab usability verified.
- **Git Checkpoint:** `feat(phase-6): build complete IPO detail and company research views`

### Phase 7 — Financial Analysis & Honest Research Framework
- **Objective:** Add deterministic financial ratios, interactive charts, valuation context, peer comparison, and the explainable 11-dimension research rubric.
- **Dependencies:** Phase 6.
- **Tasks:**
  - Implement pure deterministic ratio engine in `packages/shared/src/finance/` (Revenue/PAT growth, EBITDA/PAT margins, ROE, ROCE, D/E, OCF/PAT, P/E, P/B, EV/EBITDA, Market Cap) + interim/stub guards.
  - Build Recharts suite: Revenue & PAT, Margins, OCF vs PAT comparison, Borrowings & Net Worth, Peer Valuation comparison (`null` gaps never plotted as zero).
  - Beginner explainer tooltips (Revenue vs Profit, PAT vs Operating Cash Flow, P/E, ROCE).
  - Peer comparison table with `industry_fit_note`.
  - Structured Assessment UI (5 rolled-up labels, 11 dimensions, Positives, Negatives, Material Risks, Unanswered Questions, Confidence Level, Verification Date, Sources).
  - Complete `/methodology` page documenting every formula and rule.
  - Admin editor for research reports & findings (`draft` → `published`).
- **Testing:** Extensive unit tests on ratio engine (including zero/negative equity, negative PAT, stub periods, missing fields) verified manually against published RHP figures.
- **Git Checkpoint:** `feat(phase-7): add deterministic financials, charts, and research framework`

### Phase 8 — Local AI Research Engine (Ollama)
- **Objective:** Build the strictly local, zero-cost DRHP/RHP extraction and draft-generation pipeline feeding the admin review queue.
- **Dependencies:** Phase 7.
- **Tasks:**
  - Inspect available PC hardware (RAM, CPU/GPU, disk); install Ollama locally if not installed.
  - Benchmark `qwen3:4b` vs `qwen3:8b` (verify Apache 2.0 license) on 2–3 real RHP excerpts.
  - Build `services/research-engine/`: SHA-256 hashing, page-indexed PDF extraction (`pymupdf` / `pdfplumber`), chapter detection, targeted chunking, structured JSON Ollama prompts, number-grounding & unit validator, retry/resume log.
  - Build Admin JSON draft importer creating `status = 'ai_draft'` reports & `research_findings` (invisible to public via RLS).
  - Build side-by-side Admin Review UI (approve / edit / reject with reason + page citation verification).
- **Testing:** Verify extracted numbers against real RHP pages, verify hallucinated/missing fields become `null`, confirm public site works with Ollama shut off.
- **Git Checkpoint:** `feat(phase-8): implement local Ollama research pipeline and admin review gate`

### Phase 9 — Profit & Loss Scenario Calculator
- **Objective:** Deliver the interactive hypothetical calculator both standalone (`/calculator`) and pre-filled inside each IPO detail page.
- **Dependencies:** Phase 2 (can be scheduled cleanly right here per roadmap; zero blocker on Ollama).
- **Tasks:**
  - Pure P&L calculation helpers in `packages/shared/src/finance/calculator.ts`.
  - Inputs: Issue price, lots, shares/lot, allotted shares (partial allotment support), hypothetical listing price.
  - Bear / Base / Bull scenario builder + Recharts diverging bar comparison chart.
  - Prominent *Hypothetical* and *Excludes brokerage/taxes/STT/charges* notices.
- **Testing:** Unit tests covering breakeven, gain, loss, partial allotment, SME large lots, invalid/zero/negative inputs.
- **Git Checkpoint:** `feat(phase-9): build hypothetical P&L scenario calculator with tests`

### Phase 10 — Authentication & Watchlist
- **Objective:** Let users register, sign in, follow IPOs, and manage reminder preferences securely.
- **Dependencies:** Phase 4 / 6.
- **Tasks:**
  - Sign-up, sign-in, password reset, logout via Supabase Auth (`apps/web`).
  - Profile page (display name, IST timezone label, account deletion flow).
  - Watchlist toggle on IPO cards & detail pages + dedicated `/watchlist` page.
  - Notification preferences form (8 event toggles, preferred `closing_today` IST time, quiet hours).
  - API routes for `/api/v1/profile`, `/api/v1/watchlist`, `/api/v1/notification-preferences` secured by JWT + RLS.
- **Testing:** Cross-user isolation test (User A cannot read/edit User B's watchlist), unauthenticated prompt UX, account delete cascade test.
- **Git Checkpoint:** `feat(phase-10): add user auth, watchlist, and notification preferences`

### Phase 11 — Smart Push Notifications
- **Objective:** Ship reliable, duplicate-free Web Push reminders via Service Worker, VAPID, and Cloudflare Cron Triggers.
- **Dependencies:** Phase 10.
- **Tasks:**
  - Create `scripts/generate-vapid-keys.ts` (one-time P-256 generator).
  - Add `manifest.webmanifest` (`display: standalone`), app icons, and `apps/web/public/sw.js` (always displays visible notification, opens target IPO on click).
  - Implement Web Crypto (`crypto.subtle`) RFC 8291/8292 push sender in `apps/api` (no Node `web-push`!).
  - Implement `/api/v1/push/subscribe` & `/unsubscribe` endpoints.
  - Implement Cloudflare Cron Trigger (`0,30 * * * *`) evaluating IST windows, inserting into `scheduled_reminders` with `UNIQUE(dedupe_key)`, dispatching in small batches (10–15/run), handling `404`/`410 Gone` pruning & quiet hours.
  - Add Admin notification announcement trigger (for `important_update` / `allotment_update`).
  - Build calm iOS Home Screen PWA install helper & denied-permission recovery UI.
- **Testing:** Double-cron dedupe test, expired endpoint pruning test, Android/Desktop live push verification, iOS standalone PWA verification, CPU time check under 10ms.
- **Git Checkpoint:** `feat(phase-11): implement Web Push, VAPID, and IST Cron reminders`

### Phase 12 — Listing Performance Tracker
- **Objective:** Track actual post-listing outcomes openly alongside frozen pre-listing research assessments.
- **Dependencies:** Phase 7.
- **Tasks:**
  - Freeze linked `research_report` snapshot (`is_frozen_at_listing = true`) when marking an IPO listed.
  - Admin editor for actual listing price, OHLC, 1W / 1M / 3M / 6M / 1Y snapshots, latest sourced price, and retrospective notes.
  - Build `/performance` page + Listing tab inside IPO Detail page with milestone return charts (clearly labeled *Actual Historical Data*).
  - Side-by-side "Pre-Listing Assessment vs Actual Outcome" table (never hides misses).
- **Testing:** Return % formula tests, separation check vs hypothetical calculator labels, mobile table usability.
- **Git Checkpoint:** `feat(phase-12): add listing performance tracker and research accountability view`

### Phase 13 — Testing, Security & Quality Assurance
- **Objective:** Harden the entire MVP into a verified release candidate.
- **Dependencies:** Phases 1–12.
- **Tasks:**
  - Full unit + API integration + end-to-end smoke checks (frontend, backend, DB RLS, auth, notifications, calculator, financial ratios, AI extraction sample).
  - Responsive audit (`360px`, `390px`, `768px`, `1024px`, `1280px`, `1440px`).
  - Accessibility audit (keyboard, ARIA, contrast in Dark & Light, reduced motion).
  - Security review (headers, CSP, CORS, secret scan, RBAC, XSS, rate limits).
  - Performance optimization (code splitting, bundle inspection, Lighthouse ≥ 90 target).
  - SEO metadata, Open Graph tags, `robots.txt`, dynamic/static sitemap.
  - Create manual DB JSON/SQL backup export script (`scripts/export-backup.*`).
- **Testing:** All automated suites green + manual checklist signed off in `PROGRESS_TRACKER.md`.
- **Git Checkpoint:** `chore(phase-13): complete QA, security audit, and release hardening`

### Phase 14 — Free Production Deployment
- **Objective:** Launch IPO Compass publicly on ₹0 infrastructure.
- **Dependencies:** Phase 13 approved.
- **Tasks:**
  - Provision Supabase production project (Mumbai `ap-south-1`), run migrations, seed `super_admin`.
  - Deploy `apps/api` Worker + secrets + Cron Trigger.
  - Deploy `apps/web` to Cloudflare Pages (`*.pages.dev`).
  - Verify CORS, HTTPS, SPA routing, security headers, Cron logs, live Web Push, real published IPO pages, and zero `SAMPLE` banners.
  - Update `DEPLOYMENT_GUIDE.md` & `README.md` with live URL (no secrets!).
- **Testing:** Full post-deploy smoke test checklist on desktop + Android + iOS PWA.
- **Git Checkpoint:** `chore(phase-14): deploy MVP to Cloudflare Pages, Workers, and Supabase`

### Phase 15 — Future Improvements (Post-MVP Backlog)
Strictly outside MVP scope until explicitly prioritized after Phase 14:
- Licensed real-time/EOD market-data API connectors.
- Side-by-side comparison of 2–3 IPOs.
- Optional tax/charges toggle inside P&L calculator.
- Additional notification channels (email, Telegram bot).
- Deeper AI benchmarking, multi-filing diffing, and annual-report tracking.
- Advanced historical analytics across sectors & research calibration metrics.
- Regional Indian languages (Hindi, Gujarati, etc.).
- Offline PWA reading & potential native mobile app (Expo/React Native).
