# Dynamic features plan — www.dat.com

## Phase D1 — static first (this run)
- Every page ships its captured content statically; forms render their UI with a neutral "no backend connected" state until the owner names the endpoint.
- Header: mega menu, mobile drawer and search per stardust/chrome/header-contract.json (gated by chrome-compare).
- Site search (class S, self): header search submits to the source search on www.dat.com until a query index exists (owner decision); blog/resources search boxes likewise.
- Video (class V, self): hosted player embeds carried as links/embeds.

## Phase D2 — martech (this run, switched off)
- spec-martech evidence in stardust/martech/; contract stardust/martech-contract.json; scripts/martech.js scaffolded by martech-scaffold.mjs before deploy; every part disabled.
- Verification: dynamics-check.mjs martech feature.

## Phase D3 — owner decisions (after handover)
- Form backends (HubSpot / Salesforce Marketing Cloud), listing indexes, locale variants (iq/us), tag enablement.

Authoring contract: forms and search are widgets/blocks with authored labels; no fabricated copy. Effort: D1/D2 inside this run; D3 owner-driven.
