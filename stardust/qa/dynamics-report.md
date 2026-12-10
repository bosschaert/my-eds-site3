# Dynamics parity check — https://main--80001950--aemcoder.aem.live — 2026-11-06T11:54:16.080Z

Replayed 13 checks over 7 features · pass 13 · fail 0. Flows, not presence.

| feature | class | status | check | result | detail | third-party requests |
|---|---|---|---|---|---|---|
| YouTube embed (b4Rr_7y068U) in the home media row | V | done | dom-count | PASS | 1 × iframe[src='https://www.youtube.com/embed/b4Rr_7y068U'] (min 1) | www.youtube.com:200×6 fonts.gstatic.com:200×1 static.doubleclick.net:200×1 googleads.g.doubleclick.net:302×1 googleads.g.doubleclick.net:200×1 www.google.com:200×1 i.ytimg.com:200×1 yt3.ggpht.com:200×1 www.gstatic.com:200×1 www.youtube.com:204×1 jnn-pa.googleapis.com:200×1 |
| YouTube embed (b4Rr_7y068U) in the home media row | V | done | video-plays | PASS | iframe/video: true · no <video> · playback requests 9 (ok) | www.youtube.com:200×8 fonts.gstatic.com:200×1 static.doubleclick.net:200×1 googleads.g.doubleclick.net:302×1 i.ytimg.com:200×1 www.google.com:200×1 googleads.g.doubleclick.net:200×1 yt3.ggpht.com:200×1 www.youtube.com:204×1 jnn-pa.googleapis.com:200×1 |
| team tabs — click switches tab + panel | I | done | dom-count | PASS | 3 × .team-tabs .tab-button (min 3) | www.youtube.com:200×7 fonts.gstatic.com:200×1 static.doubleclick.net:200×1 www.google.com:200×1 googleads.g.doubleclick.net:302×1 i.ytimg.com:200×1 googleads.g.doubleclick.net:200×1 yt3.ggpht.com:200×1 www.youtube.com:204×1 jnn-pa.googleapis.com:200×1 |
| team tabs — click switches tab + panel | I | done | dom-count | PASS | 1 × .team-tabs .tab-content.active (min 1) | www.youtube.com:200×7 fonts.gstatic.com:200×1 static.doubleclick.net:200×1 www.google.com:200×1 googleads.g.doubleclick.net:302×1 i.ytimg.com:200×1 googleads.g.doubleclick.net:200×1 yt3.ggpht.com:200×1 www.youtube.com:204×1 jnn-pa.googleapis.com:200×1 |
| team tabs — click switches tab + panel | I | done | dom-count | PASS | 3 × .team-tabs .tab-button (min 3) |  |
| team tabs — click switches tab + panel | I | done | dom-count | PASS | 1 × .team-tabs .tab-content.active (min 1) |  |
| two self-hosted MP4 recordings with native controls | V | done | dom-count | PASS | 2 × video[controls] (min 2) |  |
| remote images snapshotted into the documents | M | done | consent-gate | PASS | no request to 2 gated host pattern(s) before consent | www.youtube.com:200×8 fonts.gstatic.com:200×1 static.doubleclick.net:200×1 googleads.g.doubleclick.net:302×1 www.google.com:200×1 googleads.g.doubleclick.net:200×1 i.ytimg.com:200×1 yt3.ggpht.com:200×1 www.youtube.com:204×1 jnn-pa.googleapis.com:200×1 |
| remote images snapshotted into the documents | M | done | consent-gate | PASS | no request to 2 gated host pattern(s) before consent |  |
| martech: no tag / CMP host on / (contract all-disabled by owner decision) | T | done | consent-gate | PASS | no request to 13 gated host pattern(s) before consent | www.youtube.com:200×8 fonts.gstatic.com:200×1 static.doubleclick.net:200×1 googleads.g.doubleclick.net:302×1 www.google.com:200×1 googleads.g.doubleclick.net:200×1 i.ytimg.com:200×1 yt3.ggpht.com:200×1 www.youtube.com:204×1 jnn-pa.googleapis.com:200×1 |
| martech: no tag / CMP host on / (contract all-disabled by owner decision) | T | done | consent-gate | PASS | no request to 13 gated host pattern(s) before consent |  |
| no uncaught page errors | I | done | no-page-errors | PASS | none on 2 page(s) |  |
| martech: consent + tag routing | T | scaffolded-off | martech | PASS | no tag host requested (0 gated · 1 cross-site host(s) blocked) |  |

## Features without checks
