# Journal — replica of static-website.david-bosschaert.workers.dev

## Extract — two pages captured live, descriptive spec written (2026-11-06)
- Pages (fixed scope): `/` (index, type landing) and `/page1` (type static). Provenance 2/2 live (real Chrome headless, wait medium, HTTP 200). Vision check ok on both.
- One stylesheet (`styles.css`, saved under `current/assets/source/`) and one tiny `script.js` (tab switcher). No @font-face: Poppins / Playfair Display fall back to system faces. No logo, no favicon.
- Dynamic surface: only the YouTube embed (youtube.com, doubleclick, googleapis via the iframe); no forms, no same-site data endpoints.
- Cap-probe: container 1200px, shell fluid. The single-section "285px cap" on `body > h2` is the inline-block heading's own text width, not a design cap.
- Module candidates: team-tabs (both pages), media-table, gallery-grid, callout.

## Preserve direction — spec promoted verbatim, pure replica, dynamics triaged (2026-11-06)
- current/PRODUCT.md, DESIGN.md, DESIGN.json promoted byte-for-byte to the root; `stardust/direction.md` records PRESERVE mode.
- Inconsistency register empty — pure replica (hands-off adopts no improvements).
- Dynamics: 9 draft findings curated to 5 rows (YouTube embed + its internal hosts merged; picsum/randomuser image hosts reclassified as content media; tabs interaction; local MP4s; martech). All reproducibility `self`, no owner batch.
- Martech: spec-martech found no tag manager, no CMP; contract written with every part disabled; `scripts/martech.js` scaffolded (no-op until the owner enables a part).

