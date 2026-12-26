# IPO Compass — Architectural Decision Log (ADR)

Records every significant architectural, product, compliance, and infrastructure decision—along with rationale and rejected alternatives—so future sessions never undo deliberate choices by accident.

---

## ADR-001 — Separate Public Runtime from Local Ollama AI
- **Date:** 24 Dec 2026 (Phase 0)
- **Status:** Accepted
- **Decision:** Run Ollama strictly locally on the founder's PC (`127.0.0.1:11434`) to extract and draft research JSON; store approved outputs in Supabase PostgreSQL. The public Cloudflare-hosted site never connects to Ollama.
- **Why:** Guarantees 24/7 availability even when the PC is off, zero security exposure of local ports, ₹0 inference cost, and mandatory human verification before publication.
- **Alternatives Considered:** Exposing Ollama via tunnel (unsafe, unreliable uptime); paid OpenAI/Gemini/Claude APIs (violates ₹0 MVP requirement).

## ADR-002 — Cloudflare Pages + Workers (Hono) + Supabase Free Stack
- **Date:** 24 Dec 2026 (Phase 0)
- **Status:** Accepted
- **Decision:** Host static React/Vite SPA on Cloudflare Pages (`*.pages.dev`), REST API + Cron Triggers on Cloudflare Workers using Hono (TypeScript), and relational DB + Auth on Supabase PostgreSQL Free (Mumbai `ap-south-1`).
- **Why:** ₹0 monthly cost without payment card, unlimited static bandwidth, native Cron Triggers, shared TypeScript/Zod code across `apps/web` and `apps/api`, and strong PostgreSQL RLS.
- **Alternatives Considered:** Express on free PaaS containers (sleep/cold-start issues or card requirements); Firebase (less suitable for normalized multi-year financial SQL queries & joins).

## ADR-003 — Python Exclusively for Local PDF Research Engine
- **Date:** 24 Dec 2026 (Phase 0)
- **Status:** Accepted
- **Decision:** Keep the cloud runtime 100% TypeScript, while placing `services/research-engine/` in Python (`pymupdf` / `pdfplumber`) strictly on the local machine.
- **Why:** Indian DRHP/RHP PDFs contain dense, multi-column restated financial tables where Python PDF extraction outperforms typical Node libraries. Keeping Python out of deployment keeps cloud ops ultra-simple.
- **Alternatives Considered:** Pure Node PDF parsing (weaker table layout fidelity on scanned/complex RHPs).

## ADR-004 — Web Crypto API VAPID + Batched Cron Dispatch
- **Date:** 24 Dec 2026 (Phase 0)
- **Status:** Accepted
- **Decision:** Implement Web Push encryption (RFC 8291/8292) using native `crypto.subtle` Web Crypto API (never Node `web-push`) and send reminders in small batches (10–15 per Cron run) with a single `0,30 * * * *` UTC cron trigger mapped to `Asia/Kolkata`.
- **Why:** Node `web-push` fails on Cloudflare Workers, and Free Workers enforce a strict **10ms CPU limit per invocation** and 50 subrequests. Single 30-min cron also consumes only 1 of 5 free cron slots and prevents Supabase Free's 7-day inactivity pause.
- **Alternatives Considered:** Paid push SaaS (violates ₹0 rule); sending all morning pushes in one loop (risks CPU timeout).

## ADR-005 — Normalized 20-Table Schema with Immutable Research Snapshots
- **Date:** 24 Dec 2026 (Phase 0)
- **Status:** Accepted
- **Decision:** Separate `companies`, `ipos`, `financial_years`, `ipo_financials`, `source_references`, `research_reports` (versioned + `is_frozen_at_listing`), and `listing_performance`, supporting both `mainboard` and `sme` segments plus interim/stub periods (`FY`, `HY`, `9M`, `Q`, `STUB`).
- **Why:** Eliminates duplicated company metadata, prevents corrupting historical assessments after listing, avoids comparing stub periods to full FYs, and avoids schema rewrites when SME depth expands.
- **Alternatives Considered:** Flat single `ipos` table with JSON blobs (hard to query, validate, audit, or index cleanly).

