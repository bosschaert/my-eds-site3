# EDS conversion log

## Publish decision (2026-11-18)

Decision made by the run owner before Phase 5: **publish**. Every delivered page, the redirects sheet and the chrome documents (nav, footer) go live on the aem.live origin (`deploy-batch.mjs` without `--no-publish`, or `POST https://admin.hlx.page/live/…`). Target: org `aemcoder`, repo `7ccb8694`, branch `main` — preview `main--7ccb8694--aemcoder.aem.page`, live `main--7ccb8694--aemcoder.aem.live`.

## Delivered path convention (2026-11-18)

migrate's URL-literal rule writes every page as a folder index (`<slug>/index.html`), and rollout serves a folder index at `/<slug>/` (lib `publicUrl`, done-check). Content therefore mirrors the migrated tree (`content/<slug>/index.html` → DA document `/<slug>/index`, served at `/<slug>/`); the source's slash-less URLs (`/help`, `/carriers` …) are kept answering through the redirects sheet (`/<slug>` → `/<slug>/`). The roster URLs `/blog/` and `/resources/` are the same documents as `/blog` and `/resources` (inventory rows `blog-x`, `resources-x` are aliases delivered by the same document).

## Foundation (C0)

- **Runtime contract**: `stardust/runtime-contract.json` — vanilla EDS, `.block` + `<name>-wrapper`, buttons `a.button.{primary,secondary,accent}` in `p.button-wrapper`, formatted-only buttonization, server-side section metadata.
- **Styles**: `styles/styles.css` carries the canon layer from `stardust/prototypes/canon.css` (tokens `--c-*`, `--font-sans/--font-book`, base reset incl. global border-box + `img {display:block; max-width:100%; height:auto}`, canon `.btn` → `a.button.primary`, `.btn--outline` → `.secondary`, `.btn--md` → `.accent`, EW edit-mode CTA repaint). Shell is fluid (DESIGN caps are module-level): only `.default-content-wrapper` takes `--max-width: 1450px`; blocks own their caps. Section styles (closed set, default content only): `page-title` (dark title band, 1140 cap, h1 22/28 → 46/52) and `legal-text` (1140 column, 16/22 gray, list ramp; the annex 2-cell tables are authored as a nested list and painted as the bordered 700px two-column table — `ol ul ul` / `ol > li:last-child > ul:last-child`).
- **Fonts**: Sequel Sans (400/500/600) + Sequel Sans Book Body are commercial, owner-licensed → NOT rehosted. `styles/fonts.css` loads them from the owner origin `www.dat.com/wp-content/uploads/…` (served with `access-control-allow-origin: *`, as DESIGN.json `extensions.fonts.licensing` says); every stack is `"Sequel Sans", sequel-sans-fallback, …` with metric-matched local fallbacks in styles.css (size-adjust from measured advance widths vs Arial/Liberation Sans: 109.94 % / ascent 89.14 % / descent 18.21 %; book 109.28 / 97.81 / 41.96). Verified on the preview: Sequel Sans 400/500/600 load. Remove path: drop fonts.css faces → fallback renders with matched metrics. Licence for the new origin must be confirmed by the owner before launch. Font Awesome (canon CDN import) replaced by self-hosted FA Free 6.7.2 SVGs in `/icons/` (CC BY 4.0) painted as CSS masks; boilerplate roboto files removed.
- **Favicon**: captured `favicon.png` at the repo root + `<link rel="icon">` in head.html; `favicon.ico` rewritten as an ICO wrapping the same PNG.
- **Header** (`blocks/header`, template-slotted from canon DOM; authored `/nav` = brand / list / tools sections, nested lists = mega columns; `<strong>` link = column-closing head "View All Products" + column rule): fixed dark nav at every scroll position (contract: no hide/morph), in-flow host box 32/64 px with the live padding + 150px side margins; desktop ≥ 768 mega panels on hover + click toggle, Escape closes + returns focus, outside click closes; mobile hamburger drawer with .35s height transition, inline accordion megas; search link opens the search modal (fade .15s, slide .3s, scroll lock, focus in, Close/backdrop/link close; form GETs `https://www.dat.com/?s=` — search backend is a dynamics row). Trigger lookup handles the delivered `li > p > a` shape (#98).
- **Footer** (`blocks/footer`, sections classified by content: h6 columns / social hosts / images = apps + reviews / legal + copyright): desktop single head row via grid + `display: contents` (no cloned heads), social glyphs by host, app + review badges as authored linked images (DA media `media/chrome/`; Capterra SVGs were 70 KB > 40 KB SVG limit → rasterised to 2x PNG).
- **Chrome docs**: `content/nav.html`, `content/footer.html` built from the gated prototype chrome DOM — every label verbatim; in-scope targets root-relative (`/`, `/support`, `/resources`, `/blog`, `/university`, `/carriers`, `/site-map`, `/legal`), the rest absolute `https://www.dat.com/…`; both carry `Robots | noindex`. Published live.
- **Shell page**: `/applicant-privacy-policy/index` → served `/applicant-privacy-policy/`. Decode tier: none needed — D1: both sections are default content (`page-title` heading band, `legal-text` prose/lists) with section-metadata styles; the plan's `page-title` / `legal-text` blocks were not created (davids-model-lint D1 flagged a heading-only block). The source's broken WordPress list markup was normalised (stray lists folded into their preceding item, `<br><br>` → paragraph splits).
- **Local asserts**: qa-gate 9 ok; 2 harness-only fails: (a) broken images = the auth-gated `content.da.live` chrome media in the local nav/footer (render fine on the preview), (b) content cap 1140 vs DESIGN 1450 — this template's source cap is the 1140 module (caps[5]), kept. block-roundtrip: n/a (no blocks on the page).
- **Lint**: `npm run lint` clean (eslint + stylelint + breakpoint-lint wired as `lint:breakpoints`, all mobile-first, 768/1025 switches).
- **Preview self-check** (measure vs live): h1 Δ0 at 1440 and 360; footer height 891 vs 890.5; header host box matched. Open: legal body 155px shorter at 1440 (live's `&nbsp;<br>&nbsp;` blank lines between some items are not expressible in authored lists), 360 +408px (live overflows +849px from nowrap tables; the build wraps).
- **Chrome parity** (`chrome-compare.mjs` contract vs build record `stardust/chrome/header-build.json`, explored on the preview shell page; 3 rounds): fixed — "Services" head as a link, head-only "View all Resources" column at the panel's bottom right, inline chevrons, mobile drawer metrics measured on live (links 12/18 px, padding 8 px 0; Login/Signup 10/14 px, 8 px 24 px — the canon's 16/24 was desktop-only), desktop caret width. Open (9 🔴): open-state crops 2.2–3.0 % at 1440 and 3.0–7.4 % at 390 vs the 2 % bar (glyph texture + 1–3 px offsets); `#searchModal` link "missing" is a page-URL artefact (contract recorded on `/`, build on `/applicant-privacy-policy/`). Warnings: `javascript:void(0)` triggers are `#` (CSP), Products/Solutions/Resources also open on Enter (build only). The explorer's 390 drill-down was flaky once (depth 1); a re-run recorded depth 2.
- **Foundation gate fix (published origin)**: first gate failed on offsets (1440 5.06 %, Δh 155; 360 9.67 %, Δh 408). Recovered the prototype geometry with CSS only, no invented content: live's blank lines → `p + ol` and `ol > li + li` 22 px margins and `li p + p` 22 px (none after a nested list), an annex item holding tables ends on the table's 15 px margin; annex 2-cell tables → nested list painted as the table (multicol balanced cells, one-row table as flex so cells size by content like the auto table layout), on phones nowrap cells on the dark ground with the holding item as the horizontal scroll box. Re-gated (`gate-all --only applicant-privacy-policy`): 1440 0.29 % Δh 1 PASS; 360 aligned 0.41 % (unaligned 0.46 %), 4 offset steps 4 px (bound 104), Δh 0 PASS. The legal body deltas listed above are resolved.


## archetype-program

Archetype `drug-testing` (template `program`, source https://www.dat.com/drug-testing) → `content/drug-testing/index.html` → DA `/drug-testing/index`, served `/drug-testing/` (published). Schema `stardust/eds-schema/drug-testing.json`.

- **Blocks (6, all new, CSS lifted from `stardust/prototypes/drug-testing.css`, BEM `__`/`--` renamed to kebab-case for stylelint)**:
  - `p-hero` — template-slotted (media / title / text / ctas slots). The prototype's `p-stickycta` band (live `#scroll-to-first-section`, opacity 0 at rest, anchor of "LeARN More") is NOT authored: D1 — it repeats the hero's first CTA, so it is a presentational clone (EW4, instrumentation stripped, `aria-hidden`) inserted after the block inside `.p-hero-wrapper`. Scroll-reveal stays unimplemented (captureState: never observed firing on live).
  - `p-spacer` (1px) — no content, not a block: folded into `margin-bottom: 1px` on the band and `margin-top: 1px` on `p-quote`.
  - `p-feature` — variants `text-right` (default) / `text-left` as block classes; template-slotted head/media + reconstructive item list segmented on the item heading (h5). Check icon decorative → `blocks/p-feature/grey-check.png` CSS background.
  - `p-quote` — template-slotted (eyebrow h6 / title / text / CTA); copy line-clamped to 3 like live.
  - `p-faq` — accordion shape (intro row + question | answer rows; flattened fallback on bold paragraphs); question moved into a non-interactive `a.p-faq-q-text` wrapper (prototype role parity, EW7), the row is the `role=button` toggle; FA chevrons → FA 6.7.2 SVG masks in the block folder.
  - `p-tools` — template-slotted; white CTA = authored `<em>` link (`button.secondary` restyled to `.btn--white` inside the block).
  - `p-cards` — reconstructive (segmented on the most frequent heading h4, logo buffered); desktop row = authored cards, phone owl carousel = 10 presentational clones (5 leading / 2 trailing, EW4) + hidden prev/next + dots; restoreAtDelivery: autoplay 5000 ms loop verified on the preview (track advanced -1425 → -1710 px, dot 1 active).
- **davids-model-lint 🟡 justified**: D1 on p-hero / p-quote / p-tools — bespoke compositions needing generated structure (gradient bar + bordered card, split slate/ink ground + white box, sticky band clone); section styles would need the frozen styles.css. D3 on p-faq — intro row has 1 cell, items 2 (Block Collection accordion + head row).
- **Media**: 5 editorial images → DA `media/program/` (hero, two feature photos, two card logos).
- **Local asserts**: block-roundtrip whole page 0 🔴, EW 49/49 editable (p-hero 🟠 EXTRA = the band clone). qa-gate harness-only fails: broken images (auth-gated content.da.live), p-faq unit counter (5 items render; heuristic counts grid kids), content cap at 2560 (prototype sections are full-bleed).
- **Published gate** (`gate-all --only drug-testing`): 1440 aligned 0.31 % (unaligned 1.01 %), Δh 0, clip 0, MISSING/HIDDEN 0 → PASS. 360 aligned 0.46 % (unaligned 2 %), Δh -1, MISSING/HIDDEN 0; clip 1 = p-quote line-clamp, identical on origin (origin probe clipped 1) → `gates/all-360/clip-allow.json` `drug-testing: max 1` with that reason → PASS. 0 fix rounds.

## archetype-landing

Archetype `index` (template `landing`, source https://www.dat.com/) → `content/index.html` → DA `/index`, served at `/`. Live: https://main--7ccb8694--aemcoder.aem.page/ (published to .aem.live).

- **Twins**: the prototype's `is-desk` / `is-mob` twins (`prow` ×3, `about`, personas title) are ONE authored block each with responsive CSS. Where the source itself carries different content per viewport it is authored once per viewport inside the same block: prow slide images (desktop crop | phone crop per slide row — different files, iQ slide 3 even a different picture), about/stats background photos (desktop | phone), awards badges (desktop row of 6 vs a different phone marquee set of 6), promo-bar offer link (desktop vs phone URL, same label). Round-trip/schema run against `stardust/.work/archetype-landing/index-single.html` (the prototype minus the `is-mob` twins) so the single authored block is compared with its one desktop twin; `stardust/eds-schema/index.json` regenerated from it.
- **Decode tiers**: template-slotted — promo-bar, hero-form (copy + callout + panel), intro, about, fineprint; reconstructive — personas (segment on h3, h4 eyebrow buffered), awards badge groups, stats counters, prow slides (one row per slide), partners logos; hero-form fields rebuilt natively from the authored field list (`@ew-exempt` EW5 c — dynamics row 28 `rebuild-native`, interim capture; submit prevented, no endpoint).
- **Default content vs block (D1)**: intro / fineprint / promo-bar / awards are prose-only blocks (davids-model 🟡 D1) because section styles are a closed set in the frozen foundation `styles.css`; blocks carry their scoped CSS instead of a foundation request.
- **Editorial media**: 48 files under DA `media/landing/` (ledger `stardust/deploy/media-ledger.json`); `DAT-Truck-on-road-as-background.avif` converted to webp, `FreightManagement_BestEstimatedROI_Roi-1.svg` (49 KB with embedded raster) rasterised to a 2x PNG. Stats/about backgrounds are authored images painted as object-fit covers (hero/CTA backgrounds are editorial).
- **Links**: targets outside the migration set are authored absolute `https://www.dat.com/…` (localize-links keeps them; `/carriers` localizes once its page ships).
- **Deviations**: callout "Get the Load Board" — source is a cg-button with onclick navigation; authored as an `<em>` link, unwrapped by the block into a `role=button` wrapper (EW6), label uppercase via `::first-line`. Prow tile cover link keeps the captured target, authored as a link inside the tile title (h3) and unwrapped by the block (EW6): outgo tile cover → `https://www.dat.com/one` while its CTA goes to `/factoring`, exactly as on the source (coordinator fix, index re-PUT with --force); its sr-only label is a derived copy of the title (`@ew-exempt`). Callout title and panel title authored as `<p>` (prototype `p[role=heading]`).
- **captureState restored**: carousels autoplay 5000 ms (iQ 6000), 700 ms (iQ desktop 900) transition, infinite loop over stripped/inert clones, desktop dots, phone arrows + hover pause; awards marquee 4000/800 ms; stats count-up on view (2000 ms, aria-hidden overlay, authored value untouched, reduced-motion respected). NOT restored: the Outgo remora form + Turnstile mount (needs-business-decision, dynamics row 28/74) — native static form shipped.
- **Local asserts**: block-roundtrip `--ew` whole page 0 🔴, editable 78/80 (2 exempt); qa-gate 44 ok / 1 fail = the 7 auth-gated chrome media in the harness (render on preview: 0 broken); davids-model PASS (10 🟡: D1 prose blocks, D3 span rows, D4 SVGs verified pure-vector); delivery-lint clean; media-reconcile 48 hosted.
- **Published-origin gate (round 0, no fix round needed)**: 1440 5.43 % Δh 1 PASS (hot bands 2500–3500 = product-row carousel slide state, the documented capture-state residual); 360 aligned 6.79 % (unaligned 6.96 %), 8 steps / 8 px (bound 107), Δh 0 PASS; MISSING/HIDDEN 0, clip 0. crop-compare 1440: header 0.01 %, footer 1.70 %.

## archetype-product

- **Page**: fleet-compliance (live https://www.dat.com/fleet-compliance → /carriers), DA `/fleet-compliance/index`, published.
- **Blocks** (new): phero, tcards, frow, pricing, arow, quote, awards2, ctaband, rescards. Fixed compositions template-slotted (phero, frow, arow, quote, ctaband); repeat groups reconstructive (tcards, pricing plans, awards2, rescards).
- **Behaviours delivered**: pricing slider prev/next (opens on the highlighted plan like live's owl slider — Enhanced on desktop, Pro on phones), plan-feature tooltips on hover, mobile resources carousel.
- **Fix rounds**: 2. Round 1 — hidden slider/compare titles, list margins, card grid, CTA columns. Round 2 — pricing slider start plan at 360 (the content probe's MISSING "dat one pro" heading).
- **Published gate** (`gate-all --only fleet-compliance`): 1440 aligned 4.29 % (unaligned 4.42 %), Δh -1, clip 0, MISSING/HIDDEN 0 → PASS. 360 aligned 4.41 % (unaligned 6.79 %), 20 offset steps 65 px (bound 149), Δh 1, clip 0, MISSING/HIDDEN 0 → PASS. Residual text-layer delta (11–13 %) is the substitute-face rendering already logged on the prototype gate.

## archetype-support

Archetype `help` (template `support`, source https://www.dat.com/help → serves /support) → `content/help/index.html` → DA `/help/index`, served `/help/` (published). Schema `stardust/eds-schema/help.json`.

- **Structure**: ONE section holding the h1 (default content) + the 5 blocks, so the prototype `.s-page` ground (mist + two blue radial glows, 60/10/20 → 60/20/50 padding, 1440 inner cap) is painted once on the section via `main > .section.s-search-container` in `s-search.css` (block-scoped; no section style exists for it in the frozen foundation). The h1 is styled from the same container rule (prototype `.s-title`, 32/36 → 48/56, 700, centred).
- **Blocks (5, all new, CSS lifted from `stardust/prototypes/help.css`, BEM renamed kebab-case)**:
  - `s-search` — template-slotted in authored order: placeholder paragraph (read into the input placeholder, `@ew-exempt`, `<p>` kept hidden), error paragraph (moved into the `role=alert` error slot, shown on an empty submit like live `#search-error`), label paragraph moved into a `role=button` div (EW7). Submit navigates to `https://www.dat.com/search?term=<term>` exactly like the live jQuery handler (site search backend = dynamics rows 36–39, index-backed, pending; interim = source search page). Glyph = `/icons/search.svg` mask.
  - `s-qa` — template-slotted head (stopwatch FA 6.7.2 mask) + reconstructive pill list (each link paragraph = one pill, moved). Desktop 5×250 grid; the card's bottom border/radius dropped so it joins `s-links` like live.
  - `s-links` — head (circle-question mask) + reconstructive items segmented on link-only paragraphs; chevron span appended in the link; desktop 325/345/333/1fr grid.
  - `s-contact` — the prototype `.s-duo`: reconstructive over rows (picture-only row = photo, other rows = card; card content classified: heading, http links → chevron link grid (single link → one-column `is-one`), tel:/mailto: → icon rows, remaining paragraphs → hours label/value pairs; rules generated). Rows split in halves = the 2 desktop columns (card+photo | photo+card); phones dissolve columns (`display: contents`) and reorder card, photo, card, photo like live. D3 🟡 justified (card rows 3 cells: links | hours | contacts; photo rows 1 cell).
  - `s-numbers` — head + reconstructive columns (one row each), nodes classified by content: h6 = person (em = role, gray), tel/mailto paragraph = row, first plain paragraph = head, em paragraph = hours, paragraph before hours = day, else address. Prototype `<span>` time zones/roles authored as `<em>` (painted normal-weight gray).
- External links (non-www.dat.com hosts + PDFs) get `target=_blank rel=noopener` in the blocks, matching the prototype/live.
- **davids-model-lint**: PASS, 🟡 D1 s-search / s-qa (bespoke form + pill card; no section style available in the frozen foundation), 🟡 D3 s-contact (above).
- **Media**: the two live photos are SVG wrappers around 1800×1200 JPEGs (≈900 KB, embedded raster) → extracted JPEGs uploaded to DA `media/support/` (ledger `stardust/deploy/media-ledger.json`); the SVG's 4px rounded rect → `border-radius: 4px`.
- **Links**: `/report-a-bad-player`, `/guides`, `/login` are outside the migration set → authored absolute `https://www.dat.com/…` (localize-links keeps them). localize-links `--check` exits 2 on 3 normalizations in `content/nav.html` / `content/footer.html` (chrome, not this unit's) — left for the main agent.
- **Local asserts**: block-roundtrip `--ew` per block and whole page 0 🔴, EW 64/64 editable (s-search 🟡 EXTRA = the placeholder config text). qa-gate 22 ok / 3 harness-only fails (footer h=0 in the harness; schema unit counter maps every `s-card` section onto s-search). delivery-lint clean, media-reconcile 2 hosted.
- **Published-origin gate (round 0, no fix round)**: 1440 aligned 1.01 % (unaligned 1.58 %), 3 steps / 3 px (bound 32), Δh 1, clip 0, MISSING/HIDDEN 0 → PASS. 360 aligned 1.66 % (unaligned 5.35 %), 6 steps / 8 px (bound 62), Δh -2, clip 0, MISSING/HIDDEN 0 → PASS.
- **Residuals**: live's current-page nav state (Contact white + underlined) not rendered — header is frozen, filed in `foundation-requests.md`. Icons are FA 6.7.2 masks vs live cg-icon shadow-DOM SVGs (prototype advisory IMAGERY GAP, same as the gated prototype).

## archetype-listing

Archetype `blog` (template `listing`, source https://www.dat.com/blog) → `content/blog/index.html` → DA `/blog/index`, served `/blog/` (published). Schema `stardust/eds-schema/blog.json`. Metadata `Template: blog` puts `body.blog` on the page (aem.js `decorateTemplateAndTheme`).

- **Blocks (2, both new, CSS lifted from `stardust/prototypes/blog.css`, BEM renamed kebab-case, rewritten mobile-first for `lint:breakpoints`)**:
  - `blog-top` — template-slotted: title (h1, visually hidden like live's hidden h1) / hero (picture + h2 + `<strong>` CTA) / featured cards (picture + title link paragraph + CTA; one row each) / pills (h3 + ul; label moved into an `<a role=button>`, first active). Rows classified by content (h1 / h2 / list / rest = feature card). Search bar + the hidden sticky twin + filter button are generated UI (`@ew-exempt`: "Search" label, placeholder). FA magnifier → `blocks/blog-top/search.svg` mask.
  - `blist` — reconstructive: filter head (h4 + `<em>` clear action moved into an `a.fbox-clear` + hint), filter groups (h5 + hint + ul of option labels → checkbox + label per li), count paragraph, cards segmented on the most frequent heading (h3) with picture / date / category paragraph (icon + hidden name) buffered and text + CTA closing each card; pager = authored ul (current page = li without link). Card media link derives its href from the title link (aria-hidden, tabindex -1). FA info → `blocks/blist/info.svg` mask.
  - Harness-only fallback in both: aem.js `wrapTextNodes` wraps a cell starting with a bare `<picture>` into one `<p>`; the block expands it (moves, never copies). Content authors pictures inside `<p>` as the pipeline does.
- **captureState delivered**: no active filters → active-filter tags exist hidden (presentational clones of the option labels); mobile filter overlay (hidden clone of the sidebar + "Apply Filter" head) and two date-range pickers present but hidden; custom date box hidden. Filtering/search/pager are UI only (no backend), as in the gated prototype.
- **Page-scoped chrome (canonBackports)**: `body.blog > header` 32px + margin-bottom 15px (desktop) / 25px (phone) and desktop nav current section (3rd item, Resources) white + underlined shipped as scoped overrides in `blocks/blog-top/blog-top.css`; one line filed in `stardust/rollout/foundation-requests.md`. Verified on preview: header h 32, mb 15.
- **Media**: 17 editorial images → DA `media/listing/` (hero, 3 feature charts, 12 card images, category icon SVG 1.7 KB pure vector).
- **Links**: blog article targets are outside the migration set → kept absolute `https://www.dat.com/blog/…` (localize-links: 0 to localize on this page; `--check` exit 2 is the existing site-wide kept-absolute set). Pager `#` hrefs as on the prototype.
- **Local asserts**: block-roundtrip `--ew` whole page 0 🔴, editable 33/33 (blist 🟠/🟡 EXTRA = the hidden overlay / tags / date pickers, which sit outside the prototype's `.blist` section). qa-gate harness-only fails: footer empty in harness, blist unit counter (21 vs 23 schema groups), content cap 2560 (full-bleed sections). Harness geometry vs prototype: every block Δh 0 at 1440 and 360. delivery-lint clean; davids-model PASS (🟡 D4 SVG verified); media-reconcile 17 hosted.
- **Published-origin gate (round 0, no fix round)**: 1440 aligned 2.22 % (unaligned 6.63 %), 3 steps / 36 px (bound 46), Δh -4, clip 0, MISSING/HIDDEN 0 → PASS. 360 aligned 2.72 % (unaligned 7.76 %), 10 steps / 35 px (bound 99), Δh -5, clip 0, MISSING/HIDDEN 0 → PASS.
- **Residuals**: blog sub-site footer/header variant not ported (register R-04, canon chrome renders); search/filters/pager have no backend (static snapshot of page 1, "793 Records Found").

## archetype-form

Archetype `newsletter-signup` (template `form`, source https://www.dat.com/newsletter-signup → redirects off-domain to https://cloud.comms.dat.com/newsletter-signup, the gate origin) → `content/newsletter-signup/index.html` → DA `/newsletter-signup/index`, served `/newsletter-signup/` (published). Schema `stardust/eds-schema/newsletter-signup.json`, generated from `stardust/.work/archetype-form/newsletter-signup-sections.html` (the prototype has no `<section>` elements; the work copy wraps logo bar + title as `section.nl-title` and the columns as `section.nl-form`).

- **Standalone page, no dat.com chrome**: the source is a Marketing Cloud page with its own logo/phone bar, Arial, UA form controls and no dat.com header/footer. Shipped as a scoped override in `blocks/nl-title/nl-title.css` (frozen foundation untouched): `body:has(.nl-title)` paints the page ground (#e9ecf1, #808080 Arial, line-height 1, 2048 max width) and hides `body > header` / `body > footer`. The nav/footer fragments still load (hidden). No foundation request filed: the rule is page-scoped and only this template needs it; C-final may prefer a `template: form` metadata switch that skips chrome loading.
- **Blocks (2, new, CSS lifted from `stardust/prototypes/newsletter-signup.css`, BEM renamed kebab-case)**:
  - `nl-title` — template-slotted: the linked logo paragraph → brand slot, tel: paragraph → phone slot, h1 → title slot (prototype `.nl-header` + `.nl-title`; title font stack kept verbatim, SequelSans-RomanBody never loads on the source either). Logo uploaded to DA `media/form/dat-f-a-logo-light-bg.png`, linked to `/`.
  - `nl-form` — the aside + form. Rows classified by content: aside (paragraphs + link list; reconstructive, one `.nl-aside-text` per paragraph), legend paragraph, field list (nested list = select options, or the email placeholder), option groups (paragraph + list; first = toggle switches, later = checkboxes), consent (label paragraph + legal paragraph with the privacy link), submit label. Form markup is template-slotted from the prototype form, incl. the source's inline spacing text (nbsp runs) so the inline flow wraps like the source. Authored paragraphs are moved (legend, group labels, consent, legal, submit label inside a `<button type=submit>`); labels/options built from the authored lists are `@ew-exempt` (EW5 c, same precedent as hero-form). Lists are consumed (not kept hidden) so content probes see each label once. Delivery unwraps one-paragraph cells to bare text; the block re-wraps such cells in a `<p>` (moved text nodes).
  - UA control metrics restated (13.333px Arial on inputs/select/button) because the foundation sets `font: inherit` on controls; p margins restated (foundation zeroes them).
- **Dynamics row 30 (rebuild-native / block / needs-backend)**: native form, field names and hidden values copied from the owner's existing Marketing Cloud contract (POST `https://cloud.comms.dat.com/newsletter-signup`; email, segment, checkboxname ×4, muhRadio ×5, email_marketing; hidden FID=Standard_LQ, Inquiry=Internet, LeadSource=Website, FURL=…/sales-inquiry-promotion-2, submitted=true). Interim: no endpoint is set, so a valid submit shows a `role=status` "No backend connected" message and nothing is sent; native validation (email + segment required) runs first. Switch-on = page metadata `form-endpoint` (owner sets it once the endpoint is confirmed) → the block posts natively there with the hidden fields. No backend invented. Verified on the live origin: invalid submit blocked, toggle works, valid submit → message, 0 POST requests, 0 page errors.
- **Links**: logo `/`, Freight Talk Blog `/blog/` (localized); privacy policy stays absolute www.dat.com (not in the migration set); social links open in place like the source. Metadata: Title "Email Subscription Center - DAT", authored Description (source has none); source robots INDEX,FOLLOW → no Robots row.
- **davids-model-lint**: PASS, 🟡 D1 nl-title (logo bar + title is a bespoke composition carrying the page-level chrome override; no section style in the frozen foundation).
- **Local asserts**: block-roundtrip `--ew` whole page 0 🔴 (EW 12/15 editable, 3 exempt lists; 🟡 EXTRA "Submit" = the input value on the prototype). qa-gate 12 ok / 4 harness-only fails: header/footer h=0 (intended suppression), units counter (3 aside texts read as units), cap 2048 vs DESIGN 1450 (source body max-width 2048, prototype cap probe PASS at 2560). delivery-lint clean, media-reconcile 1 hosted.
- **Published-origin gate (round 0, no fix round)**: 1440 0.05 %, Δh -2, clip 0, MISSING/HIDDEN 0 → PASS. 360 aligned 0.65 % (unaligned 0.74 %), 1 step / 2 px (bound 14), Δh -2, clip 0, MISSING/HIDDEN 0 → PASS. Measure vs prototype: h1, email input, select, checkboxes Δ0 at both widths; scrollHeight equal.
- **Residuals**: submission pending the owner's endpoint confirmation (set `form-endpoint` metadata); OneTrust banner/logos on the source not reproduced (prototype advisory IMAGERY GAP).

## archetype-unique

Archetype `university` (template `unique`, source https://www.dat.com/university) → `content/university/index.html` → DA `/university/index`, served `/university/` (published). Schema `stardust/eds-schema/university.json` (regenerated from the prototype).

- **Structure**: ONE section holding the two blocks + a metadata section (Title "DAT University - DAT"; Description taken from the live `<meta name="description">` — `_meta.json` had it null).
- **Blocks (2, both new, CSS lifted from `stardust/prototypes/university.css`, BEM renamed kebab-case)**:
  - `uni-hero` — template-slotted: logo slot (first authored picture) | content slot (h1 + intro paragraphs, authored order). Dark #0a0e11 ground + 50 % black overlay as `::before`; mobile `margin-top: -35px` kept (collapses through the wrapper like the prototype).
  - `course-grid` — template-slotted head ("Courses" h2 + gradient rule `::after`) + reconstructive cards segmented on the most frequent heading (h3), image buffered into the next card, CTA = bold link (`a.button.primary`, 240 px like canon `.btn--sm`), other paragraphs = teaser. 1 column on phones, 3-column grid from 767 px. Title rule widths rewritten mobile-first (160 → 200 @345 → 230 @376 → 1100 @767) for breakpoint-lint; same values as the prototype.
- **davids-model-lint**: PASS, 0 🔴 0 🟡. delivery-lint clean (path `/university`). localize-links: nothing to localize on this page (course targets are outside the migration set, kept absolute `https://www.dat.com/…`); `--check` still reports the 5 nav/footer normalizations noted by archetype-support (chrome, not this unit's).
- **Media**: 6 editorial images → DA `media/unique/` (logo + 5 course images); the Trucking-101 `.avif` rasterised to webp (as archetype-landing did). Ledger `stardust/deploy/media-ledger.json`; media-reconcile 6 hosted.
- **Local asserts**: block-roundtrip `--ew` uni-hero 3/3, course-grid 16/16, whole page 19/19 editable, 0 🔴. qa-gate 15 ok / 1 harness-only fail (footer h=0 in the harness, same as other units).
- **Published-origin gate (round 0, no fix round)**: 1440 aligned 0.21 % (unaligned 0.49 %), 2 steps / 2 px (bound 27), Δh 0, clip 0, MISSING/HIDDEN 0 → PASS. 360 aligned 0.24 % (unaligned 0.32 %), 4 steps / 4 px (bound 53), Δh 0, clip 0, MISSING/HIDDEN 0 → PASS.
- **Residuals**: none beyond the prototype's canon search-modal ROLE SWAP (chrome, owner canon). captureState empty (static grid, no motion to restore). No foundation requests.

## cluster-landing

Template `landing`, archetype `index` (content/index.html). Siblings delivered (published):
`/web/index` → https://main--7ccb8694--aemcoder.aem.page/web/ and `/view/index` → https://main--7ccb8694--aemcoder.aem.page/view/.

- **view** (live /view → /, `duplicate-of: index`): content/view/index.html = the archetype's encoding verbatim
  (same blocks, decode tiers, media, metadata). No variant.
- **web** (captured /web → /home-1, page-id 52112): archetype encoding with the sibling's own content — promo
  desktop label "Introducing DAT Outgo, the future of freight factoring", h1 with the blue "Guaranteed." authored
  as `<strong>` (painted `--c-blue`, weight inherited — `.hero-form .hero-form-title h1 strong`), one lede
  paragraph, about without the statement, metadata Description + `Robots: noindex, nofollow` (kept as captured).
- **Variant `hero-form (twins)`** (= _meta variants `hero-form__more--m hero-form__panel-title--m`): the source
  carries per-viewport copies of "learn more" (phone copy ends with ".") and of the panel title (phone copy
  breaks before "DAT Outgo"). Authored once per viewport inside the same block (archetype twin convention);
  with `twins` the second "learn more" / panel title get `-m` classes, shown < 768 px only. Phone metrics
  measured on live home-1: learn-more 16/22 (link 16/24), lede box keeps the last paragraph's 20 px margin.
  Without the class the archetype rendering is unchanged (one learn-more, one panel title).
- **about without statement**: the block flags `no-statement` when no statement paragraph is authored; the empty
  slate band keeps the source's empty-band height (measured home-1: 240 px ≥ 768, 243 px phones) instead of the
  358 px text band. Archetype (statement present) unchanged — re-gated.
- **Decode tiers**: unchanged from archetype-landing (template-slotted + reconstructive). No new blocks.
- **Origin drift**: www.dat.com/web now 301s to `/` (home), not `/home-1` as captured (state.json finalUrl).
  The published gate for `web` was run against the captured target `https://www.dat.com/home-1` with a hand-written
  roster `stardust/.work/cluster-landing/state-web.json` (`--state`), origin reference re-frozen
  (`--recapture-origin`). Against `/web` (= home today) the content probe flags the home h1 + promo link MISSING.
  Owner decision for redirects: either keep /web as the home-1 page (delivered) or redirect /web → /.
- **Local asserts**: block-roundtrip `--ew` whole page 0 🔴 for both (prototype = the migrated sibling minus
  `is-mob` twins, `stardust/.work/cluster-landing/<slug>-single.html`), EW 78/80 (2 exempt); qa-gate 44 ok /
  1 fail (7 auth-gated chrome media in the harness, as the archetype); delivery-lint 0; davids-model PASS
  (10 🟡, as the archetype); media-reconcile 48 hosted; localize-links: nothing to localize in these pages.
- **Fix rounds**: 1 (web) — about empty band height (1440 offset +118 px at y 4543), phone lede/learn-more
  spacing.
- **Published gate**: web 1440 6.55 % Δh 1 PASS; 360 aligned 7.14 % (unaligned 18.17 %), 9 steps / 18 px
  (bound 107), Δh 10 PASS. view 1440 5.43 % Δh 1 PASS; 360 aligned 6.79 %, 8 steps / 8 px, Δh 0 PASS.
  Archetype index re-gated: 1440 5.43 % PASS, 360 6.79 % PASS. MISSING/HIDDEN 0, clip 0 everywhere.

## render support + cluster-support

Template `support`, archetype `help` (live /help → /support). Siblings `contact` (live /contact → /support) and `support` (live /support) resolve to the same document as the archetype.

### Unit 1 — migrate render `support`
- Variance probe (`sibling-variance.mjs https://www.dat.com/help …/contact …/support --probe hero=h1 --probe section=.support-pg-section --probe qbtn=.cgQuickActionBtn --probe search=.search-box --width 1440`): exit 0, 0 of 4 probes vary → `stardust/rollout/units/support-variance.json`. No variants.
- Captures: `contact.json` / `support.json` identical to `help.json` apart from url/fetchedAt; `support` additionally caught the OneTrust consent modal (dropped, logged).
- Structural clone = the archetype prototype `help-proposed.html` (same verbatim content, same title/description as each own capture) → `stardust/.work/migrate/<slug>.html`; `state.mjs advance … --to directed`, then `migrate.mjs render contact support --archetype <s>=help --source <s>=…` → both Path A′, `fidelityTier sibling`, `template`/`archetypeSource` `help`. modules = s-search s-qa s-links s-contact s-numbers; decision `duplicate-of help`.
- content-diff (capture, scripts stripped, vs migrated): nothing-lost 0; looks-same 57 🔴 — finding-for-finding identical to the archetype's own run (help capture vs migrated/help: 57 🔴, the recorded replica residuals: cg-button → `<a>` role swaps, hidden breakpoint-copy CTAs, h6 tokenisation). Logged as `contentDeviations[]` on both sidecars; gates variance-probe, content-fidelity, content-count recorded.
- `state.mjs advance … --to migrated` (migratedPath = stardust/migrated/<slug>/index.html).

### Unit 2 — cluster-support
- Encoder: content/contact/index.html and content/support/index.html = the archetype's content page verbatim (same blocks, same decode tiers; no new blocks, no variants, no block code changes → archetype not re-gated).
- Chain: delivery-lint 0/0/0; media-reconcile 2 hosted (DA `media/support/`); davids-model-lint PASS with the archetype's 🟡 D1 s-search / s-qa, 🟡 D3 s-contact (justified in archetype-support.log.md); sanitise unchanged; block-roundtrip `--ew` vs help prototype 0 🔴, EW 64/64 per page. localize-links: no change in these pages (the dry-run's pending normalisations are in nav/footer/drug-testing/fleet-compliance — not this unit's).
- Deploy (publish) `cluster-support.paths` → 2 OK; `/contact/index.plain.html`, `/support/index.plain.html` 200 on .page and .live, one h1, 0 about:error; coverage → deployed.
- Published-origin gate, round 0 (no fix rounds):
  - contact 1440 aligned 1.01 % (unaligned 1.58 %), 3 steps / 3 px (bound 32), Δh 1, clip 0, MISSING/HIDDEN 0 → PASS; 360 aligned 1.66 % (5.35 %), 6 steps / 8 px (bound 62), Δh -2, clip 0 → PASS.
  - support identical numbers → PASS both widths.
- Residuals: the archetype's (header current-page state, FA vs cg-icon imagery). foundation-freeze: unchanged.

## cluster-static

Template `static`, archetype `applicant-privacy-policy` (default content: `page-title` + `legal-text`
section styles). Siblings rendered A' (unit `static`, clones built by
`stardust/.work/cluster-static/build_clones.py`) and delivered (published) at
`/legal/`, `/api-integration/`, `/site-map/`, `/blog-category/` (paths `cluster-static.paths`).

- **Variance** (`static-variance.json`, exit 2): every sibling differs from the archetype. The archetype has
  no blocks and its section styles live in the frozen foundation, so each composition delta became a block:
  - `page-intro` (new) — template-slotted: band slot = first heading, body slot = everything else (authored
    order, nodes moved, re-entrant). Default = api-integration (live nested inner section: 166 px band,
    16 px inset inside the 1140 container, 144 px above/below the copy; phone band pulled up under the
    header, copy line-height 18). Variant `compact` = legal (desktop identical to the archetype band/column;
    phone h1 28.832/52 at 10 px, 80 px spacers, copy line-height 20 with 20 px `<br><br>` gaps).
  - `link-index` (new) — template-slotted: heading slot = first heading, list slot = the rest. Default =
    site-map (grey 46/52 title, 105 top items with #ddd rules, 14/21 links, top level weight 500, nested
    lists 16/12 px indent). A further authored list (its own row) = collapsed groups: live hides the
    sub-lists of News Releases / In The News / Blogs (`li#*_sec ul.children {display:none}`, 446 links) —
    kept in the document, not displayed. Variant `terms` = blog-category (h3-sized grey title over the
    taxonomy term list, which is empty on the source and stays empty).
- **Deviations** (on the sidecars): blog-category h3 "Category" authored as the page h1 (delivery contract:
  exactly one h1; painted as the h3); legal `<br><br>` entries → four paragraphs (archetype convention);
  legal's relative links to non-migrated pages authored absolute `https://www.dat.com/…`; site-map links
  localized to 16 delivered pages, the rest stay absolute (honest boundary).
- **Footer override**: live api-integration's phone footer is looser (+216 px at 360). Shipped scoped in
  `page-intro.css` (`body:has(.page-intro:not(.compact)) footer …`, phone only); foundation request filed.
- **Local asserts**: content-diff capture vs render 0 🔴 / 0 🟡 (all 4); block-roundtrip `--ew` 0 🔴
  (page-intro 6/6 + 5/5, link-index 3/3 + 1/1 editable); delivery-lint 0; davids-model PASS (1 🟡 D1
  advisory each: bespoke template-slotted components); no media; qa-gate not run (no eds-schema for these
  pages — the published gate is the counting number).
- **Fix rounds**: 2 — (1) site-map 1440 Δh −9890 (collapsed groups) → collapsed row; (2) 360: legal offsets
  (11 steps 60 px) → page-intro compact; api-integration Δh 216 (footer) → scoped footer override.
- **Published gate** (final): 1440 — legal 0.84 % Δh −6, api-integration 0.33 % Δh 0, site-map 0.30 % Δh 0,
  blog-category 0.57 % Δh 0; 360 — legal 0.50 % Δh 0, api-integration 0.42 % Δh 0, site-map 2.04 % Δh 216
  (1.3 %; live site-map's phone footer is the same looser footer, not overridden), blog-category 0.66 % Δh 0.
  Clip 0, MISSING/HIDDEN 0 everywhere → 4/4 PASS. Archetype untouched (no archetype file changed; the footer
  override only matches pages carrying a non-compact page-intro), not re-gated.

## cluster-program

Template `program`, archetype `drug-testing` (blocks p-hero, p-feature, p-cards, p-tools, p-quote, p-faq).
Siblings rendered A' and delivered (published) at `/industry-trends/`, `/dat-carrier-select/`
(paths `cluster-program.paths`, ledger `stardust/deploy/ledger-cluster-program.json`: put/preview/live 200).

- **Encoding**: both siblings reuse the archetype's block tables and decode tiers.
  - dat-carrier-select: archetype blocks only (p-hero, p-feature text-left/text-right, p-cards, p-tools,
    p-quote, p-faq); no variants.
  - industry-trends: `_meta.json` variants → block variant classes, scoped in the block's own files
    without changing the archetype rendering: `p-feature.photo`, `p-feature.report` (+ `tight-top`
    modifier on a text-right feature), `p-band.desk-only`. New modules → new blocks in the same
    conventions: `p-band` (stat band), `p-testimonial` (quote card), `p-awards` (award logos row).
- **Deviations** (sidecars): xl-only duplicate device renditions dropped (both pages); empty `<p>` leads
  dropped; dat-carrier-select sections hidden at every breakpoint on live (benchmark band, analytics
  feature, testimonial, signal-report feature) omitted.
- **Coverage**: both pages `deployed` (update-coverage). The new blocks p-band / p-testimonial / p-awards
  are not in the coverage block catalogue (`update-coverage --block` → "no block"); not added by hand.
- **Fix rounds**: 3 (cap) — 1440: industry-trends offsets 281 px / Δh −279 → p-hero 79vh floor, p-feature
  report/photo spacing, text-right centring; 360: industry-trends offsets 182 → 156 px (bound 113) →
  testimonial letter-spacing + phone bottom spacing, report list spacing, photo anchored top;
  dat-carrier-select 360 14.56 % / Δh 72 → passed after the p-feature fixes (clip 1 = p-quote line-clamp,
  identical on origin, allowed in `gates/all-360/clip-allow.json`).
- **Published gate** (final, `gate-all --only industry-trends,dat-carrier-select,drug-testing`, concurrency 1):
  1440 — industry-trends aligned 1.21 % (unaligned 5.19 %) Δh −4, dat-carrier-select 2.38 % (5.25 %)
  Δh 42 (0.8 %, 42 px offset inside the 55 px bound), drug-testing 0.46 % (1.19 %) Δh 0;
  360 — industry-trends 0.47 % (2.3 %) Δh 2, dat-carrier-select 0.7 % (2.56 %) Δh 0 clip 1 (allow 1),
  drug-testing 0.46 % (2 %) Δh −1 clip 1 (allow 1). MISSING/HIDDEN 0 everywhere → 2/2 PASS; archetype
  re-gated (p-feature changed) and still PASS.
- Lint clean; `foundation-freeze check` → foundation unchanged; no foundation requests filed.

## render listing + cluster-listing

Template `listing`, archetype `blog` (live /blog). Sibling `resources` (live /resources, the WordPress
resource-library sub-site) plus the inventory alias row `blog-x` (`/blog/`, same source URL and
capture as `blog`; eds-conversion-log.md § path convention: aliases are delivered by the same document).

### Unit 1 — migrate render `listing`
- Variance probe (`sibling-variance.mjs https://www.dat.com/blog https://www.dat.com/resources --probe
  search=.search-box --probe pills=.sogment --probe filter=.advance-box --probe card=.reefer-box --probe
  date=.reefer-date --width 1440`): exit 2 → `stardust/rollout/units/listing-variance.json`. Resources
  differs in the top band (visible 75px h1, search above a 3-up featured-resource carousel, no hero,
  "Segment:" pills) and the listing (h4 700, 4 filter groups 3/14/2/17, capitalised card titles,
  card 543 vs 531, 37 boxed pager pages). Variants: `blog-top resources`, `blist resources`.
- Structural clone: blog prototype chrome + resources content extracted verbatim from the hydrated
  capture `stardust/current/pages/resources.html` (9 unique carousel items in stage order, filter
  groups, count, 12 cards, pager) → `stardust/.work/migrate/resources.html`; `state.mjs advance
  --to directed`, `migrate.mjs render resources --archetype resources=blog --source …` → Path A′,
  fidelityTier sibling, template/archetypeSource `blog`; modules blog-top blist.
- content-diff (capture scripts stripped, its two sections wrapped in `<main>`, root-relative
  /resources links absolutised — harness normalisation only) vs migrated: looks-same 0 · nothing-lost 0
  with 47 owner-accepted findings (`stardust/.work/migrate/accepted-resources.json`: owl-carousel
  clone duplicates, hidden duplicate f1 segment tags, sort dropdown, canon chrome). 5 contentDeviations
  logged (carousel clones, sort dropdown, hidden duplicate tags/overlay hint variants, lazyload
  placeholder icon → category icon, relative → absolute resource links). Gates variance-probe,
  content-count, content-fidelity; `state.mjs advance resources --to migrated`.

### Unit 2 — cluster-listing
- Encoder: the archetype's blocks and decode tiers. `blog-top resources`: title visible, card rows
  (picture / date / category icon+name / h3 link / text / CTA, classified by content) become a paged
  loop carousel (`rcar`, 3 / 2 / 1 per view from `--per-view`, arrows; live owl config items 3, loop,
  nav, no autoplay) after the search bar; blog path untouched (branch on the variant class).
  `blist resources`: CSS only (h4 700, title min-height 90 + capitalize, count row 46 / 88 px,
  boxed pager with current page blue). New file `blocks/blog-top/chevron.svg` (FA chevron, mask).
- Page-scoped chrome: the resource-library header is 59 px at both widths (canon 64 / 32) →
  `body:has(.blog-top.resources) > header` margin override in blog-top.css; one line filed in
  stardust/rollout/foundation-requests.md.
- Media: 24 new images → DA `media/listing/` (9 carousel, 12 cards, whitepaper/pdf/infographic SVG
  icons, pure vector); startup-guide icon reused from the archetype. The AVIF hero converts fine.
- Chain: localize-links dry-run — nothing to localise in this page (resource detail links stay
  absolute: outside the migration set); delivery-lint 0/0/0; media-reconcile 25 hosted; davids-model
  PASS (🟡 D4 SVGs verified pure vector); sanitise encoded 5 chars; block-roundtrip `--ew` vs the
  migrated clone 0 🔴, EW 125/125 (blist EXTRA = hidden overlay outside the clone section, as on the
  archetype); archetype blog round-trip re-run: 0 🔴, EW 85/85. lint clean.
- Deploy (publish) `cluster-listing.paths` → `/resources/index` OK; .plain.html 200 on .page and .live,
  one h1, 0 about:error, 42 imgs. blog-x: `/blog/` and `/blog/index.plain.html` 200 on .page and
  .live (the archetype's published document) → coverage deployed with url …aem.page/blog/.
- Published-origin gate:
  - round 0 @1440: resources FAIL on offsets only (aligned 2.76 %, 3 steps / 74 px > bound 47: −5 at
    the band top, −54 at the listing, −15 footer; Δh 74). blog-x PASS 2.22 % (unaligned 6.63 %),
    3 steps / 36 px (bound 46), Δh −4.
  - round 1 fixes (measure.mjs live vs EDS): the search's 10 px top margin collapsed into the h1's
    60 px (live keeps them apart: separate grid column) → h1 margin-bottom 70; count row 46 px with no
    −30 pull-up (88 px on phones); pill padding 10/35/12; scoped header box 59 px.
  - resources 1440 1.06 % (no alignment needed), Δh 15, clip 0, MISSING/HIDDEN 0 → PASS;
    360 aligned 1.16 % (unaligned 1.68 %), 11 steps / 30 px (bound 103), Δh −22, clip 0 → PASS.
  - blog-top / blist touched → archetype re-gated: blog (and blog-x, same document) 1440 aligned
    2.22 % (6.63 %), 3 steps / 36 px (bound 46), Δh −4 → PASS; 360 aligned 2.72 % (7.76 %),
    10 steps / 35 px (bound 99), Δh −5 → PASS — unchanged from the archetype's numbers.
- Sidecar gates: variance-probe, content-count, content-fidelity, pixel-gate-1440, pixel-gate-360,
  delivery-lint, media-reconcile.
- Residuals: carousel/filters/sort/pager are UI only (no backend, static page-1 snapshot "443 Records
  Found"); canon chrome (footer −15 px step shared with the archetype); hidden overlay hints are the
  sidebar's (live overlay words them slightly differently). foundation-freeze: `foundation unchanged`.

## cluster-product

Template `product`, archetype `fleet-compliance` (live /fleet-compliance → /carriers). Six siblings rendered A'
(unit `product`, verdict in `product-render.verdict`) and delivered (published) at `/carrier-tms/`,
`/vehicle-titling/`, `/carriers/`, `/power/`, `/pricing/`, `/dat-one-app/` (paths `cluster-product.paths`).

- **Near-clones** (carrier-tms, vehicle-titling, carriers — all redirect to /carriers, the archetype's final
  URL; variance 0 findings): the archetype encoding verbatim (phero, tcards, frow, pricing, arow, quote, awards2,
  ctaband, rescards), own capture metadata, links localized (/carriers/, /support/, /resources/).
- **Redirect duplicates with their own composition**: power + pricing (→ /load-boards, `pricing` = same document,
  `#pricing` anchor) and dat-one-app (→ /mobile-app). Variance differs on all 5 probes → new blocks (commit
  5bb7055, finished here), not archetype variants:
  - `lbhero` (template-slotted backdrop / copy), `tcards` variants `lb` / `flip` (CSS only), `bigtext`,
    `statband`, `qband`, `ctabox` (+`gradient`) — authored nodes styled in place.
  - `lbrow` — template-slotted copy column (title, intro, h5 items → check list, h6 price, button links, app
    badges) + media row (one or more cells: first image = column photo, second = device screen). Variants
    `carrier` / `broker` / `shipper` / `app` / `dark` / `media-left` (layout, colour), `single` (inline phone
    photo in the source's 630 × 739 box) and `unlock` (first row = centred head; table image bleeds to the
    viewport edge, 620 px at 1440). The JS was empty in 5bb7055 — written in this unit.
  - `reviews` — reconstructive (one card per row; awards strip row). Collapse (READ MORE / HIDE) only for titled
    reviews or untitled ones > 300 chars (the source's `add-read-more` set); variant `more-<n>` = collapse length
    (dat-one-app: `more-131`); variant `delay-<n>` = the source swiper cadence (power/pricing: `delay-8` → first
    step at 8 s, then every 10 s, opens on the first card).
  - `plans` — reconstructive keyed rows (Tab / Card / Compare / Table / Plan / Feature / Shipper); desktop
    comparison table per source cell metrics (corner spans name + price rows, names 23/34.5 600, price
    10/10/35, CTA 0/10/10, ribbon row an empty 60 px spacer; title kept, painted transparent); cell rules raised
    to `.plans .plans-table …` (the generic `:is(th, td)` rule had overridden them).
  - `learnmore` (audience groups following the plans tab; label cell `@ew-exempt` config key), `svccards`,
    `vhero` (video poster → modal).
- **Archetype block touched**: `pricing.js` — the slider re-syncs its start plan through a ResizeObserver once
  the block CSS resolves `--n` (CSS and JS load in parallel; carriers/carrier-tms intermittently opened one plan
  right, h2 "dat one enhanced" HIDDEN). Archetype re-gated: 1440 4.29 % PASS, 360 4.41 % PASS.
- **Content fixes**: the previous encoder dropped the last swiper slide (power/pricing "Andrew P.", dat-one-app
  "Rosetta Funchess") — restored; dat-one-app keeps the source's visible alt-text line ("Four star rating icon …")
  as a review paragraph (deviation on the sidecar).
- **Local asserts**: content-diff capture vs render 0 🔴 / 0 🟡 (near-clones plain; power/pricing/dat-one-app
  with the owner-accepted list `stardust/.work/cluster-product/accepted-render.json`: swiper duplicates,
  per-viewport plan copies, JS controls, block-table labels — every distinct source body text verified present
  by `chkbody.cjs`); block-roundtrip `--ew` 0 structural 🔴 on power (481/564 editable, 83 exempt) and
  dat-one-app (75/75); delivery-lint 0; davids-model PASS (7–15 🟡); media-reconcile all hosted.
- **Session variance**: `presence.json` (1440 + 360) marks the power/pricing review carousel
  (`.elementor-widget-testimonial-carousel=.reviews-viewport`) session-variable — the visible 3 of 23 reviewers
  depend on probe timing (autoplay), all 23 are authored and served.
- **Fix rounds**: power/pricing 4 at 1440 (lbrow JS; plans/lbrow CSS; reviews/plans spacing; round-4 = fix of
  a round-3 regression — collapse rule enlarged two cards to 353 px), dat-one-app 3, carriers 1 (pricing.js).
  Cap reached — 360 not fixed.
- **Published gate (final)**: 1440 — carrier-tms 4.52 % Δh −1, vehicle-titling 4.52 % Δh −1, carriers 4.29 %
  Δh −1, dat-one-app 3.66 % (4 px offsets) Δh −2, power 4.98 % (50 px / bound 98) Δh 4, pricing 4.98 % Δh 4 →
  6/6 PASS. 360 — carrier-tms / vehicle-titling / carriers 4.41 % (65 px / bound 149) Δh 1 PASS; dat-one-app
  FAIL offsets 167 px > 70 (8.24 %, Δh 37; largest steps −91 at y 2702, +28 at 1660, +22 at 3065);
  power/pricing FAIL 12.89 % > 10 %, Δh 286 (largest steps −75 / −67 / −96 px between y 8625 and 9215, −29 at
  2834; not diagnosed further). MISSING/HIDDEN 0, clip 0 everywhere.

## final — foundation requests

C-final applied 4 of the 8 queued lines in `stardust/rollout/foundation-requests.md`. The other 4 stay as scoped overrides by decision. Every line now ends with its verdict.

- **Boldbody face** (archetype-program): `'Sequel Sans Boldbody'` 500 is declared once in `styles/fonts.css`, loaded from the owner origin `www.dat.com/wp-content/themes/dat/…` and never rehosted. The duplicate `@font-face` rules are gone from p-feature, p-quote, frow and quote; their `font-family` usage is unchanged.
- **Current-page nav state** (archetype-support): `blocks/header/header.js` `markCurrent()` gives `.is-current` to the top-level item whose own link, or any link in its menu, matches the current path (trailing slash ignored). It also sets `aria-current="page"` on the top-level link when that link is itself the current page. This mirrors live `.current-menu-item` / `.current-menu-ancestor`. CSS: white, `underline 2px`, `text-underline-offset: 9px` at every width, as measured on live `/support` (1440 and 360) and `/blog`. Delivered `/support/` gives Contact at x 902 w 78 and `/blog/` gives Resources at x 729 w 124, both the same as live. The `body.blog` nth-child(3) rule in `blog-top.css` was removed because the generic marking puts the same state on the same element with the live underline metrics. That rule had no thickness or offset, so the old version was less faithful. Side effect: `/resources/` and `/carriers/` now also mark their section (Resources / Solutions), as the live WP menu does.
- **Localized links** (archetype-support): `localize-links --source-host www.dat.com --content content` normalized folder-index hrefs to a trailing `/` in nav (11) and footer (8). It also localized 8 absolute links that now resolve in 6 pages (index, drug-testing, fleet-compliance, site-map, view, web). `--check` is clean. Re-PUT and published with `--force` via `final.paths` / `ledger-final.json`: 8/8 OK. Nav and footer return `X-Robots-Tag: noindex` (their `Robots | noindex` metadata row is present).
- **Header contract** (foundation): ran chrome-explore on the delivered `/`, then chrome-compare against the live `/` contract into `stardust/chrome/header-parity.json`. Result: 9 errors, 17 warnings, 0 decided. Residuals:
  - 8 open-state crops at 2.2–7.4 % against a 2 % bar. These are panel texture and close-glyph rendering. The source modal's computed values in the hidden state match what already passes at 1440, so there was no clear, cheap fix and no fix round was spent.
  - 1 `panel-content` mismatch: the build's search link carries the accessible name "Search", while the source link is icon-only and unnamed. Kept as an a11y improvement.
  - Warnings are motion and void-href differences.
  - Only the site owner can clear these in `header-decisions.json`.
- **Re-gate** (published origin, concurrency 1): 6/6 PASS at both widths, with numbers unchanged from the prior runs.
  - 1440: index 5.43, drug-testing 0.46, help 1.01, blog 2.22, fleet-compliance 4.29, applicant-privacy-policy 0.29.
  - 360: 6.79 / 0.46 / 1.66 / 2.72 / 4.41 / 0.41.
  - Drug-testing at 1440 (0.46 against the brief's 0.31) is byte-identical (textPct 6.16, steps y 1326 / 4575) to the cluster-program runs at 22:37 and 23:14, which came before this unit, so it is not a regression.
- Foundation re-frozen (`foundation-freeze.mjs freeze`).

## D-site — redirects sheet, sitemap, root (2026-11-19)
- **Redirects sheet** `/redirects.json` (DA sheet, columns Source / Destination) built from `stardust/redirects.tsv`: 24 rows, every slash-less source path `/<slug>` → its delivered folder document `/<slug>/` (pages are delivered as `/<slug>/index`). PUT 201, previewed and published live; `curl -sIL` on `/drug-testing`, `/blog`, `/web`, `/resources` → 301 → 200 on aem.live. No `/` row: the source root serves a page, delivered as the root `index` document; `/` answers 200 on aem.page and aem.live.
- **Sitemap**: served 24 = assembled 25 minus `/web`. Named decision: `/web` carries `Robots | noindex, nofollow` verbatim from its captured source page (`stardust/current/pages/web.html` has `<meta name="robots" content="noindex, nofollow">`), so the platform leaves it out of the served sitemap exactly as the source keeps it out of search. Kept as captured (content preservation); lifting it is the owner's call. Chrome documents (`/nav`, `/footer`) carry `Robots | noindex` and are absent from the served sitemap.

## E / E2 — out-of-scope internal links repointed (2026-11-19)
Named decision (scope extension → repoint): `/load-boards#pricing` (dat-one-app ×2), `/create-free-account` and `/products` (power, pricing) are not among the 25 planned pages; repointed to `https://www.dat.com/<path>` (each answers 200 on the source) and the three pages re-published live.
