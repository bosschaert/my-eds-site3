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
