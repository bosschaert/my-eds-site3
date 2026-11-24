---
_provenance:
  writtenBy: stardust:replica
  writtenAt: 2026-11-18T17:46:48Z
  againstInput: https://www.dat.com/
  readArtifacts:
    - stardust/current/PRODUCT.md
    - stardust/current/DESIGN.md
    - stardust/current/DESIGN.json
---

# Direction — preserve mode (same-design migration)

Mode: PRESERVE. The target spec is the captured current state of https://www.dat.com/,
promoted verbatim (no direct invocation, no creative decisions).

Promoted: current/PRODUCT.md → PRODUCT.md · current/DESIGN.md → DESIGN.md ·
current/DESIGN.json → DESIGN.json (at 2026-11-18T17:46:48Z).

Permitted deltas: ONLY the entries of stardust/replica/inconsistency-register.md
(0 applied entries — pure replica; 2 deferred handover items).

Fidelity: ia verbatim · design verbatim · content verbatim.

## Link audit decision (E2, 2026-11-19)
Scope extension → repoint: every internal target outside the 25 planned pages (the run's fixed scope, `stardust/.labs/site-plan.json`) stays an absolute `https://www.dat.com/…` link — about 985 distinct targets, led by /load-boards (23), /factoring (23), /one (15), /products (14), /rateview (11), /authority (10); full list from `localize-links.mjs --dry-run`. No capture gaps: the plan is the declared cap and every in-scope target is delivered.
