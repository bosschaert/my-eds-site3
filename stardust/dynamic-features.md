# Dynamic features — www.vwfs.ch

Curated from `stardust/dynamics/dynamic-features.generated-plan.md` (dynamics-detect on de, de-autoversicherung, de-kontakt, de-datenschutz, de-praemienrechner + crawl reach on all 18 pages). Hands-off: every non-`self` row ships its interim tier; each owner decision is a named assumption, never `decided-out`.

## Listings contract
none — no listing blocks, no search, no query index on the 18 planned pages.

## Features
| # | id | feature | class | reach | disposition | target | reproducibility | status | pattern | decision / owner | evidence |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | hero-slick-single | hero "slider" (slick, ONE slide per page) | CR | 14/18 | static-snapshot | content | self | planned | settled-dom-snapshot | none — one slide; ships as a static hero block (unfreeze: an author adds a 2nd slide → carousel variant) | `.js-slick-full` with a single `.slick-slide` on every hero page |
| 2 | contact-form | Kontaktformular (13 fields: Geschlecht, Vorname, Nachname, E-Mail, Telefon, Firma, Strasse, PLZ, Ort, Angebot, Ihre Nachricht; CSRF token) + reCAPTCHA v2 | F | 1/18 | rebuild-native | block | needs-backend | interim | forms | **owner:** production backend (endpoint + field mapping) and reCAPTCHA site key on the new host. Interim: form UI rebuilt verbatim; submission not connected (explicit message), no data captured | `/de/kontakt/` form posts to origin, `__RequestVerificationToken`, google.com/recaptcha iframe |
| 3 | martech-launch | Adobe Launch property (10 rules, 44 data elements, `dataLayer`) | T | 18/18 | embed-passthrough | runtime | needs-business-decision | scaffolded-awaiting-owner | consent-gated-tags | **owner:** enable route in `stardust/martech-contract.json`; rewrite path/selector rules (`martech-handoff.md`) | assets.adobedtm.com |
| 4 | martech-gtag | Google tag / GA4 (G-E1MCDC9FH6) | T | 18/18 | embed-passthrough | runtime | needs-business-decision | scaffolded-awaiting-owner | consent-gated-tags | **owner:** enable route | googletagmanager.com, google-analytics.com |
| 5 | consent-civic | Civic Cookie Control CMP (bluelabel skin from cdn.bronson.vwfs.tools, key from apikeys.civiccomputing.com) | T | 18/18 | embed-passthrough | runtime | needs-business-decision | scaffolded-awaiting-owner | consent-gated-tags | **owner:** CMP is not in the vendor table → `consent.cmp` null, model `owner-decision`; owner confirms whether Launch injects it, else wires it with its API key | cc.cdn.civiccomputing.com, apikeys.civiccomputing.com, cdn.bronson.vwfs.tools |
| 6 | locale-fr-it | fr / it locale trees | I18N | 18/18 | rebuild-native | runtime | needs-business-decision | interim | locale-tree | **owner:** scope of the fr/it trees. Interim: /fr/ and /it/ home pages migrated (in plan); their 14+14 subpages stay on the source (links point there) | hreflang/language switch DE/FR/IT |
| 7 | maps-api-unused | Google Maps JS API loaded site-wide, no map rendered on any planned page | V | 18/18 | static-snapshot | content | self | planned | media-as-url | none — no consumer on the 18 pages; reason "nothing rendered", unfreeze if a page gains a map | maps.googleapis.com script, no map container in any capture |
| 8 | accordion-topics | "Topics" accordion (click heading → panel opens, 0.35 s height transition, one open at a time) | M | static pages (datenschutz) | rebuild-native | block | self | planned | modal-accordion | none | `.panel-group.panel-accordion-elements` on /de/datenschutz/ (motion-observe) |

Dropped as source-platform plumbing (not a feature on the new host): ajax.aspnetcdn.com (jQuery validation for the source form), bowercdn.net (source JS libraries), the source's slick/photoswipe CSS. The empty `iframe` on /de/kontakt/ is reCAPTCHA's helper frame (merged into row 2).

## Decision batch
One message to the owner (hands-off: recorded, interim tiers ship):
1. **Contact form backend** — where should submissions go (endpoint, field mapping) and which reCAPTCHA site key applies to the new host? Until then the form renders but does not submit.
2. **Tags and consent** — enable Adobe Launch, the Google tag and the Civic Cookie Control CMP in `stardust/martech-contract.json` (all scaffolded off; see `stardust/martech-handoff.md`), and rewrite Launch rules that read old paths/selectors.
3. **fr / it trees** — migrate the 28 French/Italian subpages, or keep them on the source.

## Register (decided-out)
| feature | reason | production statement |
|---|---|---|
| — | none (hands-off never writes decided-out) | — |

## Verification — rollout B2 (2026-11-26)
Fresh evidence: `dynamics-detect.mjs --from-state stardust/state.json --reach stardust/current` (4 probed
pages: /, /de/autoversicherung/, /de/kontakt/, /de/impressum/; 15 findings) and `dynamics-plan.mjs
--target-origin https://main--0d9f1b56--aemcoder.aem.page --migrated stardust/migrated` (output in
`stardust/.work/rollout/dynamics-fresh/`). Every fresh finding maps to an existing row or to the
dropped plumbing list; no new rows, no disposition changed; all 8 rows keep their disposition.

| fresh finding | maps to |
|---|---|
| cdn.bronson.vwfs.tools, apikeys.civiccomputing.com, cc.cdn.civiccomputing.com | row 5 consent-civic |
| dataLayer settings object, Adobe Launch | row 3 martech-launch |
| Google Analytics / Ads, Google Tag Manager | row 4 martech-gtag |
| slick client-rendered slot (3/4 pages) | row 1 hero-slick-single |
| form (13 fields, `__RequestVerificationToken`), captcha, iframe without src | row 2 contact-form |
| locale variants fr/it (plan: delivered-by-capture, links to the source) | row 6 locale-fr-it |
| embedded map service | row 7 maps-api-unused |
| ajax.aspnetcdn.com, bowercdn.net | dropped (source-platform plumbing) |

Target probe: 0 first-party API paths recorded, so 0 host-bound. Row 8 (accordion-topics) comes
from motion-observe on /de/datenschutz/ (not in this probe set), and the migrated archetype carries
`.panel-accordion-elements`. Listings contract unchanged: none.
