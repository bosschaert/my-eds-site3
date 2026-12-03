<!-- stardust provenance: skill=stardust:dynamics · phase=plan draft · 2026-11-08T20:27:13.894Z · input stardust/current/_dynamics.json (5 pages, 43 findings) · target probe https://main--d6e3395a--aemcoder.aem.page · reconciled against stardust/migrated -->
# Dynamic features — draft inventory (curate into `stardust/dynamic-features.md`)

One row per detected finding. Merge duplicates, drop noise, keep every axis honest. Columns: disposition = what we do · target = the delivery form (widget where no authored rows remain) · reproducibility = what it needs · status = where it stands (reference/triage.md).

| # | id | class | feature | pages | disposition | target | reproducibility | status | pattern | decision needed | notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | a-unknown-third-party-host-www-google-com | A | unknown third-party host www.google.com | 5/5 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 2 | a-unknown-third-party-host-ktid-karte-edge-io | A | unknown third-party host ktid.karte-edge.io | 5/5 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 3 | a-unknown-third-party-host-webagent-bedore-jp | A | unknown third-party host webagent.bedore.jp | 5/5 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 4 | a-unknown-third-party-host-b-karte-io | A | unknown third-party host b.karte.io | 5/5 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 5 | a-unknown-third-party-host-bs-nakanohito-jp | A | unknown third-party host bs.nakanohito.jp | 5/5 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 6 | a-unknown-third-party-host-bedore-jp | A | unknown third-party host bedore.jp | 5/5 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 7 | a-cms-app-settings-object-datalayer | A | CMS / app settings object dataLayer | 5/5 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 8 | a-unknown-third-party-host-dm-slim02-jp | A | unknown third-party host dm.slim02.jp | 1/5 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 9 | a-unknown-third-party-host-eqa352hxty-eq-webcdn-stream-ne-jp | A | unknown third-party host eqa352hxty.eq.webcdn.stream.ne.jp | 1/5 | static-snapshot | — | needs-human-capture | delivered-by-capture | inspect | inspect the XHR, add a vendor row | output already carries "eqa352hxty.eq.webcdn.stream.ne.jp" |
| 10 | cr-client-rendered-slot-floating-menu-js-submenu-open-pc-pc- | CR | client-rendered slot floating-menu js-submenu-open-pc pc-only | 4/5 | static-snapshot | content | self | pending | settled-dom-snapshot | inspect the consumer |  |
| 11 | cr-client-rendered-slot-floating-menu-list-wrap-js-submenu-p | CR | client-rendered slot floating-menu__list-wrap js-submenu-pc | 4/5 | static-snapshot | content | self | pending | settled-dom-snapshot | inspect the consumer |  |
| 12 | cr-client-rendered-slot-floating-menu-list-js-submenu-body-p | CR | client-rendered slot floating-menu__list js-submenu-body-pc | 4/5 | static-snapshot | content | self | pending | settled-dom-snapshot | inspect the consumer |  |
| 13 | cr-client-rendered-slot-js-top-loading | CR | client-rendered slot js-top-loading | 1/5 | static-snapshot | content | self | pending | settled-dom-snapshot | inspect the consumer |  |
| 14 | cr-client-rendered-slot-top-keyvisual-js-top-loading-cont-is | CR | client-rendered slot top-keyvisual js-top-loading-cont is-show | 1/5 | static-snapshot | content | self | pending | settled-dom-snapshot | inspect the consumer |  |
| 15 | cr-client-rendered-slot-top-keyvisual-carousel-js-swiper-top | CR | client-rendered slot top-keyvisual-carousel js-swiper-top-keyvisual swiper-initialized | 1/5 | static-snapshot | content | self | pending | settled-dom-snapshot | inspect the consumer |  |
| 16 | cr-client-rendered-slot-important-js-top-loading-cont-is-sho | CR | client-rendered slot important js-top-loading-cont is-show | 1/5 | static-snapshot | content | self | pending | settled-dom-snapshot | inspect the consumer |  |
| 17 | cr-client-rendered-slot-top-app-appeal-js-top-loading-cont-i | CR | client-rendered slot top-app-appeal js-top-loading-cont is-show | 1/5 | static-snapshot | content | self | pending | settled-dom-snapshot | inspect the consumer |  |
| 18 | cr-client-rendered-slot-section-accordion-switch-js-accordio | CR | client-rendered slot section__accordion-switch js-accordion-switch | 1/5 | static-snapshot | content | self | delivered-by-capture | settled-dom-snapshot | inspect the consumer | output already carries "インターネットバンキング、その他アプリのお問合せ" |
| 19 | d-first-party-data-file-get-navi-json | D | first-party data file GET /navi.json | 5/5 (reach 10/10) | data-fed | content | self | pending | sheet-sync | none (sync from the source origin) | **dead on target (404)** |
| 20 | l-listing-candidate-top-keyvisual-carousel-inner-swiper-wrap | L | listing candidate top-keyvisual-carousel__inner swiper-wrapper (15 cards) | 1/5 | index-backed | block | needs-business-decision | pending | listing-index-backed | index-driven or editorially curated? |  |
| 21 | l-listing-candidate-important-topics-3-cards | L | listing candidate important-topics (3 cards) | 1/5 | index-backed | block | needs-business-decision | pending | listing-index-backed | index-driven or editorially curated? |  |
| 22 | l-listing-candidate-top-otherservice-list-8-cards | L | listing candidate top-otherservice-list (8 cards) | 1/5 | index-backed | block | needs-business-decision | pending | listing-index-backed | index-driven or editorially curated? |  |
| 23 | l-listing-candidate-top-news-topics-6-cards | L | listing candidate top-news-topics (6 cards) | 1/5 | index-backed | block | needs-business-decision | pending | listing-index-backed | index-driven or editorially curated? |  |
| 24 | l-listing-candidate-section-list-section-list-flex-11-cards | L | listing candidate section__list section__list-flex (11 cards) | 1/5 | index-backed | block | needs-business-decision | pending | listing-index-backed | index-driven or editorially curated? |  |
| 25 | l-listing-candidate-section-list-section-list-flex-6-cards | L | listing candidate section__list section__list-flex (6 cards) | 1/5 | index-backed | block | needs-business-decision | pending | listing-index-backed | index-driven or editorially curated? |  |
| 26 | s-site-search-form-search | S | site search form → /search | 5/5 (reach 10/10) | index-backed | widget | self | pending | search-index-backed | none (corpus = the migrated pages; second corpora stay out) |  |
| 27 | t-tag-manager-google-tag-manager | T | tag manager: Google Tag Manager | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 28 | t-marketing-ad-retargeting-pixel | T | marketing: ad / retargeting pixel | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 29 | t-unknown-third-party-host-ssl-syncsearch-jp | T | unknown third-party host ssl.syncsearch.jp | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 30 | t-analytics-google-analytics-ads | T | analytics: Google Analytics / Ads | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 31 | t-unknown-third-party-host-cdn-edge-karte-io | T | unknown third-party host cdn-edge.karte.io | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 32 | t-unknown-third-party-host-s-yimg-jp | T | unknown third-party host s.yimg.jp | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 33 | t-unknown-third-party-host-static-cloudflareinsights-com | T | unknown third-party host static.cloudflareinsights.com | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 34 | t-unknown-third-party-host-cs-nakanohito-jp | T | unknown third-party host cs.nakanohito.jp | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 35 | t-unknown-third-party-host-code-usergram-info | T | unknown third-party host code.usergram.info | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 36 | t-unknown-third-party-host-config-code-usergram-info | T | unknown third-party host config-code.usergram.info | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 37 | t-unknown-third-party-host-tr-usergram-info | T | unknown third-party host tr.usergram.info | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 38 | t-unknown-third-party-host-image-bedore-jp | T | unknown third-party host image.bedore.jp | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 39 | t-analytics-session-replay | T | analytics: session replay | 1/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 40 | t-unknown-third-party-host-ssl-cache-stream-ne-jp | T | unknown third-party host ssl-cache.stream.ne.jp | 1/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 41 | t-unknown-third-party-host-c-bing-com | T | unknown third-party host c.bing.com | 1/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 42 | v-iframe-without-src-runtime-injected-embed | V | iframe without src (runtime-injected embed) | 5/5 | embed-passthrough | embed | needs-human-capture | pending | embed-passthrough | resolve the runtime src from a rendered capture |  |
| 43 | x-sign-in-account-links | X | sign-in / account links | 5/5 | decided-out | — | needs-backend | delivered-by-capture | decided-out | auth / commerce on the new host? | output already carries "https://econ.www.mizuhobank.co.jp/board/" |

## Triage

- **Ships autonomously (reproducibility `self`):** 11 row(s) — read-settings, settled-dom-snapshot, sheet-sync, search-index-backed.
- **One owner decision batch:** 29 row(s) — inspect the XHR, add a vendor row · index-driven or editorially curated? · which tags run on the new host; property ids · resolve the runtime src from a rendered capture.
- **Already delivered by the capture pipeline:** 3 row(s) — no work.
- **Host-bound on the target:** 1 of 1 probed API paths — the off-origin data work.
- **Martech:** no CMP · 0/3 route(s) enabled by the owner — `stardust/martech-handoff.md`.

## Phases

- **tags** — 15
- **detect** — 9
- **capture** — 9
- **listings** — 6
- **data** — 1
- **search** — 1
- **embeds** — 1
- **register** — 1
