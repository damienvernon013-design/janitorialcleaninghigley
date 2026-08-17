# Handoff — janitorialcleaninghigley.com

Status: **READY TO LAUNCH**
Last updated: 2026-08-17

## What this is

A 43-page static microsite for Higley Janitorial Cleaning (East Valley, AZ). No build step,
no framework — plain HTML/CSS with one shared `styles.css`. Deployed on Vercel, connected
directly to the `origin` GitHub repo for auto-deploy on push to `main`.

## What was done this session

1. **Contact form → CRM integration**
   - Added `api/lead.js`, a Vercel serverless function that proxies lead submissions to the
     CRM-QM `push_lead` endpoint (`https://thequotemasters.com/crm_api/api.php?action=push_lead`).
   - The CRM Bearer token is **never** shipped to the browser — it's read server-side from the
     `CRM_API_TOKEN` environment variable. See "Required setup before launch" below.
   - Added `assets/js/lead-form.js`, a shared client script that submits any
     `<form data-lead-form>` via `fetch` to `/api/lead`, shows a success/error message inline,
     and disables the button while submitting.
   - Wired this into the three lead forms on the site: homepage inline quote form, `/contact/`
     quote form, and the main `/request-a-quote/` form. All three previously submitted to
     `#` or a static page with no backend — they are now functional.
   - Industry is hardcoded to `23` (janitorial/commercial cleaning) per the CRM API doc's
     example payload. Questionnaire (`questions`) and `appointments` arrays are sent empty —
     the current forms don't collect question/answer IDs or appointment slots. If the CRM
     needs those for lead routing, the forms will need additional fields.

2. **UTM tracking**
   - `assets/js/lead-form.js` captures `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`,
     `utm_content` from the URL on any page load and persists them in `sessionStorage` (so they
     survive navigation across the site within one visit).
   - On form submit, `utm_source` is sent to the CRM (falls back to `utm_campaign`, then the
     literal string `"website"` if no UTM params were ever captured this session).
   - No UTM tracking existed anywhere in the codebase before this — it was built from scratch.

3. **Cleanup**
   - Removed `{services...}` — a stray directory tree left over from a broken shell
     brace-expansion command (e.g. a `mkdir -p {a,b,c}` that didn't expand as intended). It
     contained no real content, just a deeply nested chain of literally-named directories.
   - Removed `__pycache__/build.cpython-312.pyc` — a compiled Python artifact from whatever
     script originally generated the 43 pages. Not part of the deployed site.
   - Added `.gitignore` (`__pycache__/`, `.env*`, `.vercel`) and `.env.example` so the real
     CRM token never gets committed.

4. **Placeholder / production-readiness sweep**
   - Grepped all 43 pages for `{{`, `lorem ipsum`, `TODO`, `TBD`, `XXX`, "coming soon" — none
     found.
   - Verified every internal `href="/..."` link across all pages resolves to a real page —
     zero broken links.
   - Verified no external links to portfolio/placeholder domains.
   - Confirmed phone `(866) 958-8773` and `ops@thequotemasters.com` are correct and consistent
     site-wide (per prior QA in `QA.md`).

## Required setup before launch (cannot be done from this session)

- **Set `CRM_API_TOKEN` in Vercel project environment variables** (Production + Preview).
  Value is the Bearer token from the CRM-QM API doc. Without this, `/api/lead` returns a
  500 and forms show the fallback "please call" error message — the site will still work,
  it just won't push leads to the CRM until this is set.
- No local `.env` was created (kept out of git per `.gitignore`) — the token lives in Vercel's
  dashboard only.
- Vercel is already connected to this repo per the user; a push to `main` should trigger a
  redeploy automatically. No CLI deploy was run from this session (git repo → Vercel link
  confirmed by user, not independently verified via `vercel` CLI).

## Explicitly out of scope this session

- **No automated testing was set up or run** (unit, e2e, or otherwise) — per instruction.
- Did not verify the deploy in a browser post-push (no CLI/dashboard access to Vercel from
  this environment).

## Known non-blocking flags (carried over from prior QA, see `QA.md`)

- Higley is not an incorporated city — EMD domain match may underperform on SERP if "Higley"
  doesn't resolve as a distinct search term from Gilbert.
- Pricing page intentionally has no fabricated numbers — uses "contact for quote" language.
- Insurance page has no specific coverage figures — plain prose only.

## File map for the new integration

```
api/
  lead.js              # Vercel serverless function, proxies to CRM, holds token server-side
assets/js/
  lead-form.js          # Client-side: UTM capture + persistence, form submit handler
.env.example             # Documents CRM_API_TOKEN; real value goes in Vercel env vars only
.gitignore
```
