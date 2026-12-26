# IPO Compass

**An India-focused IPO research, financial intelligence, and reminder platform** built to help everyday investors understand an IPO clearly before deciding—without hype, GMP noise, or black-box scores.

> **Current Status:** `Phase 1 Complete — Project Foundation Ready`  
> Monorepo scaffolding, frontend/backend foundations, shared utilities, linting, formatting, tests, and health-check connectivity are verified. Product pages and database integration have **not** started yet. Development proceeds strictly phase by phase with explicit approval between phases.

> **Educational Disclaimer:** *IPO Compass is designed strictly as an educational, factual, and research-organization platform. It does not provide SEBI-registered investment advice, Apply/Avoid recommendations, guaranteed returns, or Grey Market Premium (GMP) tracking. Always read the official RHP and consult a SEBI-registered adviser before investing.*

---

## What IPO Compass Brings Together

- **Unified IPO Dashboard:** Upcoming, Open, Closing Soon, Closed, Allotment Pending, Listed, and Historical IPOs (Mainboard priority, SME-ready schema).
- **Complete IPO Detail Pages:** Dates, price band, lot size, minimum investment, Fresh vs OFS split, share reservations, verified subscription data, allotment/registrar links, and official DRHP/RHP links.
- **Honest Company Research:** Plain-language business model, promoters/governance, multi-year financial statements & ratios, valuation context vs relevant peers, IPO objectives, and source-cited risk analysis.
- **Transparent Assessment Framework:** Explainable evaluation across 11 dimensions with positives, negatives, risks, unanswered questions, confidence level, and linked evidence.
- **Hypothetical P&L Scenario Calculator:** Interactive lot/allotment & Bear/Base/Bull calculator with explicit hypothetical and tax/charges notices.
- **Smart Web Push Reminders:** Native Web Push + Service Worker + VAPID + Cloudflare Cron Triggers tuned to `Asia/Kolkata` (IST), with duplicate prevention and iOS Home Screen PWA guidance.
- **Post-Listing Outcome Tracker:** Actual listing & milestone performance recorded openly beside frozen pre-listing research assessments.
- **Secure Admin Dashboard:** Role-based entry, verification, AI draft review gate, and append-only audit logs.

---

## Zero-Rupee (₹0) Architecture Snapshot

- **Frontend:** React + Vite + TypeScript + Tailwind CSS + Motion + Recharts → **Cloudflare Pages** (`*.pages.dev`)
- **Backend API & Cron:** Cloudflare Workers + **Hono** (TypeScript)
- **Database & Auth:** **Supabase PostgreSQL Free** (Mumbai `ap-south-1`, Row Level Security on all tables)
- **Local AI Research:** **Ollama** (e.g., Qwen3 4B / 8B, Apache 2.0) running strictly on-demand locally → Human verification → Supabase (public site never depends on your PC)
- **Notifications:** Native Web Push API + Service Worker + Web Crypto VAPID
- **Version Control:** GitHub Free

---

## Documentation Navigation

Start with [`docs/PROGRESS_TRACKER.md`](docs/PROGRESS_TRACKER.md) to check the current phase, then explore the blueprint:

| Document | Purpose |
| :--- | :--- |
| [PROJECT_OVERVIEW.md](docs/PROJECT_OVERVIEW.md) | Vision, problem statement, goals, target audience, differentiators |
| [PRODUCT_REQUIREMENTS.md](docs/PRODUCT_REQUIREMENTS.md) | Complete FR/NFR specs, user stories, acceptance criteria, resolved gaps |
| [FEATURE_BREAKDOWN.md](docs/FEATURE_BREAKDOWN.md) | Prioritized feature matrix (`P0` / `P1` / `P2`), MVP vs future scope |
| [UI_UX_GUIDELINES.md](docs/UI_UX_GUIDELINES.md) | Dark-first + Light palette, typography, layouts, motion, charts, accessibility |
| [SYSTEM_ARCHITECTURE.md](docs/SYSTEM_ARCHITECTURE.md) | Two-plane architecture, monorepo layout, stack, request & data flow diagrams |
| [DATABASE_DESIGN.md](docs/DATABASE_DESIGN.md) | 20-table normalized PostgreSQL schema, ER diagram, indexes, RLS rules |
| [DATA_SOURCES_AND_COMPLIANCE.md](docs/DATA_SOURCES_AND_COMPLIANCE.md) | Official source hierarchy, anti-scraping rules, verification, SEBI/DPDP notes |
| [AI_RESEARCH_ENGINE.md](docs/AI_RESEARCH_ENGINE.md) | Local Ollama pipeline, Qwen3 model selection, validation, human review gate |
| [NOTIFICATION_ARCHITECTURE.md](docs/NOTIFICATION_ARCHITECTURE.md) | Web Push, Web Crypto VAPID, IST Cron scheduling, dedupe, iOS PWA limits |
| [SECURITY_GUIDELINES.md](docs/SECURITY_GUIDELINES.md) | Threat model, RBAC, RLS, validation, CORS, secrets, backup strategy |
| [DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md) | Step-by-step free deployment to GitHub, Supabase, Workers & Pages |
| [COST_AND_SERVICE_LIMITS.md](docs/COST_AND_SERVICE_LIMITS.md) | Free-tier caps, usage estimates, future cost triggers, approval policy |
| [DEVELOPMENT_PHASES.md](docs/DEVELOPMENT_PHASES.md) | Detailed Phase 0–15 roadmap, deliverables, testing, checkpoints |
| [PHASE_EXECUTION_GUIDE.md](docs/PHASE_EXECUTION_GUIDE.md) | Phase-by-phase workflow and approval rules |
| [PROGRESS_TRACKER.md](docs/PROGRESS_TRACKER.md) | Live phase status, checklists, open items, test log |
| [DECISION_LOG.md](docs/DECISION_LOG.md) | Architectural Decision Records (ADRs) |

---

## Indian Conventions Used Throughout

- **Currency:** INR (`₹`) with Indian numbering system (`₹1,25,000`, `₹420.50 Cr`)
- **Timezone:** `Asia/Kolkata` (IST, UTC+05:30)
- **Date Format:** `DD MMM YYYY`
- **Fiscal Year:** Indian Fiscal Year (`FY25` = `01 Apr 2024 – 31 Mar 2025`)

---

## Planned Repository Structure (Scaffolded in Phase 1+)

```text
IPO-COMPASS/
├── docs/                  # Complete project documentation (Phase 0)
├── apps/
│   ├── web/               # React + Vite SPA (Phase 1+)
│   └── api/               # Cloudflare Workers + Hono API (Phase 1+)
├── packages/
│   └── shared/            # Brand config, schemas, ratios, calculators, formatters (Phase 1+)
├── services/
│   └── research-engine/   # Local Python + Ollama RHP pipeline (Phase 8)
├── database/
│   ├── migrations/        # SQL schema + RLS migrations (Phase 4)
│   └── seeds/             # Sample dev-only seeds (Phase 4)
├── scripts/               # VAPID keygen & manual backup scripts (Phase 11 / 13)
├── .env.example
├── .gitignore
└── README.md
```

---

## Local Development Commands (Phase 1 Foundation)

```powershell
# Install workspace dependencies (already installed once)
npm install

# Run frontend dev server (http://localhost:5173) — proxies /api/* to Worker
npm run dev:web

# Run Cloudflare Workers Hono API locally (http://127.0.0.1:8787)
npm run dev:api

# Run verification checks
npm run typecheck
npm run test
npm run lint
npm run format:check
npm run build
```

---

## Environment Setup

Copy `.env.example` when starting Phase 4+. **Never commit real keys or `.env` files to Git.**
