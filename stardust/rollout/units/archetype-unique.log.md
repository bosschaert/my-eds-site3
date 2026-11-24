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
