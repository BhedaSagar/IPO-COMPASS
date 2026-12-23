# IPO Compass — Cost & Service Limits Analysis

**Target MVP Monthly Infrastructure Cost: ₹0 ($0)**

Before adding any third-party service, we verify its current free tier, limits, payment-card requirement, commercial-use eligibility, and potential future upgrade costs. *(Limits below reflect publicly documented free plans as of 2025–2026; re-verify right before Phase 4 and Phase 14 setup because vendor pricing can change.)*

---

## 1. Free-Tier Service Matrix

| Service | Role | Current Free Limits | Card Required? | MVP Usage Estimate | Upgrade / Future Cost Trigger |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Cloudflare Pages** | Frontend SPA hosting (`*.pages.dev`) + Free SSL | **Unlimited bandwidth & static requests**; **500 builds/month**; 1 concurrent build; 20,000 files max; 25 MiB max file size | No | ~20–60 builds/mo; unlimited visitors | Optional custom domain (~₹700–₹1,200/yr) later if desired; Pages Pro ($20/mo) rarely needed early. |
| **Cloudflare Workers** | Hono REST API + Cron Triggers | **100,000 requests/day**; **10ms CPU/invocation** (HTTP & Cron); **50 subrequests/invocation**; 128 MB RAM; up to **5 Cron Triggers/account** (max 1/min, UTC) | No | ~1k–15k req/day (with edge caching) + 48 cron runs/day | Workers Paid (~**$5/month**) if traffic > 100k/day or heavy push fan-out exceeds 10ms CPU. |
| **Supabase Free** | PostgreSQL DB + Auth + optional small storage | **500 MB database**; **50,000 MAU** Auth; **5 GB uncached + 5 GB cached egress/mo**; **1 GB file storage** (50 MB max/file); **2 active projects**; **pauses after 7 days of zero traffic**; **no automated backups** | No | < 60 MB DB; < 5k MAU; Cron keeps project active | Supabase Pro (~**$25/month**) if DB > 500 MB, egress > limits, or automated daily backups/PITR needed. |
| **GitHub Free** | Git repository, issues, version control | Unlimited public/private repos; 2,000 Actions mins/mo (private), unlimited on public repos | No | Small monorepo, infrequent CI | Rarely needed for solo/small team MVP. |
| **Ollama + Qwen3 4B / 8B** | Local RHP PDF extraction & draft generation | **₹0 / unlimited local runs**; **Apache 2.0 license** (commercial use permitted) | No | On-demand local PC runs (electricity only) | Only if migrating to hosted GPU / paid APIs post-MVP (optional). |
| **Native Web Push + VAPID** | Browser/PWA reminders | **₹0** (no vendor middleman; FCM/APNs/Autopush are free push gateways) | No | Small batched sends per cron run | Only if adding SMS/WhatsApp/paid email blasts later. |
| **Recharts / Motion / Lucide / Tailwind / Vite / Hono** | Open-source libraries | MIT / ISC licenses, ₹0 | No | Bundled directly | ₹0 forever. |

---

## 2. Key Technical Limits & How We Work Within Them

1. **Cloudflare Workers 10ms CPU Limit:**
   - Do not use Node `web-push`, server-side React rendering, or heavy PDF parsing on Workers.
   - Use native `crypto.subtle` Web Crypto API + small push batches (10–15/run).
   - Edge-cache public read responses (`s-maxage=60, stale-while-revalidate=300`).
2. **Supabase 500 MB DB & 1 GB Storage Limits:**
   - Store **URLs** to official DRHP/RHP PDFs rather than uploading 50 MB PDFs into Supabase Storage.
   - Keep financial tables compact and periodically prune old `scheduled_reminders` rows (> 90 days sent).
3. **Supabase 7-Day Inactivity Pause:**
   - Our Cloudflare Cron Trigger (`0,30 * * * *`) queries `scheduled_reminders` daily, keeping the database active organically.
   - If ever paused during long development breaks, unpause in one click from the Supabase dashboard.
4. **Supabase Free Has No Automated Backups:**
   - Create a manual local export script in Phase 13 and back up before every destructive migration or major data import.
5. **Cloudflare Pages 500 Builds/Month:**
   - Commit locally and push grouped meaningful changes; disable preview builds on non-feature branches if needed.
6. **Hardware Cost for Local Ollama:**
   - Uses existing personal computer (no GPU purchase required; `qwen3:4b` runs on 8 GB RAM CPU-only, `qwen3:8b` runs comfortably on 16 GB RAM).

---

## 3. Non-Infrastructure Costs to Plan For *Before* Commercial Scale

Free hosting does **not** mean free financial market data or free legal compliance:

| Potential Future Expense | When It Applies | MVP Approach |
| :--- | :--- | :--- |
| **Custom Domain (`.in` / `.com`)** | When moving off `*.pages.dev` branding | Use free `*.pages.dev` subdomain in MVP. |
| **Licensed Exchange / Market Data Feed** | If displaying automated real-time NSE/BSE quotes or live subscription feeds | Manual verified admin entry with official source links in MVP. |
| **Indian Securities-Law Consultation** | Before publishing explicit "Apply / Avoid" ratings, paid subscriptions, or personalized advice | Strictly educational/factual positioning in MVP (no Apply/Avoid, no GMP). |
| **Transactional Email Service** | If sending high-volume password resets/welcome emails beyond Supabase default auth rate limits | Supabase built-in email for low-volume MVP; evaluate free tiers (e.g., Resend free tier) only if needed later. |

---

## 4. Paid-Service Approval Policy

No paid service, domain, API key, or subscription may be introduced silently. If a paid service is ever considered, document:
1. Why it is necessary.
2. Which feature requires it.
3. Closest free alternatives tested.
4. Estimated monthly cost in INR & USD.
5. Explicit user approval recorded in `DECISION_LOG.md`.
