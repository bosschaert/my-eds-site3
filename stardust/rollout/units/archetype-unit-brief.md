# C-deliver archetype unit — what one archetype subagent does

Read stardust/rollout/units/brief-common.md FIRST (hard rules, method, conventions) and follow it.
Worked examples of finished archetype units: stardust/eds-conversion-log.md § "archetype-program" and
§ "archetype-landing" (read those two sections with section.mjs, nothing else of that file).

Your unit: deliver ONE template's archetype page to the published origin and pass its gate row.
1. Inputs: the gated prototype stardust/prototypes/<slug>-proposed.html (+ its CSS), the migrated page
   stardust/migrated/<slug>/index.html (+ _meta.json), the capture stardust/current/pages/<slug>.json,
   the plan's convert list for the archetype (stardust/rollout/plan.json steps[slug=<slug>].convert),
   the archetype's gate numbers + captureState in stardust/replica/progress.json types.<type>.
   Reuse existing blocks under blocks/ when the plan says reuse; author the new ones.
2. Author blocks (blocks/<name>/<name>.{js,css}) + content/<slug>/index.html (home: content/index.html),
   run the per-page chain, `npm run lint` clean, commit + push block code, wait for code sync.
3. Deploy (publish) with deploy-batch via stardust/rollout/units/<unit>.paths; verify .plain.html;
   update-coverage (page + each new block).
4. Gate: gate-all --only <slug> at 1440 then 360 (run-bg, concurrency 1). Bar per brief-common.
   Up to 3 fix rounds. A clip identical on the origin may be allowed in
   stardust/replica/gates/all-<w>/clip-allow.json (read-modify-write the one key, never rewrite others).
5. Log: write your section (decode tiers, decisions, gate numbers, residuals) to
   stardust/rollout/units/<unit>.log.md — NOT to eds-conversion-log.md (the main agent merges it).
6. `node stardust/scripts/replica/foundation-freeze.mjs check` → `foundation unchanged`.
   Commit only your own files (blocks, content, your .paths/.log.md, your ledgers, gate dirs of your
   slug) and push.
7. Final reply: ONE line —
   `<unit>: <slug> <PASS|FAIL> 1440 <pct>% Δh <n> / 360 <pct>% Δh <n>; blocks <list>; rounds <n>; <residual note>`
   plus at most 3 short lines on anything the main agent must know (foundation requests filed, residuals).
Do not edit stardust/rollout/progress.json, stardust/migrate/progress.json, status.jsonl, state.json,
the foundation, or another unit's blocks/pages. Do not render or deploy sibling pages.
