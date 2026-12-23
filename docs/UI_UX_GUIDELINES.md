# IPO Compass — UI/UX Design Guidelines

IPO Compass should look and feel like an **editorial-grade Indian financial intelligence platform**—calm, sharp, precise, and unmistakably modern.

---

## 1. Visual Identity & Anti-Patterns

### What We Are Aiming For
- High-signal analytical typography paired with generous editorial rhythm (think precision instruments and modern financial terminals translated for everyday retail readers).
- Strong contrast between headings, dense financial tables, and calm explanatory prose.
- Purposeful color coding strictly reserved for semantic financial meaning.
- Crisp hairlines and tonal surface stepping rather than heavy drop shadows or glowing borders.

### What We Explicitly Avoid
- Generic blue-and-white Bootstrap templates.
- Purple/pink "AI SaaS" gradients or glowing neon halos.
- Excessively pill-rounded cards (`rounded-3xl` everywhere).
- Box-inside-box-inside-box clutter with repetitive dashboard tiles.
- Huge empty hero voids that push real IPO information below the fold.
- Fake live tickers, blinking dots without real live streams, or decorative red/green accents.
- Generic cartoon/AI-generated stock illustrations.

---

## 2. Color System (Dark-First + Equally Polished Light Mode)

Both themes are designed as first-class experiences using CSS custom properties mapped into Tailwind tokens. Users toggle smoothly between Dark, Light, and System preference (defaulting to Dark or respecting OS preference—to be finalized in Phase 2 testing).

### Dark Theme (Primary Signature)

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--bg-canvas` | `#0B1020` | Deep ink page background |
| `--bg-surface` | `#141D30` | Primary cards, side panels, table headers |
| `--bg-elevated` | `#1C2940` | Hover states, modals, dropdowns, popovers |
| `--border-subtle` | `#24324A` | Hairline dividers and card outlines |
| `--text-primary` | `#F4F7FB` | Primary headings, key metrics, body emphasis |
| `--text-secondary` | `#C3CEDF` | Reading copy and research paragraphs |
| `--text-muted` | `#9AA9BF` | Labels, metadata, timestamps, table captions |
| `--accent-primary` | `#00D4B8` | Vibrant teal — brand accent, active focus, positive delta |
| `--accent-info` | `#8494FF` | Electric periwinkle — links, secondary series, neutral highlights |
| `--status-warning` | `#FFB454` | Warm amber — closing soon, medium risk, caution/pending |
| `--status-danger` | `#F16F6F` | Risk coral — high risk, negative return, loss, weak cash flow |

### Light Theme (Editorial Paper)

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--bg-canvas` | `#F6F8FB` | Crisp soft-slate background (avoids harsh pure white glare) |
| `--bg-surface` | `#FFFFFF` | Primary cards and tables |
| `--bg-elevated` | `#EEF2F7` | Hover states, muted panels, pill tracks |
| `--border-subtle` | `#D7DFEB` | Clean hairline borders |
| `--text-primary` | `#0E172A` | Headings and financial values |
| `--text-secondary` | `#334155` | Long-form research copy |
| `--text-muted` | `#5B6B82` | Labels, timestamps, captions (AA contrast checked) |
| `--accent-primary` | `#008A78` | Deepened teal for WCAG AA contrast on light surfaces |
| `--accent-info` | `#4F5FD8` | Deepened periwinkle for accessible links/charts |
| `--status-warning` | `#B4690E` | Accessible amber text/badges |
| `--status-danger` | `#C93B3B` | Accessible coral/crimson for risk and loss |

### Semantic Color Rules
- **Teal / Green:** Positive growth, profit, cash inflow, listing gain, `Open` status (paired with icon/label so color is never the sole cue).
- **Coral / Red:** Loss, high risk, negative cash flow, sharp debt spike, listing loss.
- **Amber:** `Closing Soon`, moderate risk, pending/unverified notice, `SAMPLE` mock data badge.
- **Periwinkle / Slate:** Neutral metadata, `Upcoming`, benchmark series, educational callouts.
- Never color decorative headings or unrelated icons red or green.

---

## 3. Typography

- **Primary Sans:** `Inter` or `Geist` (clean geometric legibility for UI and long-form research). Recommended pairing:
  - **Headings / Display:** `Geist` (or `Manrope` if bundling locally via `@fontsource`).
  - **Body / UI:** `Inter`.
  - **Financial Numbers & Tables:** `JetBrains Mono` *or* `Inter` with `font-variant-numeric: tabular-nums lining-nums;` (prefer `Inter` tabular numerals for dense tables so digits stay visually tight and calm; use monospace for ticker codes, formulas, and raw dates/timestamps where helpful).
