<!-- stardust provenance: skill=stardust:dynamics · phase=triage (curated) · 2026-11-06T11:10:50Z · input stardust/dynamics/dynamic-features.generated-plan.md (9 rows) -->
# Dynamic features — static-website.david-bosschaert.workers.dev

## Listings contract
None — neither page carries a listing, index or search.

## Features

| id | class | feature | pages | disposition | target | reproducibility | status | notes |
|---|---|---|---|---|---|---|---|---|
| v-video-youtube | V | YouTube embed (b4Rr_7y068U) in the home media row | / | embed-passthrough | content | self | pending | iframe src kept verbatim; the player's own requests (www.google.com, static.doubleclick.net, googleads.g.doubleclick.net, www.gstatic.com, jnn-pa.googleapis.com, yt3.ggpht.com) are YouTube internals — merged here (draft rows 1, 2, 6, 7, 8) |
| m-remote-images | M | remote images (picsum.photos / fastly.picsum.photos, randomuser.me portraits) | /, /page1 | static-snapshot | content | self | pending | plain <img> content, not tags; delivered as authored images in the documents (draft rows 3, 4, 5 reclassified T → M: no script, image responses only) |
| f-team-tabs | I | team tabs (script.js showTabSection — click toggles .active on button + panel) | /, /page1 | rebuild | block | self | pending | client-only toggle, no data; rebuilt in the tabs block JS |
| v-local-video | V | two self-hosted MP4 recordings with native controls | /page1 | static-snapshot | content | self | pending | /vids/rec_1.mp4, /vids/rec-2.mp4 — carried as media links rendered to <video controls> |
| martech | T | site tag stack | — | scaffold-off | runtime | self | done | no CMP, no tag manager, no analytics on the source (spec-martech: Launch not found, OneTrust 0); contract carried over with every part disabled |

## Decision batch
None needed — no owner decision: every row is reproducibility `self`. Martech contract is empty and disabled (stardust/martech-handoff.md).

## Register
No dynamic-surface register entries.
