# IPO Compass — Notification Architecture (Web Push + Cloudflare Cron)

One of **IPO Compass**'s core jobs is preventing retail investors from forgetting IPO closing dates—at **₹0 notification cost**, with zero duplicate spam, full `Asia/Kolkata` timezone accuracy, and transparent platform guidance.

---

## 1. Technology Choice

- **Client Delivery:** Native Web Push API + Service Worker (`apps/web/public/sw.js`) + Web App Manifest (`manifest.webmanifest`, `"display": "standalone"`).
- **Authentication:** VAPID (RFC 8292) P-256 ECDSA key pair generated locally once (private key stored exclusively in Cloudflare Worker secrets; public key shipped in frontend env).
- **Payload Encryption:** RFC 8291 (`aes128gcm`) using native **Web Crypto API (`crypto.subtle`)**—*never* the Node.js `web-push` package, which fails in Cloudflare Workers due to Node `crypto`/`http` dependencies.
  - Candidate lightweight Workers-compatible helper: `@block65/webcrypto-web-push` (verify current version and bundle size during Phase 11) or a concise audited Web Crypto helper.
- **Scheduler:** **Cloudflare Workers Cron Triggers** running in UTC and evaluating business logic in `Asia/Kolkata` (IST = UTC+05:30).

---

## 2. Supported Notification Events

| Event Key | Trigger Condition (IST) | Default Preference | Example Message |
| :--- | :--- | :--- | :--- |
| `new_ipo` | Admin publishes a new Mainboard/SME IPO | Off (opt-in global) | "New Mainboard IPO announced: Example Corp (Open 12 Jan 2027)." |
| `opening` | `open_date == today_ist` (09:00 IST) | On (followed IPOs) | "Example Corp IPO opens today. Issue closes 14 Jan 2027." |
| `closing_tomorrow` | `close_date == today_ist + 1 day` (18:00 IST) | On (followed IPOs) | "Reminder: Example Corp IPO closes tomorrow. Review risks & price band." |
| `closing_today` | `close_date == today_ist` (user time, default 09:00 IST) | On (followed IPOs) | "Closing today: Example Corp IPO ends today. Check details before cut-off." |
| `allotment_approaching` | `basis_of_allotment_date == today_ist` (09:30 IST) | On (followed IPOs) | "Allotment date for Example Corp IPO is scheduled today." |
| `allotment_update` | Admin marks allotment `finalized` | On (followed IPOs) | "Basis of allotment updated for Example Corp. View official registrar link." |
| `listing` | `listing_date == today_ist` (09:15 IST) | On (followed IPOs) | "Example Corp lists today on NSE/BSE. Track actual listing performance." |
| `important_update` | Admin logs date extension, price-band revision, or addendum | On (followed IPOs) | "Important update: Example Corp IPO closing date revised." |

---

## 3. IST Scheduling on Cloudflare Cron (UTC)

Cloudflare Cron Triggers fire strictly in **UTC** (free tier: up to 5 cron triggers per account, max once per minute, **10ms CPU time per invocation**).

Because IST is permanently UTC+05:30 (no Daylight Saving Time!), we can run **2–3 clean UTC cron schedules** per day/hour:

| Cron (UTC) | IST Equivalent | Purpose |
| :--- | :--- | :--- |
| `*/15 * * * *` *OR* targeted slots below | Every 15 min | **Alternative A (keeps Supabase awake + supports custom user `closing_today_time_ist`):** runs lightweight check only; skips silently if outside IST dispatch window. |
| `30 3 * * *` | **09:00 IST** | Morning digest: `opening`, `closing_today`, `listing` |
| `0 4 * * *` | **09:30 IST** | `allotment_approaching` |
| `30 12 * * *` | **18:00 IST** | Evening reminder: `closing_tomorrow` |

