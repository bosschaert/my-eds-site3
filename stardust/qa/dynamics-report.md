# Dynamics parity check — https://main--7ccb8694--aemcoder.aem.live — 2026-11-19T07:16:11.850Z

Replayed 17 checks over 15 features · pass 17 · fail 0. Flows, not presence.

| feature | class | status | check | result | detail | third-party requests |
|---|---|---|---|---|---|---|
| header mega menu: Products / Solutions / Resources | M | done | dom-count | PASS | 3 × header .site-nav-item-mega > .site-nav-link[aria-expanded] (min 3) | www.dat.com:200×4 |
| header mega menu: Products / Solutions / Resources | M | done | dom-count | PASS | 43 × header .site-nav-item-mega a (min 40) | www.dat.com:200×3 |
| header mobile drawer (Toggle navigation) | M | done | dom-count | PASS | 1 × header button.site-nav-toggle[aria-expanded] (min 1) | www.dat.com:200×4 |
| site search: header search modal + /help search box | S | interim | dom-count | PASS | 1 × header form.search-modal-form[role="search"][action="https://www.dat.com/"] input[name="s"] (min 1) | www.dat.com:200×4 |
| site search: header search modal + /help search box | S | interim | dom-count | PASS | 1 × .s-search form[role="search"] input[name="search"] (min 1) | www.dat.com:200×3 |
| blog / resources listing search boxes (sticky + inline) | S | pending fix | dom-count | PASS | 2 × .blog-top form[role="search"][action^="https://www.dat.com"] (min 1) | www.dat.com:200×3 |
| blog / resources card listings, filter sidebar, home awards slider | L | interim | dom-count | PASS | 12 × .blist article.bcard (min 12) | www.dat.com:200×3 |
| blog / resources card listings, filter sidebar, home awards slider | L | interim | dom-count | PASS | 12 × .blist article.bcard (min 12) | www.dat.com:200×3 |
| blog / resources card listings, filter sidebar, home awards slider | L | interim | dom-count | PASS | 9 × .blog-top article (min 9) | www.dat.com:200×3 |
| blog / resources card listings, filter sidebar, home awards slider | L | interim | dom-count | PASS | 12 × .awards .awards-track > * (min 12) | www.dat.com:200×4 |
| video: Wistia hosted player | V | done | video-plays | PASS | iframe/video: true · no <video> · playback requests 24 (ok) | www.dat.com:200×4 fast.wistia.net:200×13 browser.sentry-cdn.com:200×1 embed-ssl.wistia.com:200×1 fast.wistia.com:200×1 distillery.wistia.com:204×2 pipedream.wistia.com:200×3 embed-cloudfront.wistia.com:200×24 fg8vvsvnieiv3ej16jby.litix.io:200×1 |
| video: Wistia hosted player | V | done | video-plays | PASS | iframe/video: true · no <video> · playback requests 24 (ok) | www.dat.com:200×4 fast.wistia.net:200×12 browser.sentry-cdn.com:200×1 embed-ssl.wistia.com:200×1 fast.wistia.com:200×1 distillery.wistia.com:204×3 pipedream.wistia.com:200×3 embed-cloudfront.wistia.com:200×24 |
| tags / analytics / consent: OneTrust, 2 GTM containers and every tag host they load (incl. runtime-injected tracking iframes) | T | scaffolded-awaiting-owner | martech | PASS | no tag host requested (43 gated · 1 cross-site host(s) blocked) |  |
| tags / analytics / consent: OneTrust, 2 GTM containers and every tag host they load (incl. runtime-injected tracking iframes) | T | scaffolded-awaiting-owner | martech | PASS | no tag host requested (43 gated · 1 cross-site host(s) blocked) |  |
| tags / analytics / consent: OneTrust, 2 GTM containers and every tag host they load (incl. runtime-injected tracking iframes) | T | scaffolded-awaiting-owner | martech | PASS | no tag host requested (43 gated · 1 cross-site host(s) blocked) |  |
| no uncaught page errors on archetypes | X | done | no-page-errors | PASS | none on 5 page(s) |  |
| martech: consent + tag routing | T | scaffolded-off | martech | PASS | no tag host requested (2 gated · 1 cross-site host(s) blocked) |  |

## Features without checks

- lead / factoring interest form (home hero-form) + vendor form backends (F) — scaffolded-awaiting-owner · owner: name the endpoint for the remora/factoring interest form: HubSpot form id + field mapping, Pardot form handler, or the outgo remora API; and the captcha/antibot (Cloudflare Turnstile) site key
- newsletter signup form (/newsletter-signup) (F) — scaffolded-awaiting-owner · owner: name the newsletter subscription endpoint (HubSpot / Pardot list) and the segment/topic field mapping
- WordPress runtime: wp settings object + POST /wp-admin/admin-ajax.php (A) — decided-out · owner: confirm no admin-ajax consumer must survive (e.g. listing load-more) — else it moves under listings-static L-1
- locale variants /iq and /us app-store links (I18N) — decided-out · owner: scope of the locale trees (migrate /iq, keep on source, or drop)
- sign-in / account links (DAT One login, outgo account) (X) — decided-out
- commerce signals (10 price strings, no cart) (X) — decided-out · owner: revisit at rollout: who edits prices (authored copy vs a price sheet)
