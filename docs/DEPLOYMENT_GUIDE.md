# IPO Compass — Deployment Guide (₹0 Infrastructure)

This guide documents how **IPO Compass** deploys publicly for **₹0/month** using GitHub Free, Supabase Free, Cloudflare Workers Free, and Cloudflare Pages Free (`<project-name>.pages.dev`).

> **Phase Note:** Do *not* execute any deployment step during Phase 0. Actual cloud provisioning happens in **Phase 4** (Supabase) and **Phase 14** (Production Deployment).

---

## 1. Deployment Topology

- **Frontend SPA:** Cloudflare Pages → `https://<project-name>.pages.dev` (free SSL, unlimited static bandwidth).
- **Backend API & Cron:** Cloudflare Workers → `https://<api-worker-name>.<subdomain>.workers.dev` (100k free requests/day, 1 cron trigger).
- **Database & Auth:** Supabase PostgreSQL Free (India-nearby region: **Mumbai `ap-south-1`** recommended for lowest latency to Indian investors!).
- **Source & CI:** GitHub Free (`main` branch).
- **Local AI:** Stays strictly on the founder's PC—**never deployed**.

---

## 2. Pre-Deployment Checklist

- [ ] Phase 13 QA suite passes (TypeScript check, lint, unit tests, production build).
- [ ] All real secrets removed from source code; `.env.example` up to date.
- [ ] Sample/mock IPO records disabled or deleted from production DB (`is_sample_data = false`).
- [ ] Educational disclaimer, Privacy Policy, Methodology, and Data Sources pages verified.
- [ ] Two-factor authentication (2FA/MFA) enabled on GitHub, Cloudflare, and Supabase accounts.

---

## 3. Step-by-Step Deployment Sequence (Phase 14)

### Step 1 — GitHub Repository
- Ensure `main` branch contains the reviewed release candidate with clean commits.
- Verify `.gitignore` excludes `.env*`, `node_modules/`, `dist/`, `.wrangler/`, local RHP PDFs, and AI logs.

### Step 2 — Supabase Production Project
1. Create a Supabase Free project in **Mumbai (`ap-south-1`)**.
2. Apply numbered SQL migrations from `database/migrations/` in exact order (schema → indexes → functions → RLS policies).
3. Configure **Supabase Auth**:
   - Set *Site URL* to `https://<project-name>.pages.dev`.
   - Add redirect URLs for password reset / email confirmation (including `http://localhost:5173` only for dev project if separate).
   - Enable email verification.
4. Create the initial `super_admin` row manually in SQL Editor after registering your admin email account.
5. Copy `SUPABASE_URL`, `SUPABASE_ANON_KEY` (public), and `SUPABASE_SERVICE_ROLE_KEY` (secret).

### Step 3 — Generate VAPID Keys (One-Time, Local)
- Run the local keygen script in `scripts/` (created in Phase 11) to output a P-256 VAPID key pair (`publicKey` + `privateKey` in JWK/base64url format).
- Save the private key safely in a password manager + Cloudflare Worker secret only.

### Step 4 — Deploy Cloudflare Worker (`apps/api`)
1. Authenticate Wrangler CLI locally (`npx wrangler login`).
2. Configure `apps/api/wrangler.toml`:
   - `name = "ipo-compass-api"` (configurable)
   - `compatibility_date` (current)
   - `[triggers]` → `crons = ["0,30 * * * *"]` (UTC, mapped to IST logic in code)
   - Non-secret `[vars]`: `ALLOWED_ORIGINS`, `SUPABASE_URL`, `VAPID_SUBJECT`, `ENVIRONMENT = "production"`
3. Upload encrypted secrets (never in `wrangler.toml`):
   - `npx wrangler secret put SUPABASE_SERVICE_ROLE_KEY`
   - `npx wrangler secret put VAPID_PRIVATE_KEY`
   - `npx wrangler secret put VAPID_PUBLIC_KEY`
4. Deploy: `npx wrangler deploy`.
5. Verify `GET https://<worker>.workers.dev/api/v1/health` returns `{ ok: true }`.

### Step 5 — Deploy Cloudflare Pages (`apps/web`)
1. In Cloudflare Dashboard → **Workers & Pages** → Create **Pages** project connected to the GitHub repository.
2. Build settings:
   - Framework preset: `Vite`
   - Root directory / build command: workspace-aware command (e.g., `npm run build -w apps/web`)
   - Output directory: `apps/web/dist`
3. Set public environment variables in Cloudflare Pages settings:
   - `VITE_API_BASE_URL` → Worker URL
   - `VITE_SUPABASE_URL` → Supabase URL
   - `VITE_SUPABASE_ANON_KEY` → Supabase anon key
   - `VITE_VAPID_PUBLIC_KEY` → VAPID public key
   - `VITE_APP_NAME` → `IPO Compass` (configurable)
4. Ensure SPA fallback routing (`_redirects` or Pages default) serves `index.html` for client routes like `/ipos/:slug`, `/calculator`, `/watchlist`, `/admin`.
5. Ensure security headers file (`_headers`) is included in `apps/web/public/`.
6. Trigger deployment and record the live `https://<project-name>.pages.dev` URL.
7. Update Worker `ALLOWED_ORIGINS` to match the exact Pages URL and redeploy Worker if changed.

### Step 6 — Post-Deploy Smoke Verification
- [ ] Homepage loads over HTTPS with zero console errors or CORS failures.
- [ ] Theme toggle (Dark / Light) persists across reload.
- [ ] Published IPOs load from Supabase via Worker; drafts/AI drafts are inaccessible via public API.
- [ ] Calculator produces exact expected values.
- [ ] Test account can sign up, follow an IPO, enable Web Push, and receive a test reminder.
- [ ] Non-admin user receives `403 Forbidden` on `/api/v1/admin/*`.
- [ ] Verify Cron Trigger logs show clean `scheduled()` execution without exceeding 10ms CPU.
- [ ] Test on Android Chrome and iOS Safari Home Screen PWA.

---

## 4. Free-Build Conservation Tip
Cloudflare Pages Free allows **500 builds/month**. Batch small fixes into meaningful commits/PRs instead of pushing every tiny typo fix directly to `main`.

## 5. Rollback Procedure
- **Frontend:** Cloudflare Pages keeps deployment history—roll back to any previous deployment in one click from the dashboard.
- **API Worker:** Use `npx wrangler rollback` to revert to the previous Worker version immediately.
- **Database:** Always test migrations on a local/staging instance first and export a manual backup before running destructive `ALTER`/`DROP` SQL.
