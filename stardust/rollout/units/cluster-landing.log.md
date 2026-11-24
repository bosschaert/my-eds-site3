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
