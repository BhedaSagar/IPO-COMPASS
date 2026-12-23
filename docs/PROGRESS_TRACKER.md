# IPO Compass — Progress Tracker

> **Current Status:** Phase 0 Completed — Awaiting user approval to begin **Phase 1 (Project Foundation)**.  
> **Project Root (Cloned Git Repo):** `E:\IPO-Compass\IPO-COMPASS` (`origin`: `https://github.com/BhedaSagar/IPO-COMPASS.git`, branch: `main`).

---

## 1. Phase Status Board

| Phase | Name | Status | Started | Completed | Tests Verified | Notes |
| :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| **0** | Discovery & Project Planning | **Completed** | 24 Dec 2026 | 24 Dec 2026 | Doc consistency check | All 16 docs, `README.md`, `.env.example`, `.gitignore` created. Zero app code. |
| **1** | Project Foundation | Pending | — | — | — | Next approved phase candidate |
| **2** | Design System & UI Foundation | Pending | — | — | — | — |
| **3** | Public IPO Dashboard (Sample Data) | Pending | — | — | — | — |
| **4** | Database & Backend API | Pending | — | — | — | Requires Supabase Free project |
| **5** | IPO Data Management (Admin) | Pending | — | — | — | — |
| **6** | Company & IPO Detail Pages | Pending | — | — | — | — |
| **7** | Financial Analysis & Research Framework | Pending | — | — | — | — |
| **8** | Local AI Research Engine (Ollama) | Pending | — | — | — | Hardware benchmark at start |
| **9** | Profit & Loss Scenario Calculator | Pending | — | — | — | — |
| **10** | Authentication & Watchlist | Pending | — | — | — | — |
| **11** | Smart Push Notifications | Pending | — | — | — | VAPID + Cron + iOS PWA guide |
| **12** | Listing Performance Tracker | Pending | — | — | — | — |
| **13** | Testing, Security & QA | Pending | — | — | — | — |
| **14** | Free Production Deployment | Pending | — | — | — | Cloudflare Pages + Workers + Supabase |
| **15** | Future Improvements (Post-MVP) | Deferred | — | — | — | Outside initial MVP |

---

## 2. Phase 0 Checklist

- [x] Read and analyze full project vision, 8 modules, compliance, AI, notification, and ₹0 constraints
- [x] Inspect workspace and Git repository status (did NOT re-init Git or modify remotes)
- [x] Verify current free-tier limits (Cloudflare Workers/Pages, Supabase, Qwen3 Apache 2.0, iOS Web Push)
- [x] Create `docs/` with all 16 required documentation files filled with project-specific specs
- [x] Design normalized 20-table PostgreSQL schema with ER diagram and RLS approach
- [x] Design decoupled Local Ollama → Human Verification → Supabase → Public Web pipeline
- [x] Design Web Push + Web Crypto VAPID + Cloudflare Cron (10ms CPU-safe) reminder system
- [x] Create `README.md`, `.env.example`, and `.gitignore`
- [x] Review all documentation for contradictions, gaps, and consistency
- [x] Confirm zero frontend/backend code written and zero dependencies installed

---

## 3. Known Items / Open Decisions Before Later Phases

| Item | Target Phase | Action Required |
| :--- | :---: | :--- |
| **Workspace Folder Opening** | Before Phase 1 | Active VS Code folder is `E:\IPO-Compass`, while the cloned Git repo sits at `E:\IPO-Compass\IPO-COMPASS`. Recommend opening `E:\IPO-Compass\IPO-COMPASS` directly in VS Code so Git integration works natively. |
| **Working Brand Finalization** | Phase 1 / Phase 14 | `IPO Compass` is stored in configurable `brand.ts`; final public name & tagline can change anytime. |
| **Supabase Free Project Setup** | Phase 4 | Create dev project in **Mumbai (`ap-south-1`)** when Phase 4 begins. |
| **PC Hardware Specs Check** | Phase 8 | Check RAM / GPU VRAM to select between `qwen3:4b` and `qwen3:8b`. |
| **Legal Review Before Recommendations** | Post-MVP / Pre-Monetization | Consult Indian securities counsel before ever adding explicit Apply/Avoid labels or paid advice. |
| **Initial Real Mainboard IPOs** | Phase 5 | Curate 2–3 real, officially cited Mainboard IPOs (from SEBI/NSE/BSE/RHP) for manual entry validation. |

---

## 4. Test Results Log

| Date | Phase | Verification Run | Result | Notes |
| :---: | :---: | :--- | :---: | :--- |
| 24 Dec 2026 | 0 | Manual cross-document consistency & completeness audit (all 16 docs + root files) | Pass | All modules, 20 DB tables, ₹0 constraints, and regulatory guardrails align. |

---

## 5. Next Approved Phase

**Pending user approval:** `"Start Phase 1"`
