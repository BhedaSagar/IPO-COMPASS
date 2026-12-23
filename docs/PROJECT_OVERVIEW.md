# IPO Compass — Project Overview

> **Working Brand Name:** `IPO Compass` (all brand names, logos, taglines, domain references, and legal footer text must be stored in centralized configuration so the brand can be renamed cleanly without touching business logic.)

---

## 1. Product Vision

**IPO Compass** is an India-focused IPO research, financial intelligence, and reminder platform built to help ordinary Indian investors understand a company *before* deciding whether to apply for its Initial Public Offering.

Instead of forcing investors to bounce across five or more fragmented websites—one for dates, another for DRHP/RHP PDFs, another for financial tables, another for subscription figures, and another for opinions—IPO Compass brings verified facts, plain-language company analysis, structured risk assessments, transparent valuation context, scenario calculators, and closing-date reminders into a single calm, trustworthy workspace.

Our guiding promise is **clarity without hype**:

- Explain what the company actually does and how it makes money.
- Present audited/disclosed financials accurately using Indian conventions.
- Surface *both* strengths and weaknesses with traceable evidence.
- Highlight material risks prominently instead of burying them in fine print.
- Remind users before important IPO deadlines so they stop missing closing windows.
- Track real post-listing outcomes honestly—including where our earlier research missed something.

---

## 2. Problem Statement

Retail and first-time investors in India face four recurring problems during an IPO wave:

1. **Fragmented information:** Opening/closing dates, price bands, lot sizes, company business models, DRHP/RHP financials, peer valuations, registrar links, allotment status, and listing performance live on different sites with inconsistent formatting.
2. **Promotional bias and noise:** Many popular IPO sites emphasize hype, speculative Grey Market Premium (GMP) chatter, or simplified one-word "Subscribe / Avoid" labels without transparently explaining valuation, cash flow, debt, or Offer-for-Sale (OFS) trade-offs.
3. **Opaque financial language:** Official Red Herring Prospectuses (RHPs) routinely span 350–600+ pages of legal and accounting terminology that beginners struggle to navigate—even when deciding whether revenue growth is translating into cash flow or profits.
4. **Missed deadlines:** IPO application windows are typically only 3 trading days. Busy investors routinely forget closing days, allotment windows, or listing dates.

---

## 3. Product Goals

| Goal ID | Goal | Measurable Outcome (MVP) |
| :--- | :--- | :--- |
| **G1** | **Unify verified IPO information** | Every published Mainboard IPO includes core dates, price band, lot size, issue split (Fresh vs OFS), registrar, exchanges, official document links, and `last_updated_at` timestamp. |
| **G2** | **Deliver honest, evidence-based research** | Every published research report separates positive factors, negative factors, risks, unanswered questions, and source references—with zero fake scores or fabricated data. |
| **G3** | **Make financials understandable** | Historical FY metrics (Revenue, EBITDA, PAT, EPS, Debt, Net Worth, Cash Flows, ROE, ROCE, D/E) are paired with plain-language definitions and clear visual charts. |
| **G4** | **Prevent missed IPO deadlines** | Users can follow IPOs and receive duplicate-free Web Push reminders in `Asia/Kolkata` timezone before opening, closing, allotment, and listing. |
| **G5** | **Stay educational & compliant** | Zero personalized financial advice, zero guaranteed-return claims, zero GMP tracking, and zero unrestricted "Apply / Avoid" recommendations prior to formal legal/regulatory review. |
| **G6** | **Maintain ₹0 MVP infrastructure cost** | Public website, API, database, cron reminders, and local AI research pipeline operate strictly within free tiers and open-weight local models. |
| **G7** | **Build feedback loops through outcome tracking** | Post-listing performance (listing price, 1W, 1M, 3M, etc.) is recorded alongside historical research assessments without hiding misses. |

---

## 4. Non-Goals (Explicitly Out of Scope for MVP)

To protect focus, trust, compliance, and ₹0 cost constraints:

- **No GMP (Grey Market Premium) tracking or prediction:** Unregulated, unverifiable, and encourages speculative decision-making.
- **No personalized financial advice or "Apply / Avoid" calls:** Requires careful Indian securities-law (SEBI Research Analyst / Investment Adviser) evaluation first.
- **No live stock ticker scraping or unauthorized exchange scraping:** No bypassing NSE/BSE protections or redistributing unlicensed market feeds.
- **No PAN, UPI PIN, demat credential, or broker login collection:** IPO Compass never handles investor credentials or submits IPO applications.
- **No public-facing live LLM chat:** The public site never depends on the founder's home computer or `localhost:11434`.
- **No paid cloud hosting, paid domain, or paid AI APIs in MVP.**

---

## 5. Target Audience

