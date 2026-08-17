# janitorialcleaninghigley.com

Static 43-page microsite for Higley Janitorial Cleaning (East Valley, AZ). No build step,
no framework: plain HTML5 + one shared `styles.css`. Deployed on Vercel, auto-deploys from
`origin/main`.

## Structure

- Every page lives at `<path>/index.html` (clean URLs, trailing slash).
- One shared `styles.css` at the repo root — no CSS framework, no web fonts, no JS libraries.
- `api/lead.js` — Vercel serverless function (Node). Proxies form submissions to the CRM-QM
  `push_lead` endpoint. Holds the CRM Bearer token server-side via `CRM_API_TOKEN` env var —
  never expose this token in client-side code.
- `assets/js/lead-form.js` — shared client script. Handles UTM capture/persistence
  (`sessionStorage`) and submits any `<form data-lead-form>` to `/api/lead` via `fetch`.
- `sitemap.xml` / `robots.txt` — kept in sync manually; update `sitemap.xml` if pages are
  added or removed.

## Hard rules (see `QA.md` for full rationale)

- No outbound links to portfolio/agency domains.
- No street address anywhere in copy, footer, or schema — service-area language only.
- Phone `(866) 958-8773` and email `ops@thequotemasters.com` must stay correct and present
  on every page (header + footer at minimum).
- No testimonials, star ratings, or Review/AggregateRating schema.
- No fabricated prices, policy numbers, insurance figures, or staff details — pricing and
  insurance pages use "contact for quote" / plain-prose language deliberately. Don't invent
  numbers to fill these in.
- No `{{` template tokens should ever ship — grep before considering something done.

## Lead forms

Three forms submit leads: homepage inline form, `/contact/`, `/request-a-quote/`. All three
use `<form data-lead-form>` and are wired via `assets/js/lead-form.js` → `POST /api/lead` →
CRM. If adding a new lead form, mark it `data-lead-form` and it picks up the shared handler
automatically — no per-form JS needed. Keep field `name` attributes aligned with what
`api/lead.js` expects (`name`, `phone`, `email`, `company`/`facility`, `address`, `service`,
`sqft`, `restrooms`, `title`, `message`).

`api/lead.js` hardcodes `industry: 23` (janitorial) per the CRM API doc's example payload,
and sends empty `questions`/`appointments` arrays since the current forms don't collect
question/answer IDs or appointment slot selection.

## Testing posture

No automated test suite exists and none is expected for this project — it's a static
marketing microsite with no CRM testing performed from this environment, per explicit
instruction. Verify changes by reading the rendered HTML / running the site locally
(`python3 -m http.server` or similar), not by writing unit tests.

## Deployment

Connected to Vercel via the GitHub repo; pushing to `main` triggers a deploy. No `vercel.json`
exists (not needed for a plain static + `/api` function setup — Vercel auto-detects both).
`CRM_API_TOKEN` must be set in the Vercel project's environment variables (Production +
Preview) for `/api/lead` to actually reach the CRM — see `HANDSOFF.md` for current status.