## ADR-006 — Deterministic Math & Zero Fake/GMP/Advice Content
- **Date:** 24 Dec 2026 (Phase 0)
- **Status:** Accepted
- **Decision:** All financial ratios, growth percentages, valuation multiples, and P&L calculations live in pure tested TypeScript functions (`packages/shared/src/finance/`). Exclude GMP tracking, Apply/Avoid verdicts, and personalized investment advice from MVP.
- **Why:** LLMs hallucinate arithmetic; GMP is unregulated noise; explicit Apply/Avoid advice triggers Indian securities-law (SEBI RA/IA) obligations requiring formal legal review first.
- **Alternatives Considered:** AI-generated numerical scores (unexplainable and untrustworthy).

## ADR-007 — Manual Verified Entry Instead of Exchange Scraping
- **Date:** 24 Dec 2026 (Phase 0)
- **Status:** Accepted
- **Decision:** Do not scrape NSE, BSE, SEBI, or third-party financial portals without permission/licenses. Launch MVP using manual admin entry cross-referenced against official filings, behind connector-friendly DTOs.
- **Why:** Respects terms of service, avoids bypassing access controls, avoids legal redistribution risks, and guarantees higher accuracy during MVP validation.
- **Alternatives Considered:** Automated scrapers against NSE/BSE/secondary sites (prohibited and legally/operationally fragile).

## ADR-008 — Store Official PDF URLs, Not Bulk PDFs in Supabase Storage
- **Date:** 24 Dec 2026 (Phase 0)
- **Status:** Accepted
- **Decision:** Store URLs + metadata + SHA-256 hashes of DRHP/RHP PDFs in `ipo_documents`; keep local PDF copies strictly on the founder's PC for Ollama processing.
- **Why:** A single RHP can be 20–50 MB; Supabase Free Storage is capped at 1 GB total (50 MB max/file). Linking official SEBI/exchange URLs saves 100% of storage quota and ensures users see official documents.
- **Alternatives Considered:** Uploading every PDF to Supabase Storage (would hit 1 GB limit after ~25–40 IPOs).

## ADR-009 — npm Workspaces Monorepo
- **Date:** 24 Dec 2026 (Phase 0)
- **Status:** Accepted
- **Decision:** Use standard `npm workspaces` (`apps/web`, `apps/api`, `packages/shared`) instead of heavy monorepo orchestrators initially.
- **Why:** Zero extra tooling overhead on Windows, native Cloudflare Pages/Wrangler support, and clean shared Zod/TypeScript imports.
- **Alternatives Considered:** Turborepo / Nx (unnecessary complexity at MVP scale; can be added later only if build times warrant it).

## ADR-010 — Repository Root Location Clarification
- **Date:** 24 Dec 2026 (Phase 0)
- **Status:** Accepted
- **Decision:** Place all project files directly inside the cloned GitHub repository at `E:\IPO-Compass\IPO-COMPASS` rather than creating a new nested folder or initializing Git in `E:\IPO-Compass`.
- **Why:** Workspace inspection showed `E:\IPO-Compass` is a non-Git parent directory containing the cloned empty Git repo `E:\IPO-Compass\IPO-COMPASS` (`origin: https://github.com/BhedaSagar/IPO-COMPASS.git`, branch `main`).

## ADR-011 — Phase 1 Toolchain Pinning (TS 5.9, Vite 7, Tailwind v4, Pure Workers Runtime)
- **Date:** 24 Dec 2026 (Phase 1)
- **Status:** Accepted
- **Decision:**
  - Pin **TypeScript `^5.9.3`** (rather than `7.x`) for full compatibility with `typescript-eslint` (`<6.1.0`), Vite, Wrangler, and Zod.
  - Use **React 19.2 + Vite 7 + Tailwind CSS v4 (`@tailwindcss/vite`) + Recharts 3 + Motion 12 + Zod 4 + Hono 4.11+ + Wrangler 4**.
  - Upgrade **Vitest to `^5.1.2`** to eliminate transitive moderate/critical advisories present in Vitest `<=4.1.10`.
  - Keep `apps/api/wrangler.toml` **without `nodejs_compat`** so accidental Node-only imports (such as Node `web-push`) fail immediately at build time and CPU footprint stays minimal.
  - Keep `docs/` and `README.md` in `.prettierignore` to preserve clean Git diffs on documentation tables.
- **Why:** Avoids bleeding-edge peer-dependency incompatibilities while maintaining `0` npm audit vulnerabilities and strict Web Standards compatibility on Cloudflare Workers.

