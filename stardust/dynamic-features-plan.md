<!-- stardust provenance: skill=stardust:dynamics · phase=triage plan · 2026-11-06T11:10:50Z -->
# Dynamic features plan

1. **media** — YouTube iframe (embed block / content link), remote images, local MP4s with native controls: delivered with the page content at deploy; verified by the published-origin gate (content-presence) at 1440 and 360.
2. **interaction** — team tabs: tabs block JS reproduces the click toggle; verified by motion-observe/motion-compare on the prototype and the published page.
3. **martech** — martech-scaffold.mjs writes scripts/martech.js from the (all-disabled) contract before deploy; dynamics-check verifies `/` requests no tag host.
