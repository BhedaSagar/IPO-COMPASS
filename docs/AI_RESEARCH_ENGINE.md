# IPO Compass — AI Research Engine (Local Ollama)

This document specifies how **IPO Compass** uses **local, zero-cost, open-weight AI via Ollama** to accelerate reading 350–600 page Indian DRHP/RHP filings *without* sacrificing accuracy, spending money on paid AI APIs, or exposing the public site to a home computer.

---

## 1. Core Architectural Rule

> **The public website NEVER talks to Ollama.**

- Ollama runs strictly on `http://127.0.0.1:11434` (loopback only, never port-forwarded or tunneled to the internet).
- The public site remains 100% available from Cloudflare + Supabase even when the founder's PC is powered off.
- AI is used as a **structured research assistant & extractor**, *never* as the source of financial truth.
- **Deterministic code** handles every financial calculation (growth %, margins, ROE, ROCE, D/E, P/E, P/B, Market Cap, P&L).
- **Human verification** gates every draft before publication (`ai_draft` → `needs_review` → `approved` → `published`).

---

## 2. Pipeline Architecture

```text
[Local Folder: inputs/{ipo-slug}/rhp.pdf]
        │
        ▼
1. PDF Ingestion & Hashing (Python: pymupdf + pdfplumber)
   - Computes SHA-256 hash (tracks exact filing version)
   - Extracts text + tables page-by-page -> pages.jsonl
   - Detects units ("₹ in millions", "₹ in lakhs", "₹ in crores")
   - Indexes Table of Contents (Risk Factors, Business, Financials, Objects of Issue, Promoters)
        │
        ▼
2. Targeted Section Chunking
   - Splits ONLY relevant RHP chapters (never dumps 500 pages into a small context window!)
   - Attaches [SOURCE_PAGE: N] tags to every chunk
        │
        ▼
3. Local Ollama Inference (Qwen3 4B / 8B — structured JSON output)
   - Task A: Company & Business Model Summary
   - Task B: Financial Line-Item Extraction (table verification pass)
   - Task C: Objects of the Issue (Fresh vs OFS breakdown)
   - Task D: Risk Factor Extraction & Categorization (with exact page numbers)
   - Task E: Promoters, Governance & Material Litigation Summary
   - Task F: Balanced Positives / Negatives / Unanswered Questions Draft
   - Task G: Cross-Section Inconsistency Check
        │
        ▼
4. Automated Validation Layer (Deterministic Python + Shared Zod Rules)
   - JSON schema validation (strict types, enums, nulls for missing values)
   - Unit normalization check (convert ₹ Millions / ₹ Lakhs -> ₹ Crores explicitly)
   - Arithmetic checks (Fresh + OFS ≈ Total; Assets ≈ Liabilities + Net Worth)
   - Page-citation check (every risk & major claim MUST carry a valid page number)
   - Number grounding check (verify quoted numbers exist in the cited source page text!)
        │
        ▼
5. Deterministic Financial Ratio Engine (packages/shared)
   - Computes YoY growth, EBITDA %, PAT %, ROE, ROCE, D/E, OCF/PAT ratio, valuation multiples
   - Flags anomalies (e.g., PAT > 0 & OCF < 0; Debt jump > 50%; Customer > 30% revenue)
        │
        ▼
6. Draft Output Bundle (outputs/{ipo-slug}/{timestamp}.json)
   - Contains ai_model_name, ai_model_version, prompt_version, pdf_sha256, warnings
   - Imported into Supabase via Admin Dashboard as status = 'ai_draft'
        │
        ▼
7. Human Verification & Publish (Admin Dashboard)
   - Reviewer compares flagged values side-by-side against original PDF pages
   - Edits wording for clarity & tone (removes hype or speculation)
   - Marks verified -> published -> creates audit_logs entry
```

---

## 3. Model Selection & Licensing

