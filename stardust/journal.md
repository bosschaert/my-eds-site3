# Journal — vwfs.ch replica

## replica extract (Phase 1) — 2026-11-26

- Flow: replica — the design is kept (hands-off). Scope fixed by stardust/.labs/site-plan.json: 18 pages.
- crawl.mjs --pages (18/18 live Playwright renders, medium wait 2500 ms, HTTP 200; `index` = / redirects to /de/, duplicate of `de`).
- Page types: landing 4 (index, de, fr, it) · program 7 · form 1 (de-kontakt) · static 6.
- Style census at 1440 + 360 (4 page/width combos timed out: kontakt ×2, impressum@360, kooperationen@1440).
- Header contract: no menus/controls at 1440 or 390 (plain link nav).
- cap-probe: contentMaxWidth 1170 px (module), shell fluid, probeWidth 2560, consistent across archetypes.
- Dynamics reach + detect on de, autoversicherung, kontakt, datenschutz, praemienrechner: 15 findings (Adobe Launch, GTM/GA, Civic Cookie Control, contact form + reCAPTCHA, single-slide slick hero, maps API, fr/it locale trees).
- Martech evidence (spec-martech): Launch 10 rules, 44 data elements; contract drafted all-disabled.
- Capture gaps: fr 14, it 14 first-level targets uncaptured — scope debt (plan is fixed; not migrated).
- Font: Merriweather Sans (Google Fonts, OFL) — 4 woff2 captured. Icons: FontAwesome 4.5 (CDN).
- Module candidates: hero-caption, section-intro-text, brand-logo-strip, image-statement-teaser, icon-tiles, product-teaser-pair, advantages-box, contact-iconlist, download-box, button-row.

## replica preserve-direction (Phase 2) — 2026-11-26

- Full-prep branch: current/PRODUCT.md, DESIGN.md, DESIGN.json promoted verbatim to the root.
- direction.md written (preserve mode, hands-off activation, named assumptions: no first-page-first, fr/it subtrees scope debt, index = de sibling).
- Inconsistency register: empty — pure replica.
- Dynamics triage curated: 7 rows in stardust/dynamic-features.md (2 self, 5 interim/scaffolded-awaiting-owner), decision batch of 3; plan in dynamic-features-plan.md.
- Martech: contract all-disabled (Launch + gtag routes, CMP Civic not in vendor table → consent.cmp null, owner-decision model).
- Publish decision recorded in stardust/eds-conversion-log.md.

## replica recreate — landing archetype `de` (2026-11-26)

- Canon split: stardust/prototypes/canon.css (fonts, tokens, header, side buttons, hero, social strip, footer, module shell) + de.css.
- Gate 1440: pixel 0.00 %, Δh 0, content-diff 0🔴/0🟡, clipped 0, no overflow; 360: same. 3 counted rounds per width. cap-probe PASS (body root).
- Motion: hover colour transitions + 360 hamburger (0.2 s icon / 0.35 s height) — 11/6 matched, none missing.
- --main: 7 `body > div.module-theme:nth-of-type(n)` terms (stardust/.work/replica/de-main.txt). Approved hands-off.

## replica recreate — program archetype `de-autoversicherung` (2026-11-26)

- Gate 1440 + 360: pixel 0.00 %, Δh 0, content-diff 0🔴/0🟡, clipped 0, no overflow; cap-probe PASS. 1 counted round per width.
- Motion: 8/6 matched, none missing — canon hovers + hamburger cover it. Back-port candidates: logo-list + texticon tile rules into canon.

## replica recreate — form archetype `de-kontakt` (2026-11-26)