- **Bundling Note:** Bundle fonts via `@fontsource` or clean static self-hosted WOFF2 to avoid external CDN latency and privacy requests.

### Type Scale (Desktop / Mobile Fluid)
- Hero Headline: `clamp(2rem, 4vw, 3.25rem)`, tight tracking (`-0.03em`), semibold.
- Page Title (IPO Company Name): `clamp(1.5rem, 2.5vw, 2.25rem)`, tracking `-0.025em`.
- Section Heading (`H2`): `1.25rem – 1.5rem`, semibold.
- Card Title (`H3`): `1.0625rem`, semibold.
- Body / Research Copy: `0.9375rem – 1rem` (`15–16px`), line-height `1.65`, max line width `68–72ch`.
- Financial KPI Figures: `tabular-nums`, semibold, crisp unit separation (`₹420.50 Cr`).
- Table Cells & Badges: `0.8125rem` (`13px`) for numbers, `0.75rem` (`12px`) minimum for badges/captions.

---

## 4. Layout & Navigation Architecture

### Global Shell
- **Top Navigation Bar (Desktop):** Brand mark + wordmark (left) | concise links: `IPOs`, `Calendar`, `Calculator`, `Performance`, `Methodology` | Search trigger (`Ctrl+K` / `/`) | Theme toggle | Watchlist / Sign In (right). Compact height (`64px`), subtle translucent backdrop blur on scroll.
- **Mobile Navigation:** Compact sticky top header (logo, search icon, theme/menu) + optional clean bottom bar or drawer for `IPOs`, `Calendar`, `Calculator`, `Watchlist` so thumb-reach feels native when checking reminders.
- **Footer:** Educational disclaimer, brand configurability slot, links to `Methodology`, `Data Sources`, `Compliance`, `Privacy`, and explicit note: *"Not SEBI-registered investment advice. Educational research only."*

### Homepage Layout Structure
1. **Focused Hero Band:** Concise headline explaining IPO Compass's mission, inline quick search box, and compact verified market summary strip (e.g., counts of Open / Upcoming / Closing Soon IPOs—computed from real database records, never hardcoded fake numbers).
2. **Urgent Attention Row (`Open` & `Closing Soon`):** High-clarity cards with live IST countdown, price band, lot size, min investment, Fresh vs OFS bar, and quick "View Research" / "Remind Me" actions.
3. **Interactive IPO Explorer:** Status filter tabs (`All`, `Open`, `Closing Soon`, `Upcoming`, `Closed`, `Allotment Pending`, `Listed`, `Historical`), `Mainboard / SME` segmented control, sort dropdown, and responsive card grid (or compact table view toggle on desktop).
4. **Featured Research Spotlight:** Highlights 1–2 recently published honest research reports showing balanced Positive vs Risk preview snippets and assessment dimensions.
5. **Upcoming Calendar Strip & Reminder CTA:** Compact chronological date rail + clear pitch for turning on Web Push closing reminders (zero spam promise).

### IPO Detail Page Structure
- **Above-the-fold header:** Company logo/monogram, name, industry, Mainboard/SME badge, status badge, `Last updated` IST timestamp, key stats strip (Price Band, Lot Size, Min Investment, Issue Size, Open–Close, Listing Date), Watchlist/Remind toggle.
- **Sticky Sub-Nav Tabs:** `Overview` | `Company & Business` | `Financials` | `Valuation & Peers` | `Assessment & Risks` | `Calculator` | `Listing`.
- **Two-column desktop rhythm (single column mobile):** Main reading/chart column (approx 68%) + compact right sticky summary rail (Timeline stepper, Issue Split Fresh vs OFS, Official Docs, Quick Links).

---

## 5. Component & Surface Principles

