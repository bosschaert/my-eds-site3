# Learnings

- 2026-11-08 · gate-all · unit-geometry caches the origin inventory at stardust/current/measure/<slug>-units.json without the width: a 360 run poisons the next 1440 run (units "off 71" at 0.02 % pixel). Clear the cache between widths, or run widths sequentially with a fresh cache.
- 2026-11-08 · delivery · an intermediate cache in the sandbox kept serving pre-change block CSS from aem.live (Age header, max-age 7200) after a code push; admin cache purge did not reach it. aem.page and cache-busted fetches were current — gate on aem.page and record why.
- 2026-11-08 · coverage · inventory kept the source segment `sign_language`; EDS serves `sign-language`. assemble/verify read coverage.path, so the served sitemap check fails until the path is the sanitised one.
- 2026-11-08 · coverage · publicUrl() adds a trailing slash for folder-index sources; when the pages were delivered as leaves (/help/direct), every `/x/` needs a redirect row or verify/done-check 404s.
- 2026-11-08 · seo · a `JSON-LD` page-metadata row is rendered by the EDS pipeline as an ld+json script; no scripts.js code is needed.
