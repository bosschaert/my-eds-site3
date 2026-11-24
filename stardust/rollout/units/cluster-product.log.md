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

### 360 fix rounds

Diagnosis top-down off the 360 gate evidence (aligned steps, crop-compare strips) + `measure.mjs` live vs preview
(evidence in `stardust/.work/cluster-product/fix360/`). Section deltas (EDS − live) before the fix — power/pricing:
tcards.lb −57, lbrow app +23, reviews(awards) +26, plans head −105, plans body −231, learnmore +65 (= Δh −286);
dat-one-app: lbrow single item gaps +28 each (46 px vs the source's 18), badges pitch 80 vs 70, unlock table image
300 px wide vs the source's 362 px full-bleed with 59/63 px around it (−91 step).

**Round 1** (block CSS only, commits 212dadc + efe6a5c; phone metrics written as the mobile-first base, the previous
values restored inside `(width >= 768px)` so 1440 is unchanged; `breakpoint-lint` clean):
- `lbrow`: app badges centred, no row gap (all variants at phone width); app copy bottom 58; single media 35/35, copy
  70/56, item gap 18, badges margin 23; unlock head top 94, media 59/63 with the image at 100 % + 2 px, copy top 65,
  button margin 18.
- `plans`: head 60/40, video icon 116 px with 78 px above; body 67/26/117; tabs 188 × 64 / gap 18 / 20 px; panel
  top 101; card 238 px (h6 8/9 + 36, rec 20, price 45/24 × 31 + 25, CTA 40, bottom 41); compare 48/74; table inset
  10 px, columns 144 / 135, corner video hidden at phone width, name row top 62, CTA row top 63, rows 59 / 70 (rec 67),
  feature cells 11/13 px.
- `tcards.lb`: 30 px top/bottom, title band 30/39 with 22 px title, CTA bottom 33 (162 px band).
- `reviews.awards`: awards margin 49, padding-bottom 30 (847). `learnmore`: group padding 25/35 at phone width.

**Gate after round 1** — 360: dat-one-app 4.32 % (16 px / bound 70) Δh 6 PASS; power / pricing 7.71 % (95 px /
bound 147) Δh 49 PASS. 1440 re-gate (all 7 touched pages): dat-one-app 3.66 %, power / pricing 4.98 %, carrier-tms /
vehicle-titling / carriers / fleet-compliance 4.29 % — unchanged. MISSING/HIDDEN 0, clip 0 everywhere.
Near-clone 360 re-gate (tcards touched): carrier-tms / vehicle-titling / carriers / fleet-compliance 4.41 % (65 px /
bound 149) Δh 1 PASS — unchanged. **Result: 6/6 PASS at 1440 and 360 after 1 round** (rounds 2–3 not needed).
Remaining 360 difference on power/pricing is the comparison table's mobile composition (the source's eae mobile
header block vs the block's header rows; row heights matched), inside the bar.
