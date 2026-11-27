<!-- stardust provenance: skill=stardust:dynamics · phase=plan draft · 2026-11-26T12:42:01.930Z · input stardust/current/_dynamics.json (5 pages, 15 findings) · target probe https://main--0d9f1b56--aemcoder.aem.page -->
# Dynamic features — draft inventory (curate into `stardust/dynamic-features.md`)

One row per detected finding. Merge duplicates, drop noise, keep every axis honest. Columns: disposition = what we do · target = the delivery form (widget where no authored rows remain) · reproducibility = what it needs · status = where it stands (reference/triage.md).

| # | id | class | feature | pages | disposition | target | reproducibility | status | pattern | decision needed | notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | a-unknown-third-party-host-cdn-bronson-vwfs-tools | A | unknown third-party host cdn.bronson.vwfs.tools | 5/5 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 2 | a-unknown-third-party-host-apikeys-civiccomputing-com | A | unknown third-party host apikeys.civiccomputing.com | 5/5 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 3 | a-cms-app-settings-object-datalayer | A | CMS / app settings object dataLayer | 5/5 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 4 | cr-client-rendered-slot-js-slick-full-slick-initialized-slic | CR | client-rendered slot js-slick-full slick-initialized slick-slider | 4/5 | static-snapshot | content | self | pending | settled-dom-snapshot | inspect the consumer |  |
| 5 | f-form-protection-captcha-antibot | F | form protection: captcha / antibot | 1/5 | rebuild-native | block | needs-backend | pending | forms | production backend (vendor form id + field mapping) |  |
| 6 | f-form-select-6837621a-ec78-4784-e775-00dab41454b8-text-bba9 | F | form "select:6837621a-ec78-4784-e775-00dab41454b8+text:bba9fc79-bc87-4270-a260-a28126485fbd" → origin /de/kontakt/ (13 fields, tokens: __RequestVerificationToken) | 1/5 | rebuild-native | block | needs-backend | pending | forms | production endpoint; interim capture ships now |  |
| 7 | i18n-locale-variants-fr-it-fr-it-pg | I18N | locale variants fr,it,fr,it,pg | 5/5 | rebuild-native | runtime | needs-business-decision | pending | locale-tree | scope of the locale trees |  |
| 8 | t-unknown-third-party-host-ajax-aspnetcdn-com | T | unknown third-party host ajax.aspnetcdn.com | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 9 | t-unknown-third-party-host-bowercdn-net | T | unknown third-party host bowercdn.net | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 10 | t-analytics-google-analytics-ads | T | analytics: Google Analytics / Ads | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 11 | t-tag-manager-adobe-launch | T | tag manager: Adobe Launch | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 12 | t-tag-manager-google-tag-manager | T | tag manager: Google Tag Manager | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 13 | t-unknown-third-party-host-cc-cdn-civiccomputing-com | T | unknown third-party host cc.cdn.civiccomputing.com | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 14 | v-maps-embedded-map-service | V | maps: embedded map service | 5/5 | embed-passthrough | content | self | pending | media-as-url | none (player ids are public) |  |
| 15 | v-iframe-without-src-runtime-injected-embed | V | iframe without src (runtime-injected embed) | 1/5 | embed-passthrough | embed | needs-human-capture | pending | embed-passthrough | resolve the runtime src from a rendered capture |  |

## Triage

- **Ships autonomously (reproducibility `self`):** 3 row(s) — read-settings, settled-dom-snapshot, media-as-url.
- **One owner decision batch:** 12 row(s) — inspect the XHR, add a vendor row · production backend (vendor form id + field mapping) · production endpoint; interim capture ships now · scope of the locale trees · which tags run on the new host; property ids · resolve the runtime src from a rendered capture.
- **Already delivered by the capture pipeline:** 0 row(s) — no work.
- **Host-bound on the target:** 0 of 0 probed API paths — the off-origin data work.
- **Martech:** no CMP · 0/2 route(s) enabled by the owner — `stardust/martech-handoff.md`.

## Phases

- **tags** — 6
- **detect** — 3
- **forms** — 2
- **capture** — 1
- **locale wave** — 1
- **media** — 1
- **embeds** — 1
