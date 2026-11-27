---
_provenance:
  writtenBy: stardust:replica
  writtenAt: 2026-11-26T12:54:11Z
  againstInput: https://www.vwfs.ch/
  readArtifacts:
    - stardust/current/PRODUCT.md
    - stardust/current/DESIGN.md
    - stardust/current/DESIGN.json
---

# Direction — preserve mode (same-design migration)

Mode: PRESERVE. The target spec is the captured current state of https://www.vwfs.ch/,
promoted verbatim (no direct invocation, no creative decisions).

Promoted: current/PRODUCT.md → PRODUCT.md · current/DESIGN.md → DESIGN.md ·
current/DESIGN.json → DESIGN.json (at 2026-11-26T12:54:11Z).

Permitted deltas: ONLY the entries of stardust/replica/inconsistency-register.md
(empty — pure replica).

Fidelity: ia verbatim · design verbatim · content verbatim.

Hands-off: activated by `--hands-off` on `stardust:replica` (2026-11-26T12:54:11Z). Approvals are recorded as `approvedBy: "hands-off"` only after every gate passes.

Roster: fixed by the run's site plan — 18 of 18 listed pages (no volume cap applies; the plan is the scope).
Named assumptions:
- First page first is not used: the roster is a fixed 18-page plan captured in one pass, so the flow runs sequentially (archetypes first, then siblings).
- fr/it locale subtrees (14 + 14 first-level pages linked from /fr/ and /it/) are outside the plan: scope debt, not migrated; links to them stay pointed at the source.
- `/` redirects to `/de/` on the source; `index` rides the sibling tier of `de`.
- Inconsistency register stays empty (hands-off adopts no audit findings). Merriweather Sans and FontAwesome are open-licence faces: no proprietary-font entry.
- Gate breakpoints: desktop,mobile → 1440, 360. Source breakpoints kept (no --target-breakpoints).