> **Recommended MVP Choice:** Use **1 lightweight Cron Trigger** (`*/30 * * * *` or `30 3,12 * * *` + `0 4 * * *` — max **3 triggers** on the Worker, leaving headroom under Cloudflare's 5-trigger account limit). A single `0,30 * * * *` trigger firing every 30 minutes uses only **1 cron slot**, respects quiet hours, handles user-preferred reminder times, naturally prevents Supabase Free's 7-day inactivity pause, and stays at ~48 invocations/day (< 0.05% of the 100,000/day free limit!).

### Handling Cloudflare Free 10ms CPU Limit
1. **Small batch size:** Process at most **10–15 push sends per invocation** (well under both the 10ms crypto CPU ceiling and the 50-subrequest limit). Unprocessed `pending` rows are picked up smoothly by the next invocation.
2. **Cache imported VAPID key:** Import the P-256 `CryptoKey` once per isolate rather than re-importing for every single send.
3. **Tiny encrypted payloads:** Keep JSON payloads `< 1 KB` (`{ title, body, url, tag, ipoSlug }`).
4. **No heavy libraries:** Zero Node polyfills, zero large date libraries (use lightweight `Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata' })` + simple helpers).
5. **Scale-out escape hatch (documented, not used in MVP):** If subscriber counts grow to thousands requiring bulk simultaneous morning delivery, either upgrade Cloudflare Workers Paid ($5/mo for higher CPU + Queues) or trigger a GitHub Actions Node batch script.

---

## 4. Duplicate Prevention & Reliability

1. **Deterministic Idempotency Key:** Every reminder row in `scheduled_reminders` enforces:
   ```text
   UNIQUE(dedupe_key) = "{user_id}:{ipo_id}:{event_type}:{target_date_ist}"
   ```
   Using `INSERT ... ON CONFLICT (dedupe_key) DO NOTHING` guarantees that double-running cron triggers or retries can **never** create duplicate notifications.
2. **Atomic Claim:** Worker claims due rows by transitioning `status: 'pending' -> 'processing'` with timestamp before calling push endpoints.
3. **Dead Endpoint Hygiene:**
   - HTTP `404` or `410 Gone` from push service → immediately set `notification_subscriptions.is_active = false` so we stop wasting CPU on expired endpoints.
   - HTTP `429` or `5xx` → increment `attempts`, keep retryable up to max `3` attempts, then mark `failed`.
4. **Quiet Hours:** Default `22:00 – 07:30 IST`—non-urgent automated reminders are deferred to `08:00 IST` (urgent admin `important_update` overrides only if explicitly flagged).
5. **Single Notification Tag:** Pass `tag: "{ipoSlug}-{eventType}-{targetDate}"` to `registration.showNotification()` so even if a browser receives a late replay, it replaces rather than stacks duplicate alerts.

---

## 5. Browser Permission & iOS PWA Limitations

| Platform | Support Status | Important Requirements & UX Handling |
| :--- | :--- | :--- |
| **Android (Chrome / Edge / Brave / Firefox)** | Full support | Standard browser permission prompt triggered **only** after explicit user click on "Enable Notifications". |
| **Desktop (Chrome / Edge / Firefox / Safari macOS 13+)** | Full support | Works in standard browser tabs after user permission. |
| **iOS / iPadOS Safari (16.4+)** | **Home Screen PWA Only** | Standard Safari tabs **do not** support Web Push. Users must tap *Share → Add to Home Screen* and open IPO Compass from the Home Screen icon (`display: standalone`). |
| **iOS in EU (DMA changes)** | Restricted / Variable | Regional WebKit changes since iOS 17.4 can restrict standalone PWA push in EU regions—minor impact for India-first users, noted honestly in help docs. |

### iOS UX Checklist (Implemented in Phase 11)
- Detect iOS non-standalone mode via `window.matchMedia('(display-mode: standalone)').matches`.
- Show a concise, friendly inline guide (never a nagging popup) illustrating: *Share icon → Add to Home Screen → Open IPO Compass → Enable Reminders*.
- Warn users that iOS isolates `localStorage` and session cookies between Safari tabs and the Home Screen app, so they will sign in once inside the Home Screen app.
- Always display a **visible notification** inside the Service Worker `push` handler (Apple revokes push permissions for silent pushes).

---

## 6. Opt-In & Respect Policy

- Never trigger `Notification.requestPermission()` automatically on page load.
- Explain *what* reminders the user will get *before* prompting.
- Provide a single-click "Pause all reminders" and per-IPO mute/unfollow controls.
- If a user blocks permissions at the browser level, show calm instructions on how to re-enable (do not break the watchlist feature—saved IPOs always work without push permission).
