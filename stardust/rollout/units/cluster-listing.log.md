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
