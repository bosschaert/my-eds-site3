---
_provenance:
  writtenBy: stardust:replica
  writtenAt: 2026-11-08T19:21:30Z
  againstInput: https://www.mizuhobank.co.jp/
  readArtifacts:
    - stardust/current/PRODUCT.md
    - stardust/current/DESIGN.md
    - stardust/current/DESIGN.json
---

# Direction — preserve mode (same-design migration)

Mode: PRESERVE. The target spec is the captured current state of https://www.mizuhobank.co.jp/,
promoted verbatim (no direct invocation, no creative decisions).

Promoted: current/PRODUCT.md → PRODUCT.md · current/DESIGN.md → DESIGN.md ·
current/DESIGN.json → DESIGN.json (at 2026-11-08T19:21:30Z).

Permitted deltas: ONLY the entries of stardust/replica/inconsistency-register.md
(empty — pure replica).

Fidelity: ia verbatim · design verbatim · content verbatim.

Hands-off: activated 2026-11-08T19:21:30Z (--hands-off on stardust:replica). Roster: 10 of 4,662 discovered — fixed by
stardust/.labs/site-plan.json for this run (cap 10). Gate breakpoints: desktop,mobile → 1440, 360.
First page first: home (https://www.mizuhobank.co.jp/).
Publish decision: publish (recorded in stardust/eds-conversion-log.md).
Martech: keep the source analytics, tags and consent — carried over with every contract part disabled.

## Decision — link audit (E2, 2026-11-08)

- Internal links to the 10 delivered pages are root-relative and extensionless (localize-links: 27 source-host links localized, 7 normalized; nav, home and 9 help documents republished).
- Scope extension, repointed to the source site: 702 distinct www.mizuhobank.co.jp targets outside the run's fixed 10-page plan stay absolute (the plan is fixed for this run; none is a captured page).
- External targets (5 distinct, other hosts) are kept as authored. No captured page is repointed; no locale roots were captured.
