# IPO Compass — Phase Execution Guide

This guide governs how we build **IPO Compass** cleanly—**one approved phase at a time**—without skipping planning, leaking unfinished features, or drifting off architecture.

---

## 1. Golden Execution Rules

1. **One phase per approval cycle.** Never start Phase `N+1` until the user explicitly approves Phase `N` (e.g., *"Start Phase 1"*).
2. **Never build future features early.** If a Phase 3 dashboard component mentions a Phase 10 watchlist button, wire a clean disabled/placeholder boundary or defer the button cleanly rather than jumping ahead to implement Auth.
3. **Reuse existing verified code.** Never delete, regenerate, or overwrite completed phase work unnecessarily.
4. **Update documentation in lockstep.** Update `PROGRESS_TRACKER.md` after every phase and `DECISION_LOG.md` whenever an architectural choice changes.
5. **Respect ₹0 & accuracy guardrails.** Never silently add paid services, fake financial data, GMP features, or Apply/Avoid recommendations.

---

## 2. Standard 8-Step Protocol When User Says `"Start Phase X"`

Whenever a phase is initiated, follow this exact checklist:

1. **Re-read requirements:** Review the relevant sections of `PRODUCT_REQUIREMENTS.md`, `SYSTEM_ARCHITECTURE.md`, `DATABASE_DESIGN.md`, and `DEVELOPMENT_PHASES.md`.
2. **Inspect current state:** Check Git status, directory tree, existing scripts, and verify Phase `X-1` is actually marked `Completed` in `PROGRESS_TRACKER.md` (if incomplete, flag it before continuing).
3. **Confirm scope & plan:** Briefly outline what will be created/modified, what is *out of scope* for this phase, and any dependencies/blockers (e.g., Supabase keys needed from user in Phase 4).
4. **Implement cleanly:** Write modular, typed, well-structured code adhering to `UI_UX_GUIDELINES.md`, `SECURITY_GUIDELINES.md`, and `packages/shared` conventions.
5. **Verify & test:** Run relevant typechecks, lint, unit tests, builds, and manual/responsive checks. Fix failures before reporting completion.
6. **Check for accidental drift:** Ensure zero secrets committed, zero mock data unlabeled, zero unauthorized packages/paid services added.
7. **Update docs:** Mark tasks & test results in `PROGRESS_TRACKER.md`, record any trade-offs in `DECISION_LOG.md`, and update affected spec docs if behavior evolved.
8. **Report & pause:** Summarize completed work, test results, known limitations, recommended Git commit message, and wait for explicit approval before moving to Phase `X+1`.

---

## 3. Recommended Git Workflow

- Work on `main` during solo early phases or create short-lived branches (`phase-1/foundation`, `phase-2/design-system`).
- Always review `git status` and `git diff` before committing to ensure `.env`, PDFs, or build artifacts are excluded.
- Make **one clean checkpoint commit** (or small logical commits) per completed phase matching the tags suggested in `DEVELOPMENT_PHASES.md`.
- Note on Cloudflare Pages free tier: avoid spamming tiny pushes once Pages Git integration is connected (500 builds/month cap).

---

## 4. Handling Blockers or Technical Limitations

If a requirement conflicts with a free-tier limit, platform restriction, or legal constraint:
1. Pause before inventing a hack or bypassing a security/access control.
2. Clearly explain the constraint (with exact limit/rule).
3. Present 2–3 concrete options (starting with the closest ₹0 compliant alternative).
4. Record the chosen direction in `DECISION_LOG.md` after user confirmation.

---

## 5. How to Phrase Phase Commands

Examples for starting each phase cleanly:
- `"Start Phase 1"`
- `"Phase 1 approved. Start Phase 2."`
- `"Before Phase 5, revise the status filter in Phase 3."`
