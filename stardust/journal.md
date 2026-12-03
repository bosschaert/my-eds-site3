# Journal — mizuhobank.co.jp replica

## Extract — 10 selected pages captured live, current-state spec seeded (2026-11-08)

- Flow: replica (hands-off). Scope fixed by `stardust/.labs/site-plan.json`: 10 of 4662 discovered pages.
- `crawl.mjs --pages … --dynamics`: 10/10 captured live (Playwright, real Chrome headless), 0 failures, no bot wall.
  Dynamic surface: 13 same-site data endpoints, header search form on all 10 pages, 0 hydrated.
- Plain curl gets 403 on the CSS; a real browser loads everything — source CSS/media harvested through the browser
  (`stardust/scripts/local/harvest.mjs` → `current/assets/{css,media}`, index in `assets/harvest.json`).
- No webfonts: the site renders system faces (`Arial, "游ゴシック体", YuGothic, …`). Root font-size 62.5%. Source breakpoint 768px.
- Vision check: all 10 ok. Home section titles are not heading elements (headings[] empty) — read them from the HTML.
  A fixed FAQ band overlays help-page screenshots (capture artifact).
- Page types: landing (index), listing (help), static ×5 (direct, laundering, mmc, products, takarakuji),
  program ×2 (mizuhosan, sign-language), unique (dial4.html). Archetype reps: index, help, help-direct, help-mizuhosan, help-dial4-html.
- Cap-probe: help pages 966px content cap; home 1324px; recorded in DESIGN.json extensions.breakpoints.

## Preserve direction — spec promoted verbatim, empty register, dynamics triaged (2026-11-08)

- current/PRODUCT.md, DESIGN.md, DESIGN.json → project root, verbatim (added to .hlxignore so they are not served).
- direction.md: preserve mode, hands-off activation, roster 10/4662, publish decision. Register: empty — pure replica.
- Dynamics: 43 findings on the 5 archetypes; every row dispositioned in stardust/dynamic-features.md (+ plan).
  Martech: GTM ×3 carried into stardust/martech-contract.json, all routes OFF, no CMP on the source;
  scripts/martech.js scaffolded (hooked in scripts/scripts.js).

## Recreate — home archetype gated; canon chrome built (2026-11-08)

- index-proposed.html + canon.css/js (header with full mega-menu + SP menu, footer, floats) + index.css/js.
- Gate: 1440 2.43% Δh 0 · 360 1.98% Δh 0 · content-diff 0🔴 · clip 0 · cap-probe PASS · units PASS. 1 fix round per width.
  Residual: hero carousel rest slide (live autoplay position) — capture-state, autoplay implemented.
