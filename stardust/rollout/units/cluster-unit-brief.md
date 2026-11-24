# C-deliver cluster unit — what one cluster subagent does

Read stardust/rollout/units/brief-common.md FIRST (hard rules, method, conventions) and follow it.
Worked examples: stardust/eds-conversion-log.md § "archetype-<template>" for your template (read that one
section with section.mjs), and the archetype's delivered content page content/<archetype>/index.html
(home: content/index.html) — your siblings reuse its blocks and content conventions.

Your unit: deliver a template's SIBLING pages (already rendered by migrate under
stardust/migrated/<slug>/index.html + _meta.json, Path A′ — read _meta.json variants[] and
contentDeviations[]) to the published origin and pass each page's gate row.
1. Encode each sibling to content/<slug>/index.html with the archetype's blocks (the archetype's proven
   encoder: same block tables, same decode tiers). A variant in _meta.json variants[] becomes a block
   variant class on that sibling's block (author the variant CSS/JS inside the block's own files,
   scoped to the variant class, never changing the archetype's rendering). A module the archetype
   doesn't have becomes a new block in the same conventions. Media via da-media-upload.
2. Per-page chain, `npm run lint` clean, commit + push block code, wait for code sync.
3. Deploy (publish) with deploy-batch via stardust/rollout/units/<unit>.paths; verify .plain.html;
   update-coverage per page (+ each new block).
4. Gate: gate-all --only <slug,slug…> at 1440 then 360 (run-bg, concurrency 1). Bar per brief-common.
   Up to 3 fix rounds per page. Re-gate the archetype too (`--only <archetype>`) if you changed any of its
   block files, and it must still pass. A clip identical on the origin may be allowed in
   stardust/replica/gates/all-<w>/clip-allow.json (read-modify-write your keys only).
5. Log your section to stardust/rollout/units/<unit>.log.md (NOT eds-conversion-log.md).
6. `node stardust/scripts/replica/foundation-freeze.mjs check` → `foundation unchanged`. Commit only
   your own files and push.
7. Final reply: ONE line —
   `<unit>: <n>/<n> PASS; <slug> 1440 <pct>% / 360 <pct>%; …; new blocks <list>; rounds <n>`
   plus at most 3 short lines (foundation requests filed, residuals, anything failing and why).
Do not edit stardust/rollout/progress.json, stardust/migrate/progress.json, status.jsonl, state.json,
the foundation, or another unit's pages. Do not re-render siblings with migrate.mjs (it would
reset them to branch A); they are already rendered.
