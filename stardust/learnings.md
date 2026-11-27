# Learnings — vwfs.ch replica (2026-11-26)

### verify.mjs fetches the inventory path, not the delivered document
- failure class: path-safety
- evidence: E-full-site run 1 — 14/18 `HTTP 404`: coverage `path` kept the source form `/de/x/` (or a folder-index `migratedHtml`) while DA delivered the document `/de/x`; `delivery.deployedUrl` was right. Closed by redirecting `/de/x/` → `/de/x` (also preserves the source's URLs).
- proposed change: skills/rollout/scripts/lib.mjs `publicUrl` — prefer `delivery.deployedUrl`'s pathname when present; skills/rollout/SKILL.md Phase D — add the trailing-slash redirect rows whenever the source's URLs end in `/` and the delivery is extensionless.
- status: pending

### A metadata Title slipped past every gate
- failure class: content-fidelity
- evidence: content/de/index.html Title authored as `… - Volkswagen Financial Services Schweiz AG` for the source `… - VVD Suisse`; the pixel and content-presence gates do not read `<title>`; only optimize's title-length/duplicate rows surfaced it at Phase F.
- proposed change: skills/deploy delivery-lint — compare the metadata Title/Description of each page with `current/pages/<slug>.json` title/description (P1 on mismatch, verbatim rule).
- status: pending

### Live CDN served a stale Origin-keyed JS variant after purges
- failure class: silent-render
- evidence: C-final gate-all-1440 first run 6/18 — aem.live kept the CORS (Origin header) variant of scripts.js/header.js for max-age 7200 through admin cache/code purges; the re-run after expiry passed 18/18.
- proposed change: skills/replica/reference/source-fidelity-gate.md § published-origin gate — before gate-all, assert `curl -H 'Origin: <live>' <file>.js | md5sum` equals git for every changed JS; wait out max-age rather than counting a round.
- status: pending

### Block ledger left `pending` for blocks delivered inside cluster units
- failure class: ledger-drift
- evidence: coverage/blocks.json `texticon` pending and `accordion` converted at H-report although both ship on live pages; fixed with update-coverage --block.
- proposed change: skills/rollout/SKILL.md § C-deliver cluster unit — record `update-coverage --block <id> --status deployed` for each block a unit ships, in the unit's checklist.
- status: pending

### A redirecting source root and slash-ended source URLs read as "not live" in done-check
- failure class: path-safety
- evidence: rollout done-check (`redirect: 'manual'`) lists 15 pages_not_live — `/` (the source root 302s to /de/, so per Phase D the sheet carries `/` → /de/ and no root document exists) and 14 rows keyed `/de/x/` (source form) or folder-index migratedHtml while DA delivers `/de/x` (200). da-library refuses (`/` has no content file); run on a coverage copy without that row, its proof then reads stale for `/`. The runner's done-check passes. Also: EDS answers 404 on `/de`, `/fr`, `/it` where the source answers 200 — redirects added.
- proposed change: skills/rollout/scripts/inventory.mjs — key rows by the delivered document path (deploy's documentPath), and mark a redirect-only root row (`tier: redirect`) so done-check probes it with redirects followed and da-library skips it; skills/rollout/SKILL.md Phase D — add `/<locale>` → `/<locale>/` rows when locale roots are folder indexes.
- status: pending
