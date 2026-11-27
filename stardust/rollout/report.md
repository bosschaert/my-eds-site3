# Rollout report — www.vwfs.ch → aem-eds (2026-11-26)

```
rollout — https://www.vwfs.ch/ → aem-eds (aemcoder/0d9f1b56@main, published on main--0d9f1b56--aemcoder.aem.live)
Pages       18 total · 18 verified · 0 deployed · 0 pending · 0 content-pending · 0 stale
Templates   4 page types (landing 4/4 · program 7/7 · static 6/6 · form 1/1)
Blocks      8 total · 8 converted/deployed · 0 pending (+ header, footer foundation)
Quality     health 100/100 · open P1 0 / P2 0 / P3 0 (27 source-parity rows, informational)
Pixel table prototypes 4/4 PASS · deployed 1440 18/18 delivered (11 PASS + 7 overrides; pixel-only 18/18) · 360 18/18 (same) · wide 2560 18/18 PASS — gates/{prototypes,all}-1440/summary.md, all-360, wide-2560
To deliver  none
Content     0 pages awaiting content track
```

Overrides (7, all the same register entry): the source's obfuscated e-mail link `javascript:sendEmail(…)` is delivered as `mailto:info@vwfs.ch` with the same visible text — DA cannot store `javascript:` URLs.

Worst pixel row: /de/impressum 4.64 % (1440) / 4.54 % aligned (360) — DA collapses the source's blank lines in the address block, Δh 59 px; within the roster tolerance, logged as a residual.

## Dynamic parity (stardust/qa/dynamics-report.md)

| feature | status | replay on aem.live |
|---|---|---|
| hero (one slide) | done — static snapshot | PASS ×3 pages |
| Kontaktformular | interim — UI rebuilt, submission disconnected with notice | PASS (11 controls, submit, status notice); **owner:** backend endpoint + reCAPTCHA key |
| Topics accordion | done | PASS (4 headings) |
| fr / it locale trees | interim — home pages delivered | PASS (localised nav); **owner:** scope of fr/it subpages |
| Google Maps API | done — no consumer on the planned pages | — |
| Adobe Launch, GA4, Civic consent | scaffolded-awaiting-owner — carried over, every contract part disabled | martech gate PASS (0 tag hosts requested) |
| page errors | done | PASS (6 pages, 0 exceptions) |

## Site assembly

- Redirects sheet (16 rows, published): `/`, `/index.html` → `/de/` (the source root 302s there); the 14 source-form `/de/<page>/` URLs → `/de/<page>`.
- Served sitemap: 17 documents = 18 pages minus the `/` redirect alias; chrome documents noindex.
- Links: 96 hrefs checked; internal all 200; uncaptured fr/it subpages and 3 PDFs point at www.vwfs.ch (outside the fixed 18-page scope).

## Owner decisions open

1. Contact form backend (endpoint, field mapping) and a reCAPTCHA site key for the new host.
2. Turning on Adobe Launch / GA4 / Civic consent — see stardust/martech-handoff.md.
3. Whether to migrate the fr/it subpages (currently linked to www.vwfs.ch).
