# Learnings

- 2026-11-06 rollout E: `rollout/lib.mjs publicUrl()` appends `/` for any page migrated as `<slug>/index.html`, so a slash-less source URL (`/page1`, with `/page1/` 307 → `/page1`) failed verify with a 404 and would have failed done-check too. The project copy now uses `source.sourceUrl`; the fix belongs upstream.
- 2026-11-06 rollout D: chrome docs (`/nav`, `/footer`) deployed without `Robots | noindex` appeared in the served sitemap (4 vs 2). After the row was added and the docs re-published, `/sitemap.xml` settled within ~20 s.
- 2026-11-06 rollout D2: the dynamics-check closed set has no "click switches panel" type, so the tab flow is measured by a one-shot probe and recorded in `verifiedBy`. Replayed checks are dom-count only.
- 2026-11-06 rollout: `test/seed-redirects.test.mjs` imports `stardust/deploy/scripts/eds-path.mjs` (plugin layout), so it fails from the project copy. This is a pre-existing issue.