### Primary Audience (India)

| Persona | Profile | Primary Need |
| :--- | :--- | :--- |
| **First-Time / Beginner Investor** | Learning how IPOs, lot sizes, fresh issues vs OFS, and valuation ratios work. | Plain-language explanations, visual financial breakdowns, risk clarity, hypothetical P&L calculator. |
| **Retail Applicant** | Applies regularly to Mainboard (and occasionally SME) IPOs alongside a full-time job. | Consolidated IPO calendar, accurate dates/lot sizes, closing-day push reminders, allotment/listing tracking. |
| **Research-Minded Investor** | Reads RHP summaries, compares peers, checks cash flow vs accounting profit and debt trends. | Multi-year financial tables, peer comparison, promoter/governance disclosures, page-cited risks, transparent methodology. |

### Market Scope & Conventions

- **Geography:** India (initial release).
- **IPO Segments:** Architecture supports both **Mainboard** and **SME** IPOs from day one. **Mainboard IPOs** are prioritized for MVP data entry and research depth; SME IPOs share the same schema and filters so they can expand cleanly without restructuring.
- **Currency:** Indian Rupee — INR (`₹`).
- **Timezone:** `Asia/Kolkata` (IST, UTC+05:30).
- **Date Format:** `DD MMM YYYY` (e.g., `24 Dec 2026`).
- **Financial Year Convention:** Indian Fiscal Year (`FY24` = `01 Apr 2023 – 31 Mar 2024`, `FY25`, etc.), with support for stub/interim periods (e.g., `9M FY25`, `H1 FY26`) clearly labeled.
- **Number Formatting:** Indian numbering system (`₹1,25,000`, `₹420.50 Cr`, `Lakhs` / `Crores`) with tabular numerals everywhere.

---

## 6. Key Product Differentiators

1. **Balanced, Non-Promotional Research:** Good financials + expensive valuation? Explain both. Fast revenue + weak operating cash flow? Explain both. Material customer concentration or promoter litigation? Put it in plain sight.
2. **Evidence & Source Traceability:** Every major claim and financial figure links back to a source record (document name, publication date, URL, page number, extraction date, verification status).
3. **Explainable Assessment Framework:** Instead of black-box AI scores, assessments break down into *Business Quality*, *Financial Health*, *Valuation Attractiveness*, *Risk Level*, and *Overall Research Assessment*—each backed by documented methodology, confidence level, and unanswered questions.
4. **Honest Missing-Data Handling:** Unavailable fields display explicitly as `Unavailable` / `Not Disclosed` / `Pending Official Update` rather than `0` or invented placeholders.
5. **Local-First Human-Verified AI Pipeline:** Open-weight Ollama models assist with heavy RHP reading and drafting locally, deterministic code computes every ratio, and human verification gates publication to Supabase.
6. **Built-In Accountability:** Post-listing outcomes are tracked openly beside the original pre-listing assessment so readers—and our team—can evaluate how well the research framework actually works.

---

## 7. High-Level Product Modules

| Code | Module | Role in Platform |
| :--- | :--- | :--- |
| **A** | IPO Dashboard | Central discovery hub: statuses, search, filters, sorting, countdowns, watchlist toggles. |
| **B** | Complete IPO Detail Page | Structured issue facts, timeline, Fresh vs OFS split, allocations, subscription, allotment, listing data, official docs. |
| **C** | Company Research | Plain-language business model, segments, management/promoters, multi-year financials, valuation, objectives, risk analysis. |
| **D** | Honest Assessment Engine | Transparent evaluation across 11 dimensions with positive/negative factors, risks, unanswered questions, confidence level. |
| **E** | P&L Scenario Calculator | Interactive hypothetical calculator (Bear / Base / Bull) with charts and explicit disclaimer labeling. |
| **F** | Smart Notification System | Authenticated watchlist, reminder preferences, Web Push + Service Worker + VAPID + Cloudflare Cron (IST). |
| **G** | Listing Performance Tracker | Issue vs actual listing price, 1D/1W/1M/3M+ returns, historical research vs outcome tracking. |
| **H** | Admin Dashboard | Role-based internal workspace for IPO entry, verification, document links, AI draft approval, audit logs, announcements. |

---

## 8. Working Principles

- **Zero fake data:** Sample/demo records used during early UI development must carry a visible `SAMPLE` / `MOCK` badge and never masquerade as live financial facts.
- **Deterministic math:** Ratios, percentages, CAGR, margins, and P&L scenarios are always computed by tested code—never trusted to an LLM.
- **Config-driven branding:** Name, logo, colors, contact email, social links, and disclaimer copy live in a single shared brand configuration module.
- **Progressive execution:** Development proceeds strictly phase by phase with explicit user approval between phases.
