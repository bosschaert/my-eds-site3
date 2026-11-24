<!-- stardust provenance: skill=stardust:dynamics · phase=plan draft · 2026-11-18T19:42:52.669Z · input stardust/.work/dynamics/b2/_dynamics.json (8 pages, 89 findings) · target probe https://main--7ccb8694--aemcoder.aem.page · reconciled against stardust/migrated -->
# Dynamic features — draft inventory (curate into `stardust/dynamic-features.md`)

One row per detected finding. Merge duplicates, drop noise, keep every axis honest. Columns: disposition = what we do · target = the delivery form (widget where no authored rows remain) · reproducibility = what it needs · status = where it stands (reference/triage.md).

| # | id | class | feature | pages | disposition | target | reproducibility | status | pattern | decision needed | notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | a-cms-app-settings-object-datalayer | A | CMS / app settings object dataLayer | 8/8 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 2 | a-unknown-third-party-host-www-google-com | A | unknown third-party host www.google.com | 7/8 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 3 | a-unknown-third-party-host-script-crazyegg-com | A | unknown third-party host script.crazyegg.com | 7/8 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 4 | a-unknown-third-party-host-cdn-segment-com | A | unknown third-party host cdn.segment.com | 7/8 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 5 | a-unknown-third-party-host-c-6sc-co | A | unknown third-party host c.6sc.co | 7/8 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 6 | a-unknown-third-party-host-ipv6-6sc-co | A | unknown third-party host ipv6.6sc.co | 7/8 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 7 | a-unknown-third-party-host-px-ads-linkedin-com | A | unknown third-party host px.ads.linkedin.com | 7/8 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 8 | a-unknown-third-party-host-epsilon-6sense-com | A | unknown third-party host epsilon.6sense.com | 7/8 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 9 | a-unknown-third-party-host-dev-visualwebsiteoptimizer-com | A | unknown third-party host dev.visualwebsiteoptimizer.com | 7/8 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 10 | a-unknown-third-party-host-api-segment-io | A | unknown third-party host api.segment.io | 7/8 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 11 | a-cms-app-settings-object-wp | A | CMS / app settings object wp | 7/8 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 12 | a-unknown-third-party-host-cta-service-cms2-hubspot-com | A | unknown third-party host cta-service-cms2.hubspot.com | 6/8 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 13 | a-unknown-third-party-host-js-callrail-com | A | unknown third-party host js.callrail.com | 6/8 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 14 | a-unknown-third-party-host-t-co | A | unknown third-party host t.co | 6/8 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 15 | a-unknown-third-party-host-pixel-config-reddit-com | A | unknown third-party host pixel-config.reddit.com | 6/8 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 16 | a-unknown-third-party-host-alb-reddit-com | A | unknown third-party host alb.reddit.com | 6/8 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 17 | a-unknown-third-party-host-api-claydar-com | A | unknown third-party host api.claydar.com | 6/8 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 18 | a-first-party-api-post-wp-admin-admin-ajax-php | A | first-party API POST /wp-admin/admin-ajax.php | 6/8 (reach 23/25) | data-fed | block | needs-business-decision | pending | off-origin-data | which tier for the target host; consumer on the migrated pages? | **dead on target (404)** |
| 19 | a-unknown-third-party-host-rum-collector-2-pingdom-net | A | unknown third-party host rum-collector-2.pingdom.net | 3/8 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 20 | a-unknown-third-party-host-sumome-com | A | unknown third-party host sumome.com | 3/8 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 21 | a-unknown-third-party-host-reddit-com | A | unknown third-party host reddit.com | 2/8 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 22 | a-unknown-third-party-host-hagen-challenges-cloudflare-com | A | unknown third-party host hagen.challenges.cloudflare.com | 1/8 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 23 | a-first-party-api-post-blog-wp-admin-admin-ajax-php | A | first-party API POST /blog/wp-admin/admin-ajax.php | 1/8 (reach 1/25) | data-fed | block | needs-business-decision | pending | off-origin-data | which tier for the target host; consumer on the migrated pages? | **dead on target (404)** |
| 24 | a-unknown-third-party-host-api-shelf-io | A | unknown third-party host api.shelf.io | 1/8 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 25 | f-form-backend-hubspot-forms | F | form backend: HubSpot forms | 6/8 | rebuild-native | block | needs-backend | pending | forms | production backend (vendor form id + field mapping) |  |
| 26 | f-form-backend-salesforce-pardot | F | form backend: Salesforce / Pardot | 6/8 | rebuild-native | block | needs-backend | pending | forms | production backend (vendor form id + field mapping) |  |
| 27 | f-form-protection-captcha-antibot | F | form protection: captcha / antibot | 1/8 | rebuild-native | block | needs-backend | pending | forms | production backend (vendor form id + field mapping) |  |
| 28 | f-form-remora-interest-form-no-action-js-wired-8-fields | F | form "remora-interest-form" → no action (JS-wired) (8 fields) | 1/8 | rebuild-native | block | needs-business-decision | pending | forms | production endpoint; interim capture ships now | regulated-pii: never auto-wire; submission blocked until a human configures the secured endpoint |
| 29 | f-form-less-control-group-in-input-dynamic-28-controls | F | form-less control group in input.dynamic (28 controls) | 1/8 | rebuild-native | widget | needs-backend | pending | forms | production endpoint; interim capture ships now |  |
| 30 | f-form-email-email-select-segment-origin-newsletter-signup-1 | F | form "email:email+select:segment" → origin /newsletter-signup (12 fields) | 1/8 | rebuild-native | block | needs-backend | pending | forms | production endpoint; interim capture ships now |  |
| 31 | i18n-locale-variants-iq-us | I18N | locale variants iq,us | 5/8 | rebuild-native | runtime | needs-business-decision | delivered-by-capture | locale-tree | scope of the locale trees | output already carries "https://apps.apple.com/us/app/dat-one/id" |
| 32 | i18n-locale-variants-iq-iq-iq-iq-iq | I18N | locale variants iq,iq,iq,iq,iq | 1/8 | rebuild-native | runtime | needs-business-decision | pending | locale-tree | scope of the locale trees |  |
| 33 | i18n-locale-variants-iq-us-us | I18N | locale variants iq,us,us | 1/8 | rebuild-native | runtime | needs-business-decision | delivered-by-capture | locale-tree | scope of the locale trees | output already carries "https://apps.apple.com/us/app/dat-one/id" |
| 34 | l-listing-candidate-swiper-wrapper-elementor-slides-12-cards | L | listing candidate swiper-wrapper elementor-slides (12 cards) | 1/8 | index-backed | block | needs-business-decision | pending | listing-index-backed | index-driven or editorially curated? |  |
| 35 | m-modal-trigger-aria-haspopup-chrome-only-button-content | M | modal trigger aria-haspopup (chrome only) → button:content | 8/8 (reach 78/25) | rebuild-native | runtime | self | delivered-by-capture | chrome-interaction | none (the header contract is the spec) | output already carries "javascript:void(0);" |
| 36 | s-site-search-form | S | site search form → / | 6/8 (reach 5/25) | index-backed | widget | self | pending | search-index-backed | none (corpus = the migrated pages; second corpora stay out) |  |
| 37 | s-site-search-form-blog | S | site search form → /blog/ | 1/8 (reach 5/25) | index-backed | widget | self | pending | search-index-backed | none (corpus = the migrated pages; second corpora stay out) |  |
| 38 | s-site-search-form-blog | S | site search form → /blog | 1/8 (reach 5/25) | index-backed | widget | self | pending | search-index-backed | none (corpus = the migrated pages; second corpora stay out) |  |
| 39 | s-site-search-form-js-submitted | S | site search form → (JS-submitted) | 1/8 (reach 5/25) | index-backed | widget | self | pending | search-index-backed | none (corpus = the migrated pages; second corpora stay out) |  |
| 40 | t-consent-onetrust | T | consent: OneTrust | 8/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | CMP domain script reuse on the new host |  |
| 41 | t-tag-manager-google-tag-manager | T | tag manager: Google Tag Manager | 7/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 42 | t-marketing-ad-retargeting-pixel | T | marketing: ad / retargeting pixel | 7/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 43 | t-unknown-third-party-host-j-6sc-co | T | unknown third-party host j.6sc.co | 7/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 44 | t-unknown-third-party-host-cdn01-basis-net | T | unknown third-party host cdn01.basis.net | 7/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 45 | t-analytics-google-analytics-ads | T | analytics: Google Analytics / Ads | 7/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 46 | t-unknown-third-party-host-b-6sc-co | T | unknown third-party host b.6sc.co | 7/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 47 | t-unknown-third-party-host-www-linkedin-com | T | unknown third-party host www.linkedin.com | 7/8 | embed-passthrough | embed | needs-business-decision | delivered-by-capture | consent-gated-tags | which tags run on the new host; property ids | output already carries "www.linkedin.com" |
| 48 | t-unknown-third-party-host-px4-ads-linkedin-com | T | unknown third-party host px4.ads.linkedin.com | 7/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 49 | t-rum-new-relic | T | RUM: New Relic | 7/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 50 | t-unknown-third-party-host-pixel-sync-sitescout-com | T | unknown third-party host pixel-sync.sitescout.com | 7/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 51 | t-unknown-third-party-host-pixel-sitescout-com | T | unknown third-party host pixel.sitescout.com | 7/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 52 | t-unknown-third-party-host-pixel-tapad-com | T | unknown third-party host pixel.tapad.com | 7/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 53 | t-unknown-third-party-host-sync-crwdcntrl-net | T | unknown third-party host sync.crwdcntrl.net | 7/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 54 | t-unknown-third-party-host-loadm-exelator-com | T | unknown third-party host loadm.exelator.com | 7/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 55 | t-unknown-third-party-host-rum-static-pingdom-net | T | unknown third-party host rum-static.pingdom.net | 6/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 56 | t-marketing-hubspot-tracking | T | marketing: HubSpot tracking | 6/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 57 | t-unknown-third-party-host-static-ads-twitter-com | T | unknown third-party host static.ads-twitter.com | 6/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 58 | t-unknown-third-party-host-tracking-g2crowd-com | T | unknown third-party host tracking.g2crowd.com | 6/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 59 | t-unknown-third-party-host-www-redditstatic-com | T | unknown third-party host www.redditstatic.com | 6/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 60 | t-unknown-third-party-host-static-claydar-com | T | unknown third-party host static.claydar.com | 6/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 61 | t-unknown-third-party-host-cdn-callrail-com | T | unknown third-party host cdn.callrail.com | 6/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 62 | t-unknown-third-party-host-ws-zoominfo-com | T | unknown third-party host ws.zoominfo.com | 6/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 63 | t-analytics-session-replay | T | analytics: session replay | 6/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 64 | t-unknown-third-party-host-cdn-claydar-com | T | unknown third-party host cdn.claydar.com | 6/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 65 | t-unknown-third-party-host-analytics-twitter-com | T | unknown third-party host analytics.twitter.com | 6/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 66 | t-unknown-third-party-host-tracking-api-g2-com | T | unknown third-party host tracking-api.g2.com | 6/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 67 | t-unknown-third-party-host-www-facebook-com | T | unknown third-party host www.facebook.com | 6/8 | embed-passthrough | embed | needs-business-decision | delivered-by-capture | consent-gated-tags | which tags run on the new host; property ids | output already carries "www.facebook.com" |
| 68 | t-unknown-third-party-host-track-hubspot-com | T | unknown third-party host track.hubspot.com | 6/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 69 | t-unknown-third-party-host-load77-exelator-com | T | unknown third-party host load77.exelator.com | 6/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 70 | t-unknown-third-party-host-c-bing-com | T | unknown third-party host c.bing.com | 5/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 71 | t-third-party-mount-div-data-id-tag-manager-injected-widget | T | third-party mount <div data-id> (tag-manager-injected widget) | 4/8 | embed-passthrough | embed | needs-credential | pending | embed-passthrough | vendor account ids stay the owner's |  |
| 72 | t-unknown-third-party-host-load-sumome-com | T | unknown third-party host load.sumome.com | 3/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 73 | t-unknown-third-party-host-rum-collector-2-pingdom-net | T | unknown third-party host rum-collector-2.pingdom.net | 3/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 74 | t-unknown-third-party-host-cdn-static-outgo-com | T | unknown third-party host cdn-static.outgo.com | 1/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 75 | t-unknown-third-party-host-api-shelf-io | T | unknown third-party host api.shelf.io | 1/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 76 | t-unknown-third-party-host-fei-pro-market-net | T | unknown third-party host fei.pro-market.net | 1/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 77 | t-unknown-third-party-host-us-u-openx-net | T | unknown third-party host us-u.openx.net | 1/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 78 | t-unknown-third-party-host-ce-lijit-com | T | unknown third-party host ce.lijit.com | 1/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 79 | t-unknown-third-party-host-image2-pubmatic-com | T | unknown third-party host image2.pubmatic.com | 1/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 80 | t-third-party-mount-div-data-element-type-tag-manager-inject | T | third-party mount <div data-element_type> (tag-manager-injected widget) | 1/8 | embed-passthrough | embed | needs-credential | pending | embed-passthrough | vendor account ids stay the owner's |  |
| 81 | t-unknown-third-party-host-b9xrssb9dpwr-statuspage-io | T | unknown third-party host b9xrssb9dpwr.statuspage.io | 1/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 82 | t-unknown-third-party-host-browser-sentry-cdn-com | T | unknown third-party host browser.sentry-cdn.com | 1/8 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 83 | v-iframe-without-src-runtime-injected-embed | V | iframe without src (runtime-injected embed) | 8/8 | embed-passthrough | embed | needs-human-capture | pending | embed-passthrough | resolve the runtime src from a rendered capture |  |
| 84 | v-video-hosted-player | V | video: hosted player | 1/8 | embed-passthrough | content | self | pending | media-as-url | none (player ids are public) |  |
| 85 | x-sign-in-account-links | X | sign-in / account links | 7/8 | decided-out | — | needs-backend | delivered-by-capture | decided-out | auth / commerce on the new host? | output already carries "https://outgo.dat.com/help-category/outg" |
| 86 | x-commerce-signals-cart-false-prices-10 | X | commerce signals (cart: false, prices: 10) | 1/8 | decided-out | — | needs-backend | pending | decided-out | auth / commerce on the new host? |  |
| 87 | chrome-drawer | M | header drawer: Toggle navigation (chrome only) | 1/1 | rebuild-native | runtime | self | pending | chrome-interaction | none (the header contract is the spec) |  |
| 88 | chrome-menu | M | header menu: Products, Solutions, Resources (chrome only) | 1/1 | rebuild-native | runtime | self | pending | chrome-interaction | none (the header contract is the spec) |  |
| 89 | chrome-search | S | header search: search (chrome only) | 1/1 | index-backed | widget | self | pending | search-index-backed | none (results from the query index; overlay and typeahead per the contract) |  |

## Triage

- **Ships autonomously (reproducibility `self`):** 10 row(s) — read-settings, search-index-backed, media-as-url, chrome-interaction.
- **One owner decision batch:** 72 row(s) — inspect the XHR, add a vendor row · which tier for the target host; consumer on the migrated pages? · production backend (vendor form id + field mapping) · production endpoint; interim capture ships now · scope of the locale trees · index-driven or editorially curated?.
- **Already delivered by the capture pipeline:** 6 row(s) — no work.
- **Host-bound on the target:** 2 of 2 probed API paths — the off-origin data work.
- **Martech:** OneTrust · 0/2 route(s) enabled by the owner — `stardust/martech-handoff.md`.

## Phases

- **tags** — 41
- **detect** — 22
- **forms** — 6
- **interactive** — 4
- **search** — 4
- **locale wave** — 3
- **embeds** — 3
- **off-origin data** — 2
- **register** — 2
- **listings** — 1
- **media** — 1
