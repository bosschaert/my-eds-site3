# Dynamics parity check — https://main--d6e3395a--aemcoder.aem.live — 2026-11-08T23:38:25.161Z

Replayed 8 checks over 9 features · pass 8 · fail 0. Flows, not presence.

| feature | class | status | check | result | detail | third-party requests |
|---|---|---|---|---|---|---|
| home key-visual and app carousels (client-rendered slots, listing candidates) | CR | done | dom-count | PASS | 6 × .hero-carousel img (min 2) |  |
| home key-visual and app carousels (client-rendered slots, listing candidates) | CR | done | dom-count | PASS | 16 × .news-tabs a (min 6) |  |
| help floating menu / SP menu (client-rendered submenu slots) | CR | done | dom-count | PASS | 635 × .floating-menu__list-item (min 1) |  |
| navigation data file (get_navi.json) | D | done | dom-count | PASS | 711 × header a (min 10) |  |
| site search form (vendor-hosted results, search.www.mizuhobank.co.jp) | S | done | dom-count | PASS | 2 × form[action^='https://search.www.mizuhobank.co.jp'] (min 1) |  |
| J-Stream consultation video (runtime-injected iframe) | V | interim | click-dialog | PASS | dialog 1440px · heading "" · 0 fields · Escape closes: true |  |
| no uncaught page errors on every template | X | done | no-page-errors | PASS | none on 4 page(s) |  |
| martech: consent + tag routing | T | scaffolded-off | martech | PASS | no tag host requested (1 gated · 0 cross-site host(s) blocked) |  |

## Features without checks

- analytics, tag manager, chat and session tools (GTM, GA/Ads, KARTE, bedore, USERGRAM, nakanohito, Yahoo, Bing, Cloudflare insights) (T) — scaffolded-awaiting-owner · owner: enable each martech contract part (stardust/martech-contract.json) once consent and production hosts are confirmed
- sign-in / account links (X) — decided-out