| Model Candidate | Typical Quant Size (Q4_K_M) | Memory Needed (CPU / GPU) | License | Best Fit |
| :--- | :--- | :--- | :--- | :--- |
| **`qwen3:4b`** | ~2.5 GB | **8 GB RAM** (CPU) or **6–8 GB VRAM** (GPU) | **Apache 2.0** (commercial-friendly) | Laptops with 8–16 GB RAM; fast section summarization, risk tagging, drafting. |
| **`qwen3:8b`** | ~5.0–6.0 GB | **16 GB RAM** (CPU) or **8–12 GB VRAM** (GPU) | **Apache 2.0** (commercial-friendly) | Better accuracy on complex JSON extraction, Indian accounting tables, nuanced pros/cons. |
| **Future Tested Alternatives** | Varies | Evaluated in Phase 8 | Must verify before commercial use | e.g., newer open-weight Apache 2.0 / MIT models benchmarked on sample RHPs. |

### Phase 8 Selection Process
1. Inspect the founder's actual hardware (RAM, CPU cores, GPU VRAM, disk space) at the start of Phase 8.
2. Benchmark candidate models against **2–3 real public Indian RHP excerpts** (covering a profitable business, a high-debt/weak-cash-flow business, and a restated financials table).
3. Score on: (a) numeric accuracy, (b) JSON compliance, (c) hallucination resistance when data is missing, (d) citation fidelity, and (e) runtime per filing.
4. Re-verify the exact license of the selected model tag before commercial use.

*Context Window Note:* Keep `num_ctx` practical (e.g., `8192`–`16384`) when running on consumer RAM/VRAM, because larger KV caches increase memory sharply. Section-targeted chunking beats stuffing an entire PDF into context.

---

## 4. Prompting & Anti-Hallucination Design

Every Ollama task prompt must enforce these rules:

1. **Strict Evidence Only:** *"Answer solely from the provided excerpt. If a fact or number is not explicitly present, return `null`. Never estimate or infer missing financial figures."*
2. **Preserve Units Verbatim:** Output both `raw_value` + `raw_unit` (e.g., `"4,250.32"`, `"INR Millions"`) alongside normalized value so validators can audit conversions.
3. **Mandatory Citations:** Every finding returns `source_pages: number[]` and a brief verbatim anchor phrase (`<= 20 words`) checked programmatically against the PDF text.
4. **Balanced Tone Enforcement:** System instructions explicitly forbid words like *"guaranteed"*, *"multibagger"*, *"must buy"*, *"definitely apply"*, or *"sure listing gain"*.
5. **Structured JSON Output:** Use Ollama's `format` JSON schema constraint plus deterministic retry (max 2 retries with validation error feedback) before marking a chunk `failed_needs_manual`.

---

## 5. Run Metadata, Retries & Idempotency

Each local job writes a structured run log (`services/research-engine/logs/`):
- `run_id`, `ipo_slug`, `pdf_sha256`
- `model_name`, `model_digest` / version, `prompt_template_version`
- `chunk_id`, `status` (`pending` | `succeeded` | `failed_validation` | `failed_runtime`)
- `started_at`, `completed_at`, `duration_ms`
- `validation_warnings[]`

Resuming/retrying a failed job skips already-succeeded chunks for the same `(pdf_sha256, model_name, prompt_version)` so long CPU runs never waste progress.

---

## 6. Separation of Draft vs Published Data

- Every AI-imported report carries `status = 'ai_draft'` and `ai_generated = true`.
- Database RLS guarantees `ai_draft`, `needs_review`, and `rejected` reports can **never** leak to public API endpoints.
- Reviewers see an explicit badge in `/admin`: *"AI-Drafted (model: `qwen3:8b`, generated `DD MMM YYYY`) — verify every highlighted number against linked RHP pages before publishing."*
- No published page ever claims AI alone guarantees accuracy; transparency note credits human verification alongside the research date and confidence level.
