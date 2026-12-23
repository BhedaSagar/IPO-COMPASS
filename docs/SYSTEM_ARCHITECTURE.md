# IPO Compass — System Architecture

This document defines the end-to-end technical architecture for **IPO Compass**, engineered for **₹0 MVP operating cost**, strict decoupling from local AI compute, strong security boundaries, and long-term extensibility.

---

## 1. High-Level Architecture Overview

IPO Compass separates into **two independent planes**:

1. **Public Runtime Plane (Always-On, Cloud Free Tier):**
   Serves visitors 24/7 even when the founder's computer is completely turned off.
   - **Cloudflare Pages** (`*.pages.dev`) serves the static React/Vite SPA.
   - **Cloudflare Workers** running **Hono** serves the validated REST API and runs **Cron Triggers** for IST reminder scheduling.
   - **Supabase** provides PostgreSQL (with Row Level Security), Supabase Auth, and optional private file storage (small metadata/logos/docs references).
   - **Browser Push Services** (FCM / Mozilla Autopush / Apple Web Push) deliver Web Push notifications to users' Service Workers.

2. **Local Research Plane (On-Demand, Founder's PC):**
   Runs strictly locally when drafting or extracting research from official DRHP/RHP PDFs.
   - Python/Node document-processing scripts extract page-indexed text/tables from downloaded official PDFs.
   - **Ollama** (`localhost:11434`, never exposed publicly) runs an open-weight model (e.g., Qwen3 4B / 8B) to produce structured JSON research drafts.
   - **Deterministic TypeScript/Python scripts** compute all financial ratios, margins, and anomaly checks.
   - **Human Verification** happens via the protected Admin Dashboard before any draft transitions to `published`.

```mermaid
flowchart LR
    subgraph Local["Local Research Plane (On-Demand Only)"]
        PDF["Official DRHP / RHP PDFs"] --> EXT["PDF Extractor (page-indexed)"]
        EXT --> OLL["Local Ollama (localhost:11434)"]
        OLL --> VAL["Schema & Ratio Validator"]
        VAL --> DRAFT["Draft JSON / Admin Upload"]
    end

    subgraph Cloud["Public Runtime Plane (24/7 Free Tier)"]
        USER["Retail Investor Browser / PWA"] --> CF_PAGES["Cloudflare Pages (React + Vite SPA)"]
        USER --> SW["Service Worker (Web Push)"]
        CF_PAGES --> CF_API["Cloudflare Workers + Hono API"]
        ADMIN["Admin Browser (/admin)"] --> CF_API
        CF_API --> SUPA_DB["Supabase PostgreSQL + RLS"]
        CF_API --> SUPA_AUTH["Supabase Auth (JWT)"]
        USER --> SUPA_AUTH
        CRON["Cloudflare Cron Trigger (UTC -> IST)"] --> CF_API
        CF_API --> PUSH["Web Push Endpoints (FCM / APNs / Autopush)"]
        PUSH --> SW
    end

    DRAFT -->|"Admin reviews & imports"| ADMIN
```

---

## 2. Final Repository & Monorepo Structure

Using npm workspaces (simple, zero extra build-tool overhead, works smoothly on Windows + Cloudflare CI):

```text
IPO-COMPASS/
├── docs/                           # Complete Phase 0+ blueprint & live trackers
│   ├── PROJECT_OVERVIEW.md
│   ├── PRODUCT_REQUIREMENTS.md
│   ├── FEATURE_BREAKDOWN.md
│   ├── UI_UX_GUIDELINES.md
│   ├── SYSTEM_ARCHITECTURE.md
│   ├── DATABASE_DESIGN.md
│   ├── DATA_SOURCES_AND_COMPLIANCE.md
│   ├── AI_RESEARCH_ENGINE.md
│   ├── NOTIFICATION_ARCHITECTURE.md
│   ├── SECURITY_GUIDELINES.md
│   ├── DEPLOYMENT_GUIDE.md
│   ├── COST_AND_SERVICE_LIMITS.md
│   ├── DEVELOPMENT_PHASES.md
│   ├── PHASE_EXECUTION_GUIDE.md
│   ├── PROGRESS_TRACKER.md
│   └── DECISION_LOG.md
│
├── apps/
│   ├── web/                        # React 19/18 + Vite + TypeScript + Tailwind + Motion + Recharts
│   │   ├── public/                 # manifest.webmanifest, sw.js (Service Worker), icons
│   │   └── src/
│   │       ├── components/         # UI primitives, layout, charts, cards, badges
│   │       ├── features/           # Domain modules: ipos, research, calculator, watchlist, admin
│   │       ├── lib/                # API client, Supabase client, theme, push helpers
│   │       ├── pages/              # Route views
│   │       └── main.tsx
│   │
│   └── api/                        # Cloudflare Workers + Hono (TypeScript)
│       ├── src/
│       │   ├── routes/             # public, auth/user, watchlist, push, admin
│       │   ├── middleware/         # auth JWT verify, RBAC, CORS, rate-limit, Zod validate
│       │   ├── jobs/               # Cron reminder scheduler & batched push dispatcher
│       │   ├── services/           # DB queries, Web Crypto VAPID push sender
│       │   └── index.ts
│       └── wrangler.toml
│
├── packages/
│   └── shared/                     # Single source of truth for Web, API, and local scripts
│       └── src/
│           ├── config/brand.ts     # Configurable working name, legal copy, theme constants
│           ├── schemas/            # Zod schemas (IPO, Company, Financials, Research, Push)
│           ├── types/              # Shared TypeScript interfaces
│           ├── finance/            # Deterministic ratio engine & P&L calculator (pure functions + tests)
│           └── format/             # INR formatting, Indian numbering, DD MMM YYYY, IST helpers
│
├── services/
│   └── research-engine/            # Local-only Python pipeline (NOT deployed to Cloudflare)
│       ├── extract/                # Page-indexed PDF extraction
│       ├── prompts/                # Structured extraction & research prompts
│       ├── validators/             # Numeric & citation validation
│       └── runner.py               # Orchestrates local Ollama API calls
│
├── database/
│   ├── migrations/                 # Numbered PostgreSQL SQL migrations + RLS policies
│   └── seeds/                      # Clearly labeled SAMPLE seed data for local dev only
│
├── scripts/                        # Utility scripts (e.g., generate VAPID keys, DB export backup)
├── .env.example                    # Placeholder keys only (no real secrets)
├── .gitignore
└── README.md
```

---

## 3. Technology Stack Breakdown

| Layer | Choice | Why Selected |
| :--- | :--- | :--- |
| **Frontend Framework** | React + Vite + TypeScript | Fast builds, zero SSR server cost, ideal fit for Cloudflare Pages static hosting. |
| **Styling & UI** | Tailwind CSS + Radix UI / shadcn-style components | Accessible primitives, complete visual control (no generic look), tiny bundle. |
| **Motion & Icons** | Motion for React (`motion`) + Lucide Icons | Purposeful transitions with `prefers-reduced-motion` support. |
| **Charts** | Recharts | Composable React charts supporting `null` gaps, responsive containers, custom tooltips. |
| **Backend API** | Cloudflare Workers + Hono (TypeScript) | Lightweight, edge-fast, native Cron Triggers, shares Zod schemas & math directly with `apps/web`. |
| **Database & Auth** | Supabase PostgreSQL Free + Supabase Auth | Relational integrity, strong RLS, 50,000 MAU free Auth, easy SQL migrations. |
| **Web Push** | Native Web Push API + Service Worker + Web Crypto VAPID | Zero paid notification vendor; works on Chrome/Edge/Firefox/Android and iOS Home Screen PWAs. |
| **Local AI** | Ollama + Qwen3 4B / 8B (Apache 2.0) | ₹0 inference, full privacy on local documents, zero runtime dependency for visitors. |
| **PDF Processing** | Python (`pymupdf` / `pdfplumber`) locally | Superior table & page-number fidelity for dense Indian DRHP/RHP PDFs. |
| **Source Control** | GitHub Free | Hosting, PR workflow, issue tracking, optional CI checks. |

---

## 4. Request & Data Flows

### 4.1 Public Read Flow (Cached, Fast, Safe)
1. Visitor opens `https://<project>.pages.dev/ipos/example-ipo`.
2. Static SPA loads from Cloudflare's global edge CDN (unlimited free static bandwidth).
3. Frontend calls `GET /api/v1/ipos/:slug` on the Cloudflare Worker.
4. Worker validates params, queries Supabase using public/anon-scoped access (or edge-cached response headers `Cache-Control: public, s-maxage=60, stale-while-revalidate=300` for public published IPOs), and returns only `is_published = true` data.
5. Note: Cloudflare's Worker cache / HTTP cache headers keep Supabase egress and Worker invocations comfortably within free limits.

### 4.2 Admin Mutation & Verification Flow
1. Admin signs in via Supabase Auth (receiving a short-lived JWT).
2. Admin browser sends mutations to `/api/v1/admin/*` with `Authorization: Bearer <jwt>`.
3. Worker verifies the JWT with Supabase and checks `admin_roles` for required permission (`editor`, `reviewer`, `super_admin`).
4. Zod validates every field (rejecting malformed dates, negative lot sizes, invalid URLs).
5. Worker executes the write using the service-role client (kept strictly in Worker secrets) *inside a transaction or paired RPC* that simultaneously writes to `audit_logs`.
6. Frontend invalidates affected views.

### 4.3 Watchlist & Notification Flow
```mermaid
sequenceDiagram
    participant User as User Browser / PWA
    participant SW as Service Worker
    participant API as Workers Hono API
    participant DB as Supabase Postgres
    participant Cron as Cloudflare Cron
    participant Push as Browser Push Service

    User->>SW: Click "Enable Reminders" (user gesture)
    SW->>Push: pushManager.subscribe(VAPID_PUBLIC_KEY)
    Push-->>SW: endpoint + p256dh + auth keys
    SW->>API: POST /api/v1/push/subscribe (JWT)
    API->>DB: Upsert notification_subscriptions

    loop Scheduled Cron (UTC aligned to IST windows)
        Cron->>API: Trigger scheduled() handler
        API->>DB: Find due unsent reminders (small batch)
        API->>DB: Claim unique idempotency key (scheduled_reminders)
        API->>Push: Signed VAPID + AES-128-GCM payload (Web Crypto)
        Push-->>SW: Deliver notification
        SW->>User: Show visible notification
        API->>DB: Mark sent (or prune 410 Gone subscription)
    end
```

### 4.4 Local AI Research Workflow
```mermaid
flowchart LR
    A["Download Official RHP/DRHP PDF"] --> B["Run local Python extractor\n(preserves page numbers)"]
    B --> C["Chunk & call local Ollama\n(Qwen3 4B/8B, JSON mode)"]
    C --> D["Validate JSON schema &\ncompare numbers vs extracted tables"]
    D --> E["Compute ratios deterministically\n(packages/shared/finance logic)"]
    E --> F["Upload as ai_draft\n(hidden from public via RLS)"]
    F --> G["Human reviewer verifies\neach claim & source citation"]
    G -->|"Approve & Publish"| H["Published Report\n(visible to all visitors)"]
    G -->|"Reject / Edit"| F
```

---

## 5. Key Architectural Decisions & Constraints

1. **Why Hono on Cloudflare Workers instead of Express on a server?**
   Free Node servers sleep (cold starts) or require credit cards. Workers + Hono gives instant cold starts, built-in Cron Triggers, 100k free requests/day, and native TypeScript sharing with React. Express remains welcome for optional local utilities.
2. **Why Python only inside `services/research-engine/`?**
   Python's PDF/table extraction ecosystem (`pymupdf`, `pdfplumber`) handles multi-column Indian RHP financial tables far more reliably than pure Node libraries, while keeping the cloud runtime 100% TypeScript.
3. **Handling the 10ms CPU limit on Cloudflare Workers Free:**
   - Avoid heavy server-side HTML rendering (SPA serves static HTML).
   - Keep Zod validation lightweight and paginate list APIs.
   - Use native `crypto.subtle` (Web Crypto) for VAPID JWT + AES-128-GCM encryption and process reminders in small batches (see `NOTIFICATION_ARCHITECTURE.md`).
4. **Future Licensed Data Connector Interface:**
   Keep ingestion cleanly abstracted behind internal DTOs/services so that manual admin entry today can be supplemented by licensed NSE/BSE/vendor API adapters in Phase 15 without rewriting frontend views or schema.
5. **Timezone Discipline:**
   Every timestamp column in Postgres uses `timestamptz` stored in UTC. Business dates (`open_date`, `close_date`, `allotment_date`, `listing_date`) use `date` interpreted in Indian market calendar (`Asia/Kolkata`). Display helpers always format explicitly in `Asia/Kolkata`.
