# Inconsistency register — static-website.david-bosschaert.workers.dev replica

Everything not listed here is frozen; any design delta found by the gate is a
defect, not an improvement.

## R-01 — Team tab strip overflows the page at phone widths

- **Evidence:** measure.mjs @360 on the live pages: root scrollWidth 401 > viewport 360 (+41px) on `/` and `/page1`; `.tab-buttons button:nth-child(3)` ("Team Gamma") at x 266, w 135 → right edge 401 (stardust/replica/gates/page1-360/overflow-iter1.txt shows the identical build mirror).
- **Finding:** a defect, not a taste call — the three fixed-padding tab buttons (`padding: 1em 2em`) are wider than the 296px content box at 360, so the whole document scrolls sideways and the third tab sits off-screen. The gate's horizontal-overflow assert forbids mirroring it.
- **Minimal change:** `.tab-buttons { overflow-x: auto; }` — the strip scrolls inside itself; button sizes, padding, colours and positions in the visible viewport are unchanged; no effect at widths where the buttons fit.
- **Status:** applied
- **Where:** team tabs (both page types), widths below ~440px.
