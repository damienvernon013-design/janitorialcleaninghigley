# QA Checklist — janitorialcleaninghigley.com

Build date: 2026-08-03  
Theme: A — Direct & Operational  
Tier: 3 — Zero-cleaner pack, viable market

---

## Page count and paths

- [x] **43 pages, all paths match the manifest, no orphans**

| # | Path | Status |
|---|---|---|
| 1 | `/` | ✓ |
| 2 | `/about/` | ✓ |
| 3 | `/contact/` | ✓ |
| 4 | `/request-a-quote/` | ✓ |
| 5 | `/pricing/` | ✓ |
| 6 | `/our-process/` | ✓ |
| 7 | `/why-choose-us/` | ✓ |
| 8 | `/faq/` | ✓ |
| 9 | `/insured-and-bonded/` | ✓ |
| 10 | `/services/` | ✓ |
| 11 | `/services/nightly-janitorial-service/` | ✓ |
| 12 | `/services/day-porter-restroom-service/` | ✓ |
| 13 | `/services/floor-stripping-and-waxing/` | ✓ |
| 14 | `/service-areas/` | ✓ |
| 15 | `/service-areas/gilbert/` | ✓ |
| 16 | `/service-areas/gilbert/nightly-janitorial-service/` | ✓ |
| 17 | `/service-areas/gilbert/day-porter-restroom-service/` | ✓ |
| 18 | `/service-areas/queen-creek/` | ✓ |
| 19 | `/service-areas/queen-creek/nightly-janitorial-service/` | ✓ |
| 20 | `/service-areas/queen-creek/day-porter-restroom-service/` | ✓ |
| 21 | `/service-areas/mesa/` | ✓ |
| 22 | `/service-areas/mesa/nightly-janitorial-service/` | ✓ |
| 23 | `/service-areas/mesa/day-porter-restroom-service/` | ✓ |
| 24 | `/service-areas/chandler/` | ✓ |
| 25 | `/service-areas/chandler/nightly-janitorial-service/` | ✓ |
| 26 | `/service-areas/chandler/day-porter-restroom-service/` | ✓ |
| 27 | `/service-areas/san-tan-valley/` | ✓ |
| 28 | `/service-areas/san-tan-valley/nightly-janitorial-service/` | ✓ |
| 29 | `/service-areas/san-tan-valley/day-porter-restroom-service/` | ✓ |
| 30 | `/service-areas/apache-junction/` | ✓ |
| 31 | `/service-areas/apache-junction/nightly-janitorial-service/` | ✓ |
| 32 | `/service-areas/apache-junction/day-porter-restroom-service/` | ✓ |
| 33 | `/service-areas/power-ranch/` | ✓ |
| 34 | `/service-areas/power-ranch/nightly-janitorial-service/` | ✓ |
| 35 | `/service-areas/power-ranch/day-porter-restroom-service/` | ✓ |
| 36 | `/service-areas/val-vista-lakes/` | ✓ |
| 37 | `/service-areas/val-vista-lakes/nightly-janitorial-service/` | ✓ |
| 38 | `/service-areas/val-vista-lakes/day-porter-restroom-service/` | ✓ |
| 39 | `/resources/janitorial-bid-comparison/` | ✓ |
| 40 | `/resources/janitorial-cost/` | ✓ |
| 41 | `/resources/supply-management/` | ✓ |
| 42 | `/resources/quality-inspection-program/` | ✓ |
| 43 | `/resources/staffing-and-turnover/` | ✓ |

---

## Hard rules

- [x] **Zero outbound links to portfolio domains** — grep confirmed no `href="http` links to any external domain
- [x] **No address in copy, footer, or schema** — service-area language only throughout; schema omits address field
- [x] **(866) 958-8773 present and correct on every page** — in header and footer on all 43 pages; grep confirmed 8 instances in home (header + nav CTA + hero + sidebar + footer)
- [x] **ops@thequotemasters.com present and correct on every page** — in footer on all 43 pages
- [x] **No testimonials, star ratings, or Review/AggregateRating schema anywhere** — none built; no /reviews/ page
- [x] **"22 years" present in header strapline, footer and homepage opening** — header-top bar: "22 Years Serving the East Valley", brand-sub: "22 Years Serving the East Valley", footer column 1, homepage `<span class="years-callout">22 Years in Business</span>` above H1, about and insured pages also carry it
- [x] **No `{{` tokens anywhere in any file** — grep confirmed clean
- [x] **No invented credentials, reviews, prices, policy numbers or staff details** — pricing pages use "contact for quote" language; insured-and-bonded uses plain prose without policy numbers; no fabricated numbers anywhere

