# IPO Compass — Data Sources, Verification & Regulatory Compliance

Trust is the core asset of **IPO Compass**. This document establishes our source hierarchy, data verification workflow, legal/scraping boundaries, and Indian regulatory positioning.

---

## 1. Source Hierarchy (Highest Authority First)

Whenever two sources disagree, the higher-tier source always wins—and any discrepancy is documented in the source notes.

| Tier | Source Type | Examples | Permitted Use in MVP |
| :--- | :--- | :--- | :--- |
| **Tier 1** | **Official Regulatory Filings** | SEBI (`https://www.sebi.gov.in/`), DRHP, RHP, Prospectus, Corrigenda/Addenda | Primary authority for business model, risks, financials, objectives, promoters, litigation, issue structure. |
| **Tier 2** | **Official Exchange Disclosures** | NSE India (`https://www.nseindia.com/`), BSE India (`https://www.bseindia.com/`) | Official issue dates, price band notices, symbol, final listing prices, bid/subscription disclosures (via manual check or licensed API later). |
| **Tier 3** | **Company IR & Official Registrars** | Company Investor Relations sites, Annual Reports, KFinTech / Link Intime / Bigshare / Skyline, etc. | Official company logos/metadata, annual reports, allotment lookup portal URLs, basis of allotment. |
| **Tier 4** | **Established Secondary Sources** | Moneycontrol, Screener.in, Trendlyne, Chittorgarh, Tier-1 Indian financial press | **Cross-verification & research leads only.** Never copied verbatim or relied on as sole authority when a Tier 1–3 document exists. |

---

## 2. Source Traceability Record

Every important figure, claim, risk factor, and financial statement row must link to a `source_references` record containing:

- `source_tier` (`regulatory_filing` / `exchange_disclosure` / `company_ir` / `registrar` / `secondary_source`)
- `source_name` (e.g., `SEBI — Red Herring Prospectus`)
- `document_title` (full filing title & date)
- `source_url` (direct link where publicly available)
- `publication_date` (when disclosed)
- `page_reference` (e.g., `pp. 262–268, Restated Consolidated Financial Information`)
- `extraction_date` (IST date extracted)
- `verification_status` (`unverified` / `verified` / `outdated` / `broken_link`)

---

## 3. Data Collection Constraints (Hard Rules)

1. **No unauthorized scraping:** Do **not** build automated scrapers against NSE India, BSE India, SEBI, Moneycontrol, Screener.in, Chittorgarh, or registrar portals without explicit written permission or a commercial API license.
2. **No bypassing access controls:** Never circumvent rate limits, Cloudflare challenges, CAPTCHAs, robots restrictions, or authentication gates.
3. **Public access ≠ redistribution license:** Viewing a webpage or PDF publicly does not automatically grant commercial redistribution rights for real-time market feeds, exchange logos, or proprietary third-party editorial commentary. Always write original plain-language summaries and link to official filings.
4. **MVP Collection Mode = Manual Verified Entry + Local RHP Analysis:** Admin enters verified dates/numbers into the Admin Dashboard, referencing downloaded official PDFs analyzed locally via Ollama.
5. **Future-Proof Connector Design:** Internal ingestion uses typed schemas so licensed data feeds (e.g., authorized exchange data vendors) can be plugged in during Phase 15 without refactoring the database or UI.
6. **Zero Invented Data:** If a field is unavailable (e.g., allotment date, anchor book, post-issue P/E before price band announcement, or a peer's EV/EBITDA), store `NULL` and render `Not disclosed` / `Pending` / `Unavailable`.

---

## 4. Verification Workflow

```text
Official Document Identified
        ↓
Source Recorded (URL, Filing Date, Tier, SHA-256 of PDF if local)
        ↓
Initial Data Entry (Manual Admin Entry  OR  Local Ollama AI Draft)
        ↓
Numeric Cross-Check (Revenue, PAT, Cash Flow, Debt, Issue Size, Lot Size)
        ↓
Unit & Basis Check (₹ Cr vs ₹ Lakhs vs ₹ Millions; Consolidated vs Standalone; FY vs Stub)
        ↓
Human Reviewer Sign-Off (status: verified / published + audit_logs entry)
        ↓
Public Display with Last-Updated Timestamp (IST) & Source Links
```

### Mandatory Double-Check List Before Publishing Any IPO
- [ ] Are units converted accurately to `₹ Crores`? (Watch out for Indian RHPs reporting in `₹ Millions` or `₹ Lakhs`!)
- [ ] Does `Fresh Issue + OFS = Total Issue Size` (within rounding)?
- [ ] Does `Minimum Retail Investment = Upper Price Band × Lot Size`?
- [ ] Are FY periods labeled accurately (`FY25` ends `31 Mar 2025`), and are interim periods (`6M`, `9M`) explicitly marked `is_interim = true`?
- [ ] Are dates entered in `Asia/Kolkata` market calendar and verified against exchange/price-band notice?
- [ ] Are major risks cited directly from the *Risk Factors* chapter with page references?
- [ ] Is the educational disclaimer active and free of any "Apply / Avoid / Buy / Sell" directive?

---

## 5. Indian Regulatory Considerations (SEBI & Securities Law)

> **Important Note:** This documentation is architectural guidance, **not legal advice**. Before monetizing, scaling publicly, or publishing directional investment opinions, consult a qualified Indian securities lawyer.

1. **Research Analyst / Investment Adviser Boundaries:**
   Under SEBI (Research Analysts) Regulations and SEBI (Investment Advisers) Regulations, publishing explicit *buy/sell/apply/avoid* recommendations, price targets, or personalized portfolio advice may require SEBI registration and strict compliance disclosures.
2. **IPO Compass MVP Positioning:**
   IPO Compass launches strictly as an **educational, factual, and research-organization platform**:
   - Summarizes publicly disclosed regulatory filings in plain language.
   - Presents deterministic financial ratios, peer tables, and transparent analytical criteria.
   - Displays *both* strengths and risks objectively.
   - Uses descriptive research labels (e.g., *"Strong historical margins / Rich relative valuation / Elevated customer concentration"*) rather than *"Apply"* or *"Avoid"*.
   - Includes **zero personalized recommendations**, **zero guaranteed-return claims**, and **zero GMP (Grey Market Premium) tracking or predictions**.
3. **Standard Educational Disclaimer (Shown in Footer, Research & Calculator Views):**
   > *"IPO Compass provides factual information, financial filing summaries, and hypothetical mathematical calculators strictly for educational and informational purposes. Nothing on this platform constitutes SEBI-registered investment advice, a research recommendation, or a solicitation to buy, sell, or apply for any security. Always read the official RHP and consult a SEBI-registered adviser before investing."*
4. **Data Privacy (India DPDP Act 2023 Readiness):**
   - Collect the minimum personal data required: email, optional display name, watchlist, notification preferences, and browser push subscription tokens.
   - Never collect PAN, Aadhaar, UPI PIN, bank account, demat ID, or broker credentials.
   - Provide straightforward account deletion (cascading delete of profile, watchlist, push subscriptions, and preferences).
   - Maintain a clear Privacy Policy page before public launch.