- **Border Radius:** Crisp & restrained — `rounded-lg` (`8px`) for inputs/buttons/badges, `rounded-xl` (`12px`) for cards, `rounded-md` (`6px`) for tables/tooltips.
- **Card Discipline:** Only wrap genuinely grouped entities (an IPO, a research finding, a calculator scenario). Inside sections, use hairline dividers and whitespace instead of nested boxes.
- **Missing Data State:** Render `—` accompanied by subtle muted text (`Not disclosed` / `Pending`) and tooltip where useful. Never show `₹0` for missing data.
- **Sample/Mock State:** Whenever placeholder data is shown during Phase 3, display an unmistakable amber `SAMPLE DATA` ribbon/badge on the banner and cards.
- **Fresh vs OFS Visual:** Compact horizontal stacked bar (Teal = Fresh Issue entering company, Amber/Slate = OFS going to selling shareholders) with exact `₹ Cr` and `%` labels.
- **Risk Severity Indicators:** Clear pill with icon + text (`High Risk`, `Medium`, `Watch`, `Low`)—never rely on a colored dot alone.
- **Beginner Explainers:** Inline `?` info trigger (accessible popover/drawer) explaining terms like *EBITDA*, *OCF vs PAT*, *OFS*, *P/E*, *ROCE*, and *Cut-off Price*.

---

## 6. Motion & Interaction Guidelines

Using **Motion for React** (`motion`) + lightweight CSS transitions.

### Purposeful Motion Patterns
- **Page / tab transitions:** Fast opacity + slight `y` (`6–8px`) fade-in (`180–220ms`, `easeOut`).
- **Active tab indicator:** Shared `layoutId` sliding underline/pill on status filters and detail-page section tabs.
- **Card hover:** Subtle border brightening and `-1px` to `-2px` lift (`150ms`)—no bouncy scaling.
- **Chart entry:** Gentle draw/reveal animation (`500–700ms`, plays once on scroll into view).
- **Countdowns:** Clean digit update without distracting pulsing; reserve subtle amber ring only on final-day closing badges.
- **KPI count-up:** Quick (`400ms`) eased count-up strictly on hero counters and calculator results (not on dense multi-row financial tables).
- **Expandable research & risk disclosures:** Smooth height/opacity accordion reveal.
- **Loading states:** Shimmer skeletons matching exact card/table geometry (no layout shift).
- **Notification feedback:** Crisp toast confirming watchlist add/remove and push subscription state.

### Reduced Motion
Wrap the app in `<MotionConfig reducedMotion="user">` so OS `prefers-reduced-motion: reduce` disables non-essential transforms and animations automatically.

---

## 7. Data Visualization Guidelines (Recharts)

- Always wrap charts in `ResponsiveContainer` with explicit minimum heights (`240px–320px`).
- **Gap Handling:** Pass `null` (not `0`) for missing FY data points, with `connectNulls={false}` and a visible caption noting missing periods.
- **Financial Chart Set:**
  - Revenue & PAT grouped bar/combo chart (with Revenue Growth % line optional).
  - Margin trends line chart (EBITDA % vs PAT %).
  - Operating Cash Flow vs PAT comparison (instantly reveals earnings quality!).
  - Total Borrowings & Net Worth / Debt-to-Equity chart.
  - IPO Objectives horizontal breakdown bar.
  - Peer Valuation comparison horizontal bar (highlighting target IPO).
  - Bear / Base / Bull P&L diverging bar chart.
  - Post-listing actual price/return milestone chart.
- **Tooltips:** Custom dark/light themed tooltips with tabular numerals, units (`₹ Cr`, `%`), and FY labels.
- **Accessibility:** Every chart must include a concise textual takeaway summary (`sr-only` or visible caption) and access to the underlying tabular data.

---

## 8. Responsive Breakpoints & Testing Matrix

| Width | Class | Target Device & Layout Expectations |
| :--- | :--- | :--- |
| `360px – 390px` | Mobile | Single-column cards, horizontal scroll tables with sticky first column, thumb-friendly filters, prominent reminder CTA. |
| `768px` | Tablet | 2-column IPO grid, stacked detail summary rail above/below key sections. |
| `1024px` | Small Laptop | 2–3 column grid, compact top nav, sticky detail side rail enabled. |
| `1280px – 1440px+` | Desktop | Centered max-width container (`max-w-[1320px]`), 3-column IPO grid, spacious research typography and side-by-side charts. |

---

## 9. Accessibility Checklist

- Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`).
- Color contrast ≥ `4.5:1` for normal text, ≥ `3:1` for large text and UI controls in both Dark and Light themes.
- Full keyboard accessibility (`Tab`, `Enter`, `Space`, `Escape` on modals/drawers/popovers, `/` shortcut for search).
- Visible focus rings (`focus-visible:outline-2 outline-accent-primary`).
- Explicit `<label>` associations on all calculator, filter, auth, and admin inputs.
- Screen-reader-friendly status badges, countdown updates (avoid announcing every second via `aria-live`—announce statically or hourly), and accessible tables (`<th scope="col">`).