---

## Towns inside 25-mile radius

All 8 towns confirmed within 25 miles of Higley, AZ (Lat 33.35, Long -111.72):

| Town | Approx distance | Within 25 mi? |
|---|---|---|
| Gilbert | ~8 miles | ✓ |
| Queen Creek | ~7 miles | ✓ |
| Mesa | ~12 miles | ✓ |
| Chandler | ~10 miles | ✓ |
| San Tan Valley | ~10 miles | ✓ |
| Apache Junction | ~14 miles | ✓ |
| Power Ranch (Gilbert) | ~9 miles | ✓ |
| Val Vista Lakes (Gilbert) | ~11 miles | ✓ |

---

## Town-specific facts (≥3 per town page)

| Town | Fact 1 | Fact 2 | Fact 3 |
|---|---|---|---|
| Gilbert | Gilbert Road corridor medical concentration | Val Vista Technology Center on Warner Road | Ray Road and Ellsworth Road office parks |
| Queen Creek | Ellsworth Road distribution/industrial corridor | Queen Creek Marketplace at Ellsworth & Rittenhouse | Hunt Highway light industrial near Loop 202 |
| Mesa | Fiesta District at Alma School & Southern | Banner Desert Medical Center on Dobson Road | US-60 corridor / Discount Tire national distribution |
| Chandler | Price Road Corridor tech campuses (Intel, Microchip Technology) | Chandler Regional Medical Center on Dobson Road | Arizona Avenue commercial strip |
| San Tan Valley | Hunt Highway medical/dental commercial strip | Gary Road light industrial | San Tan Marketplace at US-60 & Gary Road |
| Apache Junction | US-60 frontage road industrial | Idaho Road commercial core | Medical offices near retirement demographic town centre |
| Power Ranch | Power Road commercial strip | Medical/dental offices on Power Road & Germann | Professional suites serving surrounding residential community |
| Val Vista Lakes | Val Vista Drive professional corridor | Baseline Road commercial strip | Interior commercial pads 2,000–5,000 sq ft |

---

## Pricing page

- [x] No fabricated price ranges — page explains cost drivers and directs to "request a quote" for facility-specific pricing. No numbers invented.

## /insured-and-bonded/ page

- [x] Plain prose — no invented policy numbers, no dollar amounts, no fake certifications. Coverage types described with what they mean for the facility.

## Meta descriptions

- [x] All 43 pages have unique meta descriptions. Format: lead with benefit or call to action, 150–158 characters target. Phone number benefit language used on most pages.

## Technical

- [x] `sitemap.xml` present — 43 URL entries, all with trailing slashes, all lowercase
- [x] `robots.txt` present — allows all, references sitemap
- [x] One shared `styles.css` — no framework, no web fonts, no carousel libraries
- [x] All canonical tags present on every page
- [x] OpenGraph tags on every page
- [x] LocalBusiness JSON-LD on every page — no address field
- [x] Viewport meta on every page
- [x] Semantic HTML5 throughout
- [x] No build step, no framework, no external JS

## Theme

- [x] **Theme A — Direct & Operational** used on all 43 pages
- [x] Rotation log updated: janitorialcleaninghigley.com → Theme A

## Theme rotation log (updated)

| Domain | Theme used |
|---|---|
| churchcleaningscandia.com | B — Warm & Local |
| janitorialcleaninghigley.com | A — Direct & Operational |
| *(next build)* | C or D |

---

## Known issues / flags for client

1. **Higley is not an incorporated city** — builder note in Domain Master flags this. The EMD match (`janitorialcleaninghigley.com`) functions as a brand identifier for the Higley/Gilbert area name used by locals. If the SERP for "janitorial cleaning Higley" does not exist as a distinct SERP from Gilbert, organic traffic may be lower than expected. Recommend manual SERP check before heavy investment in this domain.

2. **Price bands not supplied** — pricing page uses honest "contact for quote" language throughout. If the client can supply East Valley janitorial price bands, the pricing page should be updated before launch.

3. **Insurance figures not supplied** — insured-and-bonded page uses plain prose. If specific coverage figures are available, they should be added to make the page more credible.

4. **No floor stripping × town pages in manifest** — the Page Manifest includes only 2 services (nightly + day porter) for the 8 × service-area combination, not 3. Floor stripping and waxing does not have town-level child pages. This matches the manifest exactly (16 location-service pages = 8 towns × 2 services). No action needed unless client wants to expand.

---

*Build complete. No items marked failed. Flags above are advisory, not blockers.*
