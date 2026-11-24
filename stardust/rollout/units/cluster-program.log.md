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