- Ratified (hands-off): stardust/replica/accepted.json — 18 Swiper loop-clone aria-label duplicates (granularity parity, #87).
- Retyped help-mizuhosan and help-sign-language as `static`: they share the help column + section__* component system
  with help-direct; one archetype covers them (sibling variance measured at Phase 5). Archetypes left: help (listing),
  help-direct (static), help-dial4-html (unique).
- Instrument note: unit-geometry.mjs live cache ignores viewport width — run with --force between widths.

## source-fidelity-gate — help-direct (static) gated (2026-11-08)

- help-direct-proposed.html + shared help.css/help.js (every section__* class used across the 8 help pages).
- 1440 0.00% Δh 0 · 360 0.00% Δh 0 · content-diff 0🔴/0🟡 · clip 0 · cap-probe PASS · accordion motion parity 9/9.
- Accepted residual (hands-off): SP menu pre-scroll to current section is 6px short of live — only visible with the menu open.
- To do before siblings: harvest icon_qa_a.svg, icon_blank_red.svg through a browser page.

## source-fidelity-gate — help-dial4-html (unique) gated (2026-11-08)

- 1440 0.02% Δh 0 · 360 0.05% Δh 0 · content-diff 0 · clip 0 · cap-probe PASS (11 rows) — first round, no fixes.
- Residual: J-Stream video rebuilt as thumbnail + modal; real playback needs the J-Stream embed at deploy (dynamics row V/T).

## source-fidelity-gate — help hub (listing) gated; recreate closed (2026-11-08)

- help: 1440 0.01% Δh 0 · 360 0.01% Δh 0 · content-diff 0 · clip 0 · cap-probe PASS · motion 10/10.
- Prototype tables (gate-all --stage prototype): 1440 4/4 PASS · 360 4/4 PASS (index 5.14%/3.16% — carousel slide state).
- unit-geometry live cache (stardust/current/measure/<slug>-units.json) is width-blind: clear it before each width's run;
  two concurrent widths poison each other. Run widths sequentially.

## Recreate — four archetypes gated (2026-11-08)

landing index · static help-direct (covers 6 siblings via shared help.css) · listing help · unique help-dial4-html.

## plan (migrate) — archetypes placed in stardust/migrated (2026-11-08)

- `migrate.mjs render --all --canon-css stardust/prototypes/css/canon.css`: index, help, help-dial4-html, help-direct
  rendered. ~755 "broken" links per page = links to pages outside the 10-page scope → repoint to the source at E2.
- modules[] still empty on the 4 archetypes — set with `migrate.mjs modules` before rollout B.
- Static siblings (6) render after the static archetype is live and gated (C-deliver, unit archetype-static).

## A-inventory — 4 archetype rows; siblings join after their render (2026-11-08)

- `inventory.mjs --state` mis-keyed folder pages (/help vs /help/) and duplicated two rows, so the inventory runs on
  the migrated tree only; the 6 static siblings enter coverage when migrate renders them (C-deliver).
- rollout.json: DA aemcoder/d6e3395a, liveHost main--d6e3395a--aemcoder.aem.live.

## B-block — 20 distinct blocks, plan representative-first (2026-11-08)

- blocks.mjs: 20 module blocks / 24 instances; plan.mjs: each block converts once on its archetype, the rest reuse.

## B2-dynamic — inventory re-verified against the migrated tree (2026-11-08)

- dynamics-plan --migrated: 43 rows unchanged; 3 now delivered by the capture pipeline; martech contract unchanged (all off).

## C-deliver — foundation unit (2026-11-08)

- One subagent authored styles/, head.html, favicon, blocks/header + blocks/footer (canon chrome), icons, runtime contract;
  /nav and /footer PUT → preview → published (noindex). lang=ja. Lint ok. Local harness: header 0.00%, footer ≤7% (FAQ float overlap).
- Published-origin shell gate needs a deployed page: it runs inside the first archetype unit (help-direct); freeze after.

## C-deliver — archetype-static unit: help-direct live, foundation frozen (2026-11-08)

- One subagent authored breadcrumb, anchor-links, list-box, accordion, faq-box, phone-panel, faq-band; /help/direct PUT → preview → live.
- Published-origin gate: 1440 0.18% / 360 0.45%, Δh 0, clip 0, content 0; header/footer crop 0.00% both widths (shell gate).
- Residuals: chrome-parity tag/box deltas (em/strong vs span/p), SP-menu 6px scroll offset, PC side "メニュー" tab not built.
- gate-all `--eds-host` needs the scheme (https://…). foundation-freeze.mjs freeze → 13 files.

## render (migrate) — static siblings ×6 forked from help-direct (2026-11-08)

- Variance probe exit 2: content-count/height deltas only; one style variant `accordion note` (mizuhosan, sign-language).
- 6 rendered as sibling tier (A′, --canon-css prototypes/css/canon.css); content-count + content-diff 0🔴/0🟡 on all.
- New section kinds for the cluster encoder: tabs (products), button columns (mmc, takarakuji), steps + official-line +
  table (mizuhosan), table with PC/SP copies + key_pc/key_sp image switch (sign-language).

## C-deliver — archetype-listing unit: /help/ live (2026-11-08)

- Authored category-cards, info-box; reused breadcrumb, anchor-links, accordion, faq-band, faq-box (+ `topics` variant).
- Gate 1440 0.02% / 360 0.13%, Δh 0, clip 0, content 0. One foundation request (h1 spacing on the hub).
- DA path is /help/index (served at /help/); bare /help 404s — D-site redirects must cover it.

## C-deliver — archetype-landing unit: home live (2026-11-08)

- 10 new blocks (hero-carousel, notice-list, segment-cards, app-download, link-menus, promo-banners, article-cards,
  news-tabs, social-links, campaign); footer-variant: top. Both carousels autoplay as on live (restoreAtDelivery met).
- Gate 1440 2.11% / 360 3.57%, Δh 0, clip 0, content 0; presence.json marks carousel slides session-variable.
- Deviation: visually hidden h1 "みずほ銀行" added (source has none; delivery-lint requires one).

## C-deliver — cluster-static unit: 6 help siblings live and gated (2026-11-08)

- laundering, mizuhosan, mmc, products, sign_language, takarakuji: PUT → preview → live (ledger-cluster-static.json).
- Published-origin gate 1440: 2.99–5.37%, clip 0, content 0 → 6/6 PASS; 360 6/6 PASS (worst 8.87% products).
- Gate recorded on each migrate sidecar (published-origin) and coverage set to deployed.

## C-deliver — archetype-unique unit: /help/dial4.html live (2026-11-08)

- 6 new blocks (icon-points, anchor-tiles, video-modal, advisor-cards, case-studies, consultation); reused breadcrumb,
  key-image (+inline), steps (+cards), button-group (+center), accordion (+qa, +open), info-box (+supplement,
  +attention), faq-band (+reserve) — additive variants only. DA path /help/dial4 (PUT → preview → live; 26 media).
- Published-origin gate: 1440 0.79% Δh 8 / 360 7.07% Δh 4, clip 0, content 0, units 0 off → PASS after 1 fix round
  (chapter h2 sp-only `<br>`, h2→h3 gap, reserve band button width). One foundation request (chapter h2 gap).
- Deviations: gate run with `--eds-host` aem.page — this sandbox's egress cache served stale aem.live block CSS
  (origin verified fresh with a cache-buster); unit-geometry's origin cache key ignores width (concurrent 1440/360
  runs read the 360 inventory) — 1440 re-run alone. J-Stream playback not embedded (modal shows the thumbnail).

## C-deliver — gate-all unit: roster 10/10 PASS at 1440 and 360 (2026-11-08)

- First roster run on aem.live: /help/dial4 FAIL (Δh 3576) — six modified block CSS files served stale by an intermediate cache
  in this sandbox (Age ≈ 2850 s, max-age 7200; admin.hlx.page/cache purge returned 200 but the stale copy stayed; aem.page current).
- /help/ and /help/direct failed `units` only: unit-geometry's origin cache (stardust/current/measure/<slug>-units.json) is not
  keyed by width and held 360 measurements. Cleared the cache before each width.
- Re-run with --eds-host aem.page (same published content, current code): 1440 10/10, 360 10/10. Coverage --gate applied for both widths.
- Follow-up for E: re-verify /help/dial4 on aem.live once the stale CSS has expired.

## C-deliver — final unit, phase end (2026-11-08)

- foundation-freeze check: unchanged (13 files); lint clean.
- Two foundation requests (listing h1 rhythm, unique chapter sections) kept as block-scoped overrides — each touches one template.
- C-deliver closed: 10/10 pages live, roster gate 10/10 at both widths.

## D-site — redirects published, served sitemap matches (2026-11-08)

- stardust/redirects.tsv → /redirects.json (19 rows: /index.html, /help, *.html and trailing-slash source paths, sign_language → sign-language); PUT + preview + live; 301s verified.
- Coverage row help-sign-language path corrected to the served /help/sign-language (EDS sanitises `_`; no tool updates a captured row's path).
- assemble --verify-origin aem.live: served 10 = assembled 10; / 200; /nav and /footer carry robots noindex.

## D2-dynamic — parity.json written, replay 8/8 PASS on aem.live (2026-11-08)

- 43 plan rows mapped to 8 features (carousels, floating menu, nav data, vendor search, dial4 video, third-party tags, runtime errors, sign-in decided-out).
- dynamics-check on aem.live: 6 hero slides, 16 news links, vendor search form ×2, video dialog opens/Escape closes, 0 page errors on 4 templates, martech gated (no tag host requested).
- Owner items: J-Stream player embed (video shows captured thumbnail in a dialog), martech contract parts stay disabled until the owner enables them.

## E-full-site — 10/10 verified on aem.live (2026-11-08)

- verify.mjs --base aem.live --all: 10 verified. publicUrl() adds `/` for folder-index sources, so /help/sign-language/ got its own redirect row (sheet 20 rows, republished).
- restoreAtDelivery: home hero carousel advances unpoked (slide 0 → 2 in 9 s, probes/carousel-advance.mjs).
- Environment limit: this sandbox's intermediate cache still serves six pre-dial4 block CSS files from aem.live (Age header); cache-busted fetches and aem.page are current, the roster gate ran on aem.page.

## E2-link-audit — internal links localized, every internal href 200 (2026-11-08)

- localize-links over content/: 27 source-host links → root-relative, 7 normalized; 11 documents re-PUT + preview + live (ledger-e2-links.json), /nav still noindex.
- Every root-relative href GET on aem.live → 200 (10 distinct paths). 702 out-of-plan source targets kept absolute (scope extension, direction.md decision).

## F-optimize — health 90, 0 P1 (2026-11-08)

- optimize.mjs on aem.live, 10 pages: P1 0 · P2 2 (no JSON-LD on index and /help/, the source carries it) · 9 source-parity findings (informational).


## G-aem — JSON-LD carried over, health 100 (2026-11-08)

- autofix-aem: 2 manual (eds-jsonld index, /help/). Source BreadcrumbList JSON-LD added as a `JSON-LD` metadata row (the pipeline renders it as ld+json natively; a scripts.js injector was tried and removed). index + /help/ republished.
- optimize re-run: health 100, open 0 (P2 2 fixed); verify 10/10.


## H-report — report and learnings written (2026-11-08)

- stardust/rollout/report.md: 10/10 verified, 4 templates, gate 10/10 both widths, health 100, parity 8/8; block ledger 20/20 (4 late blocks recorded).
- stardust/learnings.md: 5 entries (unit cache width, stale aem.live CSS, sanitised paths, trailing-slash publicUrl, native JSON-LD).


## I-dashboard — dashboard rendered (2026-11-08)

- stardust/rollout/dashboard/{index.html,data.json}: 10 identified · 10 prototyped · 10 deployed.


## Handoff — complete: 10/10 pages live, gated and verified (2026-11-08)

- migrate → deploy → rollout A–I done; done-check complete, no gaps.
- Owner items: enable martech contract parts; J-Stream player embed for /help/dial4.

