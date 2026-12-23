# IPO Compass — Security Guidelines & Threat Model

Security is designed into **IPO Compass** from Phase 0 so that public users can safely read research, registered users' personal preferences stay private, and official IPO/financial data can never be tampered with.

---

## 1. Security Principles

1. **Zero Sensitive Investor Data:** Never request, process, or store PAN numbers, Aadhaar numbers, UPI PINs, bank account numbers, demat client IDs, BOIDs, or broker passwords.
2. **Least Privilege Everywhere:** Public visitors get read-only access to published/verified rows. Users can only touch their own watchlists, preferences, and push endpoints. Only verified admin roles can modify official data.
3. **Defense in Depth:** Enforce authorization in *both* the Cloudflare Workers Hono API middleware *and* Supabase PostgreSQL Row Level Security (RLS).
4. **Zero Secrets in Client or Git:** No `service_role` key, VAPID private key, or DB password may ever enter `apps/web`, `VITE_*` variables, or Git history.

---

## 2. Threat Model (MVP)

| Threat | Likelihood / Impact | Mitigation |
| :--- | :--- | :--- |
| **Unauthorized modification of IPO/financial data** | Medium / Critical | No public write policies on Supabase; `/api/v1/admin/*` verifies JWT + `admin_roles` table; every write logged to append-only `audit_logs`. |
| **Premature leak of unverified AI drafts** | Medium / High | RLS policy restricts public SELECT strictly to `research_reports.status = 'published'` and `ipo_financials.verification_status = 'verified'`. |
| **XSS via research text or external URLs** | Medium / High | Render React text safely (never `dangerouslySetInnerHTML` on unescaped strings); sanitize markdown if used; validate URLs allow `https://` / `http://` only (block `javascript:` URIs). |
| **Cross-user watchlist / push hijacking** | Low / High | All user endpoints derive `user_id` strictly from the verified Supabase JWT (`sub` claim)—never from client request body. RLS double-checks `auth.uid() = user_id`. |
| **Push notification spam / DoS** | Medium / Medium | Rate limit `/push/subscribe` and `/watchlist`; validate endpoint URL origins against known browser push hosts; enforce `UNIQUE(dedupe_key)` in DB. |
| **Leaked secrets in GitHub** | Medium / Critical | `.gitignore` blocks `.env*` (except `.env.example`), local PDFs, AI logs; rotate immediately if ever exposed; store prod secrets via Wrangler Secrets & Cloudflare Pages env vars. |
| **Local Ollama exposure** | Low / High | Ollama binds strictly to `127.0.0.1:11434`. Never port-forward, never expose via ngrok/tunnel, never call from frontend. |
| **Abusive API scraping / quota exhaustion** | Medium / Medium | Edge cache headers on public GET endpoints, strict pagination caps, lightweight Cloudflare rate limiting/WAF rules (free tier basics). |
| **Admin account takeover** | Low / Critical | Require strong unique password + enable MFA/TOTP on Supabase Auth & GitHub/Cloudflare accounts; restrict admin UI actions to explicit `admin_roles` rows. |

---

## 3. Authentication & Authorization

- **Provider:** Supabase Auth (JWT-based sessions).
- **Roles (`admin_roles`):**
  - `public` (unauthenticated): Read-only published IPOs, companies, verified financials, published research, methodology, calculator.
  - `authenticated` (standard user): Public read + own `profiles`, `user_watchlists`, `notification_preferences`, `notification_subscriptions`.
  - `editor`: Create/edit draft companies, IPOs, documents, financial rows, and import AI drafts (`ai_draft` / `draft`). Cannot grant roles or delete audit logs.
  - `reviewer`: Verify financial data, approve/reject/publish research reports, read audit logs.
  - `super_admin`: Full administrative access including managing `admin_roles` and sending global notification announcements.
- **No Self-Promotion:** Public signup never accepts a `role` field. Promoting an admin requires an existing `super_admin` or direct initial SQL seed in the Supabase console.

---

## 4. API & Input Validation

- Validate **every** request body, query string, and path parameter with **Zod** schemas from `packages/shared`.
- Reject unexpected fields on sensitive mutation endpoints (`.strict()` where appropriate).
- Enforce maximum payload sizes (e.g., reject unusually large JSON bodies early).
- Use parameterized queries via Supabase client / prepared statements—never string-interpolate user inputs into SQL.
- **CORS Allowlist:** Production Worker allows only the deployed `https://<project>.pages.dev` origin (plus `http://localhost:5173` strictly in local dev). Never use `Access-Control-Allow-Origin: *` on authenticated endpoints.
- **Security Headers** (via Cloudflare Pages `_headers` and Hono middleware):
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
  - Strict `Content-Security-Policy` tuned in Phase 13 to allow only self, Supabase API, Worker API, and static assets.

---

## 5. Secret Management Map

| Secret / Variable | Where Allowed | Never Allowed |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | Frontend build env (public) | — |
| `VITE_SUPABASE_URL` | Frontend build env (public) | — |
| `VITE_SUPABASE_ANON_KEY` | Frontend build env (public — protected by RLS!) | Relying on it without RLS |
| `VITE_VAPID_PUBLIC_KEY` | Frontend build env (public) | — |
| `SUPABASE_SERVICE_ROLE_KEY` | **Cloudflare Worker Secret only** (+ local admin script `.env` gitignored) | Frontend, Git, logs |
| `VAPID_PRIVATE_KEY` | **Cloudflare Worker Secret only** | Frontend, Git, logs |
| `VAPID_SUBJECT` (`mailto:...`) | Cloudflare Worker var/secret | — |
| `ALLOWED_ORIGINS` | Cloudflare Worker var | Hardcoded `*` in prod |

---

## 6. Error Handling & Backup Strategy

- **Structured Error Responses:** Return clean `{ error: { code, message } }` JSON without leaking stack traces, SQL errors, or internal table names to public callers.
- **Audit Logs:** Append-only table `audit_logs` records every admin mutation with before/after summary.
- **Backups (Free Tier Reality!):** Supabase Free has **no automated daily backups**. Mitigate by adding a local export script (`scripts/export-db-backup.ts` / `pg_dump` or JSON export from `/admin`) in Phase 13 and storing encrypted backups offline before major releases or bulk imports.
