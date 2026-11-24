# Render + cluster — one subagent per template, two recorded units

You run TWO units in order for one template: the migrate render unit `<template>` (siblings rendered
under stardust/migrated/) and then the C-deliver unit `cluster-<template>` (siblings delivered and gated).
Read stardust/rollout/units/brief-common.md FIRST and follow it.

## Unit 1 — migrate render `<template>`
Method: /home/node/adobe-skills/plugins/stardust/skills/replica/reference/handoff-contract.md
§ "1. Migrate" (read that section only; `section.mjs <doc> '1\. Migrate'`), rows 1–9.
- Variance probe once per template BEFORE cloning: `sibling-variance.mjs <archetype-live-url>
  <sibling-live-urls…> --probe <block>=<sel> … --width 1440` (archetype block selectors from the
  archetype's prototype); keep the JSON at stardust/rollout/units/<template>-variance.json.
- Structural clone per sibling: fork the archetype's prototype structure, inject the sibling's verbatim
  content from stardust/current/pages/<slug>.json (the hydrated capture <slug>.html beside it where the
  JSON flattens a composition). Never reword, never fabricate. Write the clone to
  stardust/.work/migrate/<slug>.html, then render it with
  `node stardust/scripts/migrate/migrate.mjs render <slug> …` (flags: `--help`).
  TARGET SHAPE (check it): the sidecar stardust/migrated/<slug>/_meta.json must read
  renderBranch "A'", fidelityTier "sibling", template + archetypeSource = the archetype slug — exactly
  like the committed stardust/migrated/industry-trends/_meta.json. If your render shows branch "A" or
  template null, `git checkout -- stardust/migrated/<slug> stardust/state.json` and fix the flags.
- Content-count acceptance per page: `node stardust/scripts/diff/content-diff.mjs <capture-url>
  <rendered-url> --profile generic --main <root>` → `looks-same 🔴 0 · nothing-lost 🟡 0` (serve both
  from a python http.server on your port). Record judgments with `migrate.mjs gate|deviation|variant|modules`.
  A page whose live URL redirects to the same document as the archetype is a near-clone: still render it
  from its own capture (its own title/metadata).
- `node stardust/scripts/stardust/state.mjs advance <slug> --to migrated --by hands-off` per sibling
  (`--help` first) — the only sanctioned state.json write.
- Commit the render (migrated/<slug>/, the .work clone is ignored) and push. Report the line
  `render <template>: rendered N, unchanged N, refused N, passthrough N; <variance summary>` to the main
  agent by appending it as the first line of stardust/rollout/units/<template>-render.verdict
  (and stop there for unit 1 — the main agent records it from your final reply).

## Unit 2 — cluster-<template>
Exactly stardust/rollout/units/cluster-unit-brief.md (siblings now rendered).

## Final reply
Two lines: the render verdict line, then the cluster verdict line from cluster-unit-brief.md, plus at
most 3 short notes.