- Gate 1440: pixel 0.10 %, 360: 0.33 % — both the reCAPTCHA box only (live widget shows Google's "invalid domain for site key" error; same-size blank frame — permanent residual). Δh 0, content-diff 0🔴/0🟡, clipped 0; cap-probe PASS. 1 counted round per width.
- Form UI verbatim (11 fields, selects, Senden); submission not connected (dynamic-features row 2, interim).

## replica recreate — static archetype `de-datenschutz` (2026-11-26)

- Gate 1440 + 360: pixel 0.00 %, Δh 0, content-diff 0🔴/0🟡, clipped 0; cap-probe PASS. visual-diff BLANK RENDER on both sides = justified (tool reads first --main match only, identical both sides).
- Motion: Topics accordion (0.35 s height, one open) rebuilt; added as dynamic-features row 8 (self).

## replica source-fidelity-gate (Phase 4) — 2026-11-26

- gate-all --stage prototype: 4/4 PASS at 1440 and at 360 (units not declared: advisory).
- All four archetypes approved hands-off. Residual: de-kontakt reCAPTCHA box (permanent; live widget errors on site key).

## replica recreate end

## rollout A-inventory — 18 pages inventoried, archetypes-only mode (2026-11-26)

- Setup: rollout scripts copied to `stardust/scripts/rollout/`. `stardust/migrated/` was empty, so the
  4 gated archetypes were rendered first (`migrate.mjs render … --source <slug>=…`). The gated
  prototypes have no `<main>` (strict 2 refusal); encoder inputs were built under
  `stardust/.work/rollout/sources/` (prototypes untouched): content modules wrapped in `<main>`,
  `data-module` ids stamped (hero, text-columns, columns, logolist, teaser-image, texticon,
  accordion, contact-form). No stylesheet uses `body >` selectors, so the wrap is layout-neutral.
- `inventory.mjs --site-url https://www.vwfs.ch/ --state stardust/state.json`: 18 pages, 4 pending
  (de, de-autoversicherung, de-datenschutz, de-kontakt), 14 content-pending.
- Templates 7: the archetypes group under their own slugs (template null), the content-pending
  siblings under their `type` (landing 3, program 6, static 5) with empty block lists. They regroup
  under the archetype templates once `migrate.mjs render` writes sibling sidecars
  (template = archetype slug) and inventory is re-run.
- `rollout.json` site: da.org aemcoder, da.site 0d9f1b56, da.ref main,
  liveHost main--0d9f1b56--aemcoder.aem.live (from `git remote -v`).

## rollout B-block — 8 distinct blocks, representative-first plan (2026-11-26)

- `blocks.mjs`: 8 distinct module blocks (0 chrome/fragment, 0 widget), 15 instances → 8
  conversions. edsBlockName = id: hero×4, text-columns×3, columns×2, logolist×2, teaser-image,
  texticon, accordion, contact-form. Header/footer are not in the sidecars' modules; they are
  C0 foundation work (/nav, /footer documents), not plan steps.
- `plan.mjs` → `stardust/rollout/plan.json`: de converts hero, text-columns, columns, logolist,
  teaser-image; de-autoversicherung converts texticon (reuses hero, logolist, text-columns);
  de-datenschutz converts accordion (reuses hero, text-columns); de-kontakt converts contact-form
  (reuses hero, columns). The 14 content-pending siblings carry no convert/reuse steps yet.
- Open for C: `text-columns` (`.text.-columns` prose) may map to default content plus a section
  style; if so record `update-coverage.mjs --block text-columns --status converted --eds-name
  default-content`.

## rollout B2-dynamic — dynamic-features.md verified, 8/8 rows keep dispositions (2026-11-26)

- Fresh `dynamics-detect.mjs` (run-bg job b2-detect, 48 s, 4 pages, 15 findings) and
  `dynamics-plan.mjs --target-origin https://main--0d9f1b56--aemcoder.aem.page --migrated
  stardust/migrated` (self 3, owner batch 11, delivered 1, host-bound 0/0). Output in
  `stardust/.work/rollout/dynamics-fresh/`.
- Every finding maps to an existing row (mapping table appended to `stardust/dynamic-features.md`
  under "Verification — rollout B2"). No new rows. Listings contract: none.
- For C-deliver: contact-form block ships an interim, non-submitting form (owner: backend and
  reCAPTCHA key). Tags and consent stay off (martech-contract all disabled). hero is a static
  single slide. accordion is a native block (one open at a time, 0.35 s). fr/it subpage links point
  to the source.

## rollout C-deliver — unit foundation (2026-11-26)

- styles/fonts/header/footer blocks, martech.js (all off), /nav /footer (+ fr, it) published (noindex). Published-origin crops: 1440 header 0.00 % footer 0.39 %; 360 0.00/0.00; chrome-parity 0 deltas. Frozen (foundation-freeze.json, 18 files).
- Register entry: hamburger aria-label (a11y semantics; role parity) — owner to confirm.

## rollout C-deliver — unit archetype-landing (2026-11-26)

- `/de/index` delivered + published (live 200). Blocks hero, text-columns, columns, logolist, teaser-image. Gate (preview): 1440 0.05 % Δh 0, 360 1.03 % Δh 1, content 0/0, clipped 0, crops ≤ 0.94 %, chrome parity 0. Rounds: pub1 fail (container margin collapse, logolist row margin, hero/teaser mobile geometry), pub2 pass (hero 360 band 26 %), pub3 pass.
- Lessons for sibling archetypes: every block needs the `.container` clearfix (`::before/::after display: table`) or module margins collapse across sections (−30 px per seam); source `.hero-image` keeps `height: 460px` on mobile; gate `chrome-parity` needs the foundation's region mapping (`--no-defaults --region header=nav.navbar|nav.navbar …footer .footer-legal / .footer-social / nav.sidebar-nav`) — the default run reports ~18 false deltas.

## rollout C-deliver — unit archetype-landing (2026-11-26)

- /de/index delivered + published (aem.live 200). Blocks: hero (focus-left), text-columns (advantages), columns, logolist, teaser-image.
- Published-origin gate: 1440 0.05 % Δh 0; 360 1.03 % (0.57 aligned) Δh 1; content 0/0; clipped 0. 3 rounds per width.
- Register: e-mail javascript:sendEmail → mailto:info@vwfs.ch (DA cannot store javascript: links).

## rollout C-deliver — unit archetype-program (2026-11-26)

- /de/autoversicherung delivered + published (aem.live 200). Blocks: hero, texticon (new), logolist (+heading row), text-columns. 1 counted round per width (pub1 1440 content fail was instrument scope, fixed by presence.json, no code change).
- Published-origin gate: 1440 0.07 % Δh 0; 360 1.12 % (0.50 aligned) Δh 0; content 0/0; clipped 0; crops ≤ 1.84 %; chrome parity 0.
- Lesson: gate-all's content-presence needs `presence.json {main: body}` on this site (origin has no landmarks) — else ~24 false chrome MISSING per page. Foundation request queued: per-page language links.

## rollout C-deliver — unit archetype-form (2026-11-26)

- /de/kontakt delivered + published (aem.live 200). Blocks: hero (focus-lower), columns, contact-form (new; submission disconnected, notice on submit, reCAPTCHA placeholder).
- Published-origin gate: 1440 0.10 % Δh 0; 360 0.33 % Δh 0 (reCAPTCHA residual only); content 1 accepted (e-mail mailto) / 0 🟡; clipped 0; crops 0.00 %; chrome parity 0.
- Lesson: the source's `.row-fluid` never clears — a floated last row overhangs its container and swallows the module's bottom margin from 992 px; a clearfix there costs +30 px at 1440.

## rollout C-deliver — unit archetype-static (2026-11-26)

- /de/datenschutz delivered + published (aem.live 200). Blocks: hero (+focus-lower variant), text-columns, accordion (new; single-open .35 s collapse, parity-probed live vs build).
- Published-origin gate: 1440 0.00 % Δh 0; 360 0.00 % Δh 0; content 0/0; clipped 0; crops 0.00 %; chrome parity 0. 2 rounds at 1440 (pub1 content-diff icon detection), 1 at 360.
- Lesson: content-diff only reads an icon from an icon-class element or an INLINE empty element — a floated classless glyph span computes `display: block` and reads as a dropped icon; give glyph spans an `*-icon` class.

## rollout C-deliver — unit cluster-landing (2026-11-26)

- /fr/ and /it/ delivered + published (siblings of /de/, variance probe 0 deltas, no block change); / and /index.html → /de/ via the DA /redirects sheet (source root 302), no root page.
- Gate (preview, worst sibling): 1440 0.07 % Δh 0; 360 0.63 % aligned Δh 1; content = e-mail register only; crops ≤ 1.08 %; chrome parity 0 after fixing "YouTube" in the fr/it footer documents.
- Request: html lang is "en" site-wide and the header's aria-labels are German on fr/it pages.

## rollout C-deliver — unit cluster-static (2026-11-26)

- 5/5 static siblings (impressum, art-45-vag, verhaltensgrundsaetze, sitemap, kooperationen) rendered A′ from de-datenschutz and published; no new block (text-columns `title-band`/`padded`, download heading row, hero focus-lower).
- Gate 1440 worst 4.64 % / 360 4.54 % (impressum: DA pipeline drops a leading `<br>` and an nbsp-only paragraph, Δh 59 px); others ≤ 0.02 % Δh 0; crops 0.00 %, chrome parity 0.
- Lessons: the pipeline unwraps a lone `<p>` in a block cell to bare text and wraps nested-list item text in `<p>`; re-rendering after `state.mjs advance --to migrated` flips a sibling to branch A — render before advancing.

## rollout C-deliver — unit cluster-program (2026-11-26)

- 6 program siblings rendered (`rendered 6, unchanged 0, refused 0, passthrough 0`) and delivered live; new block `download`; additive variants hero focus-right, logolist quarter/third; texticon multi-row gap; text-columns h3 subheading + empty-module BFC. Archetype re-gated unchanged.
- Gate (preview): 1440 worst 0.10 % Δh 0 (round 2); 360 worst 0.36 % aligned Δh 1 (round 1); crops ≤ 1.55 %; chrome parity 0.
- Lessons: source `.text.-columns` is a column-count box (BFC) — empty text modules are 2 × module gap, not 1; `.texticon-elements` rows carry a 30 px gap; DA drops a paragraph's leading `<br>` unless preceded by `&nbsp;`; DA keeps empty block tables.

## rollout C-deliver — units archetype-program/static/form, clusters, C-final requests (2026-11-26)

- archetype-program /de/autoversicherung 1440 0.07 % / 360 1.12 %; archetype-static /de/datenschutz 0.00 / 0.00; archetype-form /de/kontakt 0.10 / 0.33 (reCAPTCHA residual; form disconnected notice registered).
- clusters: landing (fr, it live; `/` → `/de/` via published /redirects) worst 0.07 / 0.63 aligned; program 6/6 worst 0.10 / 0.36; static 5/5 worst impressum 4.64 / 4.54 (DA drops blank lines, logged); form has no siblings.
- C-final: 3 foundation requests applied once (language alternates via page metadata, lang + localised chrome labels, nested-list margin). The aem.live CDN kept a CORS-keyed (Origin header) variant of scripts.js/header.js cached (max-age 7200) through admin /cache and /code purges — module scripts are fetched with Origin, so the live host serves the old foundation JS until that object expires; preview host verified the fix (fr → lang fr).
- gate-all-1440 (15:21Z) 6 PASS / 12 FAIL — failures trace to the stale live JS (logolist heading row undecorated, −30 px seams, /it/ chrome links); preview numbers from the clusters all pass. Unit recorded `failed`; re-run gate-all-1440 then gate-all-360 once `curl -H 'origin: https://main--0d9f1b56--aemcoder.aem.live' …/<file>.js | md5sum` matches git for every block/script JS (expected after ~16:15Z).

## rollout C-deliver — unit gate-all-360 (2026-11-26)

- gate-all --width 360 on the published origin: 11 PASS + 7 overrides (content MISSING 1 = the javascript:sendEmail link served as mailto, register entry) → 18/18 delivered; pixel-only 18/18, clipped 0, height 0. Worst de-impressum 4.54 % aligned (Δh 59, DA drops blank lines — logged); landing pages 0.57–0.61 % aligned; others ≤ 0.50 %.
- Sidecars presence.json/overrides.json carried from all-1440 (body root; mailto waiver). Next unit: final (C-final, update-coverage --gate).

## rollout C-deliver — unit gate-all-wide (2026-11-26)

- gate-all --wide (2560, report): 18/18 PASS, 0 over threshold; worst de-impressum 4.49 % aligned (same DA blank-line residual); others ≤ 0.04 %. Next: update-coverage --gate at 1440 and 360, then C-deliver end.

## rollout C-deliver end (2026-11-26)

- Units all done: foundation, 4 archetype, 4 cluster, gate-all-1440/360/wide, final. update-coverage --gate at 1440 and 360: 18/18 rows matched, all `deployed` with gate pass. Next phase: D-site (sitemap, redirects, / 200, noindex on chrome docs, assemble --verify-origin).

## rollout D-site (2026-11-26)

- assemble.mjs: 18 expected urls; --verify-origin aem.live: served 17, extra 0, missing `/` only — `/` is the redirects-sheet alias for /de/ (source root 302 → /de/), not a document, so the platform's sitemap correctly omits it. `/` on aem.live/aem.page → 301 → /de/ 200. Chrome: /nav, /footer (de), /fr/nav, /fr/footer, /it/nav, /it/footer live, none in the served sitemap. robots.txt is the platform default.

## rollout D2-dynamic (2026-11-26)

- stardust/dynamics/parity.json written from the 8 B2-verified rows (gtag/launch/consent run as the contract's martech check). dynamics-check --origin aem.live: 14/14 PASS — hero img ×3 pages, form 11 named controls + submit + status notice (interim, backend + reCAPTCHA key = owner), accordion 4 headings, fr/it nav 15 links, no page errors on 6 pages, martech gate: 0 tag hosts requested. D3-multilingual not run: fr/it beyond home are scope debt (row 6 interim).

## rollout E-full-site (2026-11-26)

- First verify: 4 verified / 14 HTTP 404 — the rows' path (source form `/de/x/`, or a folder-index migratedHtml) made verify fetch `/de/x/`, while DA delivers the document `/de/x`. The source's own URLs all end in `/`, so the fix is on the site, not the ledger: 14 rows `/de/x/` → `/de/x` added to stardust/redirects.tsv and the DA `/redirects` sheet (helper stardust/.work/rollout/probes/redirects-sheet.mjs: GET-format-matched PUT, preview 200, live 200). Re-verify: 18/18 verified.

## rollout E2-link-audit (2026-11-26)

- localize-links --check: PASS. 96 hrefs across content/ GET on aem.live (redirects followed): internal all 200. External non-200 are the source's own links, verbatim: audi.ch ×2, partner.volkswagen.ch, linkedin (403 to a bare client), xing company page 404 at the vendor. Uncaptured fr/it subpages and /media PDFs stay absolute on www.vwfs.ch — scope fixed by the site plan, recorded at extract as capture gaps.

## rollout F-optimize (2026-11-26)

- run-1: health 94, P2 duplicate-title de/index + P3 title-length de/index. Root cause: content/de/index.html metadata Title was not verbatim (source `… - Volkswagen Financial Services - VVD Suisse`, authored `… - Volkswagen Financial Services Schweiz AG`); every other page's Title matched its capture (script check over 17 pages). Fixed in content, /de/index re-deployed via deploy-batch (ledger-optimize, published). run-2: health 100, 0 open; 27 source-parity rows informational (no JSON-LD on source, de-sitemap no description, shared source titles).

## rollout G-aem (2026-11-26)

- autofix-aem --dry-run: 0 candidates, nothing applied (optimize had 0 open findings after the title fix).

## rollout H-report (2026-11-26)

- stardust/rollout/report.md written (summary block, parity table, owner decisions); stardust/learnings.md 4 pending entries. Block ledger corrected: texticon, accordion → deployed (8/8).

## rollout I-dashboard (2026-11-26)

- dashboard.mjs: 18 identified · prototyped · deployed · optimised. Runner done-check first said `pages_not_live:1: /de` — EDS 404s `/de` (source 200): redirects `/de`, `/fr`, `/it` → `/x/` added (sheet 19 rows, published). da-library published the block library (coverage copy without the `/` redirect row; proof copied to stardust/rollout/library/published.json). chrome-explore on aem.live/de/ + chrome-compare vs the contract: 0 errors / 0 warnings → stardust/chrome/header-parity.json (published stage). Local done-check keeps 2 structural gaps (redirect root `/`, slash-keyed rows) — learnings entry; the runner's check is clear.

## replica handoff end (2026-11-26)

- Runner done-check `{complete: true, gaps: []}`. 18/18 pages published and verified; 4 archetypes + 3 sibling clusters; redirects sheet 19 rows; martech contract scaffolded with every part disabled (owner turns on). Owner decisions open: contact-form backend + reCAPTCHA key, martech enablement, fr/it subpage scope (stardust/rollout/report.md).
