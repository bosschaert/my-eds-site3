# Dynamic features plan — www.mizuhobank.co.jp

1. **Static first (replica Phase 3–5).** Every page ships its captured rendered state: carousels as static-first slides
   with the observed motion, accordions as native-behaviour blocks, mega-menu from the nav document.
   Verification: the source-fidelity gate + published-origin gate at 1440/360.
2. **Martech (before deploy).** scripts/martech.js scaffolded from stardust/martech-contract.json, every part OFF.
   Verification: dynamics-check martech feature — `/` requests no tag host. Owner: enable routes. Effort: owner-side.
3. **Search (rollout D2).** Header search form → widget over the migrated corpus (helix-query.yaml index + results page).
   Verification: search-query parity check on a probe term. Owner: SyncSearch contract. Effort: small.
4. **Listings.** Curated rows (interim); owner decision index-driven vs curated. Effort: none until decided.