## Recreate — both archetypes re-authored and gated in two rounds (2026-11-06)
- Shared canon (`prototypes/canon.css` + `canon.js`: tokens, body canvas, header nav, footer, typography, team tabs) + per-archetype `index.css` (media rows as `display:table` divs — the source's auto table layout reproduced exactly; callout) and `page1.css` (photo/video grids). Values lifted verbatim from the source `styles.css`; no web fonts on the source, same fallback stack kept.
- iter1: 0.00% pixel / Δh 0 on all four rounds; the 360 rounds failed the overflow assert (+41px) — the LIVE site overflows identically (tab buttons). Registered R-01 (`.tab-buttons { overflow-x: auto }`), applied; iter2: 360 0.02% (index) / 0.03% (page1), 1440 0.00%, overflow ok, clipped 0.
- chrome-parity default region fails only because the live site has no `<header>` element; with `--region header=nav.site-header|nav.site-header` it is quiet at both widths on both pages. content-diff: 0 red, 0 nothing-lost (2 advisory EXTRA [header] — the same nav, granularity).
- cap-probe --against: PASS on both. Motion: tabs click parity (active 6×/6×), nav + card hover transitions parity; keyframe renamed fadeIn → fade-in (same 0.4s opacity).
- Approved hands-off.

## Source-fidelity gate — prototype table 2/2 PASS at both widths (2026-11-06)
- gate-all --stage prototype: 1440 index 0% / page1 0% (Δh 0); 360 index 0.02% / page1 0.03% (Δh 0); clip 0, content 0 failures. Tables in `stardust/replica/gates/prototypes-{1440,360}/`.

## Migrate (plan, render, report) — two approved archetypes rendered, no siblings (2026-11-06)
- `migrate.mjs render index page1`: approved-page branch for both; no sibling pages exist in the fixed scope, so no render clusters. page1 reports 2 broken links (the relative `vids/*.mp4` download fallbacks inside `<video>` — resolved at deploy by root-relative `/vids/...` served from the code origin).
## Rollout A-inventory — 2 pages, 2 templates (2026-11-06)
- inventory.mjs: index (landing), page1 (static); modules: media-row, callout, team-tabs / gallery, team-tabs; DA org aemcoder, site 80001950, ref main.

## Rollout B-block — 4 distinct blocks, representative-first plan (2026-11-06)
- blocks.mjs: media-row, callout, team-tabs (×2), gallery. plan.mjs: index converts media-row, callout, team-tabs; page1 converts gallery, reuses team-tabs.

## Rollout B2-dynamic — dynamic surface re-confirmed (2026-11-06)
- Pre-import gate: stardust/dynamic-features.md (5 rows, all self, no host-bound paths on the target probe) stands; no new evidence since Phase 2.

## Rollout C-deliver — foundation + 2 archetypes live, gate-all 2/2 PASS (2026-11-06)
- Delegated to one delivery subagent: foundation (styles, header/footer blocks, nav/footer docs, runtime contract; lint ok; frozen 17 files), archetypes / and /page1 (blocks media-row, callout, team-tabs, gallery; images on DA media, MP4s under /vids on the code origin). One fix round each.
- Published-origin gate (aem.live): 1440 index 0.01% / page1 0.02%, 360 index 0.14% / page1 0.19%, Δh 0, clip 0, content 0; header/footer crops 0.00%; chrome parity 0 deltas (region mapping: live has no <header>).
- No siblings in scope; cluster units empty. 0 foundation requests.

## Rollout D-site — sitemap served 2 = assembled 2, chrome noindex (2026-11-06)
- Source root serves a page (200), so `/` is the `index` doc; `stardust/redirects.tsv` created header-only — no redirects needed, no `/redirects.json` sheet.
- `/nav` and `/footer` lacked `Robots | noindex`: metadata row added, re-previewed + re-published; served sitemap dropped from 4 to 2 URLs.
- `curl -sIL` preview `/` → 200; `assemble.mjs --verify-origin` live → exit 0.

## Rollout D2-dynamic — parity 13/13 PASS on aem.live (2026-11-06)
- `stardust/dynamics/parity.json` written from dynamic-features.md: YouTube iframe src identical, team tabs (3 tabs; click → tab/panel 1 active, probe), 2 `/vids/` videos readyState 4, no picsum/randomuser or tag/CMP host on `/` or `/page1`, no page errors.
- `dynamics-check.mjs` → `stardust/qa/dynamics-report.md`, exit 0. Martech contract left all-disabled; `scripts/martech.js` unchanged.

## Rollout E-full-site — 2/2 pages verified on aem.live (2026-11-06)
- First verify failed page1 with HTTP 404: `lib.mjs publicUrl()` appended `/` because migrate wrote `page1/index.html`, but the source URL is `/page1` (source `/page1/` 307 → `/page1`) and the DA doc is `/page1`. Patched the project copy to keep the path slash-less when `source.sourceUrl` has none; rollout tests unchanged (seed-redirects test fails before and after on a missing fixture path).
- `verify.mjs --base` live: 2 verified, 0 failed; gate tables 1440 + 360 applied (2/2 rows, pass); headless render checks came from the D2 replay (tabs, YouTube, /vids/ videos); no `restoreAtDelivery` entries.

## Rollout E2-link-audit — 0 links to localize, 4/4 internal hrefs 200 (2026-11-06)
- `localize-links.mjs` rewrote nothing; `--check` exit 0. Rendered live `/` and `/page1` (nav + footer included) carry 4 distinct internal hrefs (`/`, `/page1`, `/vids/rec_1.mp4`, `/vids/rec-2.mp4`), all GET 200; no external or uncaptured targets, so no capture gap / scope decision.
- No content doc changed in this phase; nothing re-published.

## Rollout F-optimize — health 98/100, 0 open P1 (2026-11-06)
- `optimize.mjs --base` live, 2 pages: P1 0 · P2 0 · P3 1 (shared meta description, design-pass upstream). Gate passed.
- 3 source-parity findings (no JSON-LD ×2, shared title "Good Morning!") match the source, so they are out of scope.

## Rollout G-aem — nothing to fix (2026-11-06)
- `autofix-aem.mjs --dry-run`: 0 candidates, so there was no apply pass, no redeploy, and no re-verify. `npm run lint` passes. `foundation-freeze check` shows the foundation unchanged (17 files).

## Rollout H-report — 2/2 pages live and verified, 0 P1 (2026-11-06)
- Summary: pages 2/2 verified (/, /page1) · templates 2 · blocks 4/4 verified (media-row, callout, team-tabs, gallery) · quality health 98/100, P1 0 / P2 0 / P3 1, source parity 3 · dynamics 13/13 PASS · sitemap served 2 · to-deliver: none.
- 4 entries appended to `stardust/learnings.md` (publicUrl trailing slash, chrome noindex sitemap, tab-click probe, seed-redirects test path).

## Rollout I-dashboard — dashboard written (2026-11-06)
- `dashboard.mjs` wrote `stardust/rollout/dashboard/index.html` and `data.json`, covering 2 pages identified, prototyped and deployed.
- The first done-check reported `header_parity: no contract`. Ran `chrome-explore` against the source and the live site with root `nav.site-header` (2 links at 390 and 1440 px), then `chrome-compare --profile replica`: 0 errors → `stardust/chrome/header-parity.json`. The second done-check passed (complete, exit 0).

## Handoff — 2/2 pages live on aem.live, published-origin gate 2/2 PASS, done-check complete (2026-11-06)
- C-deliver (foundation + 2 archetypes, no siblings), D-site … I-dashboard all ended; runner done-check: complete, 0 gaps.
- Published-origin gate: 1440 index 0.01% / page1 0.02%; 360 index 0.14% / page1 0.19%; Δh 0; clip 0; content 0. Register: R-01 applied. Martech contract carried over all-disabled.
