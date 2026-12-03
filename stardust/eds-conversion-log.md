# EDS conversion log

- 2026-11-08T19:21:30Z — Publish decision: **publish** (made by the site owner before the run). Every delivered page, the redirects
  sheet and the chrome documents (nav, footer and locale variants) go live on the aem.live origin
  (deploy-batch.mjs without --no-publish, or POST https://admin.hlx.page/live/…).

## help (/help) — archetype-listing

- Sections: breadcrumb (reused `breadcrumb`, template-slotted); main — h1 + `faq-box topics`
  (reused, new additive variant, reconstructive), h2 + `anchor-links` (reused), 11 ×
  `category-cards` (new, reconstructive: heading row + one row per link card, EW6 unwrap),
  `accordion` (reused); closing — `faq-box` (reused; lead + tertiary button via `<em>` link),
  `info-box` (new, template-slotted `.section__box`), `faq-band` (reused, unchanged).
- faq-box.css gained additive rules only (`.topics` variant, `.faq-box-content` p/button);
  /help/direct carries neither.
- Heading icons: 10 pure-vector SVG + `icon_lottery_whale.png` (the source SVG embeds a
  raster; rasterized at 2x) under media/help/.
- Links stay absolute to www.mizuhobank.co.jp (same convention as /help/direct; the targets
  are not migrated yet).
- qa-gate on the harness: 2 FAIL are harness artifacts — footer fragment not served
  locally; the schema's 12×H2 repeat maps by order onto the breadcrumb block (the repeat is
  split over 11 category-cards instances). block-roundtrip --ew: 0 structural, EW 57/57.
- davids-model-lint: 0 red; D3 (heading row 1 cell vs card rows 2) and D1 accepted — the
  heading belongs to the group the block renders.

## index (/) — archetype-landing

- Sections: (1) `.top-firstitem` — `hero-carousel` (new, reconstructive per slide, EW6 title
  link → slide link; visually hidden page h1 — the source home has none) + `notice-list`
  (new, reconstructive; update date as `<em>` inside the link); (2) `.top-seconditem` —
  2 × `segment-cards` (new, reconstructive; ≥2 cards → pattern B two-column; first instance
  owns the scroll-driven `.top-bg` blue-link layer), `app-download` (new, template-slotted),
  `link-menus` (new, reconstructive) + `link-menus shortcuts` (tile band variant),
  `promo-banners`, `article-cards` (EW6 card link), `news-tabs` (div[role=tab], EW7),
  `social-links`, `campaign` (all new). Page metadata `footer-variant: top`.
- Carousels deliver the capture-state promise: key visual autoplay 5000ms / 500ms slide /
  loop (presentational trailing clone) / bullets / pause-play; campaign autoplay 5000ms /
  300ms / loop (1 leading + 2 trailing presentational clones, alt="", aria-hidden) /
  centred 462px + 42px gap ≥768 / prev-next / bullets / pause-play. Slide 1 at rest is
  CSS-placed (the block can be hidden while its section loads).
- Media: 29 images under media/top/ (btn_download_googleplay.svg and icon_share_youtube.svg
  embed rasters → rasterized at 2x to PNG). Decorative backgrounds (blue-link SVGs, carousel
  controls, triangles) ship in the block folders. Links stay absolute to
  www.mizuhobank.co.jp (same convention as /help).
- delivery-lint 0/0/0 (after the hidden h1); davids-model-lint 0 red — D3 (head row vs
  card rows) and D1 (link-menus shortcuts / promo-banners single cell) accepted: the head
  belongs to the group the block renders; the tile band and banner row are bespoke bands.
- qa-gate on the harness: 3 FAIL are harness artifacts — footer fragment not served
  locally; the schema's single prototype section maps onto hero-carousel; the 966px
  content cap (DESIGN.json) does not apply to the home, whose gated prototype uses
  1242/1302/1324px bands. block-roundtrip --ew (with --map per block): 0 structural,
  EW 81/81; hero EXTRA = the hidden h1, IMG +1 = the loop clone.

## help-dial4-html (/help/dial4) — archetype-unique

- DA path /help/dial4 (source /help/dial4.html; coverage path /help/dial4 — D-site redirect must map the `.html` URL).
- Sections (one EDS section per source `<section>`; section metadata style `chapter`, ids `steps` / `cases`):
  (1) h1 + `key-image` (reused, PC/SP pair) + lead p + `icon-points` (new, reconstructive) + CTA + `anchor-tiles`
  (new, template-slotted `.section__anchor-item--single`); (2) h2 + `video-modal` (new, template-slotted:
  J-Stream thumbnail + caption; dialog shows the thumbnail — playback is third-party, not embedded) +
  `key-image inline` (new additive variant) + anchor link; (3) h2 + `steps cards` (new additive variant) +
  `button-group center` (new additive variant); (4) h2 + `advisor-cards` (new, reconstructive by content);
  (5) h2 + `case-studies` (new: PC composite + SP image/accordion pairs); (6) h2 + `accordion qa` (new additive
  variant, Q/A marks; icon_qa_a.svg fetched via chrome tier — curl 403 bot wall); (7) h2 + h3 + `accordion open`
  (new additive variant) + CTA + `info-box supplement` / `info-box attention` (new additive variants);
  (8) `consultation` (new, reconstructive by content: tel plate, SP LINE button, PC QR group, as-of date);
  (9) `faq-band reserve` (new additive variant: red reservation band).
- block-roundtrip --ew (with --map per block): 0 structural, EW 58/58 editable, dead 0, duplicated 0. 🟡 only:
  note-mark `*` split into its own span in the prototype, PC/SP image pairs counted twice.
- davids-model-lint: 0 red; D1 (single-cell bespoke blocks) and D3 (case-studies / consultation rows differ by
  role) accepted — rows are classified by content. Media: 26 files → media/help/dial4/ (3 JPEG-in-.png renamed .jpg).
- Foundation request: chapter sections double the h2 gap (override in anchor-tiles.css via `.section.chapter`).
