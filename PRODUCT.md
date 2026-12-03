<!-- stardust:provenance writtenBy=stardust:extract writtenAt=2026-11-08T19:25:00Z mode=prep sources=stardust/current/pages/*.json,stardust/current/_brand-extraction.json -->
# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Retail (個人) customers of Mizuho Bank in Japan: people opening an account, existing account holders using
インターネットバンキング（みずほダイレクト）, and customers looking for help, phone numbers or FAQ answers
(the 困ったときは help section). The header's 個人／法人 switch shows corporate customers are served elsewhere.

## Product Purpose

The retail portal of みずほ銀行: product discovery (口座開設, 支払う・使う, ローン, 貯める・増やす, 備える, 学ぶ・考える)
and customer support. The help section routes customers to the right FAQ, phone line or form per service.

## Positioning

_provenance: inferred — basis: home hero "あなたの毎日に、新しい5つのナットクを" and the help-hub structure._
A trusted mega-bank presenting everyday banking as approachable and convenient ("来店不要・スマホで完結"), with
dense, practical support content.

## Capabilities and Constraints

- Site search (SyncSearch suggest form in the header on every page).
- Login entry (みずほダイレクト) behind the header ログイン button.
- Chatbot float (bedore web agent) and an FAQ floating band on help pages.
- Analytics/tags: Google Tag Manager, GA4, Yahoo tag, KARTE, Usergram, nakanohito (captured in `_crawl-log.json#dynamicSurface`).

## Brand Commitments

- Register: `brand` (portal/marketing home) with `product`-like utility in the help section.
- Personality observed: trustworthy, orderly, friendly; navy #08287f + royal blue #285ae1 on white and pale blue (#f0f4ff).
- Anti-references observed: no dark mode, no heavy imagery on utility pages, no decorative type.

## Evidence on Hand

- `stardust/current/pages/<slug>.json|html` — 10 live-rendered pages (Playwright).
- `stardust/current/assets/screenshots/` — full-page captures.
- `stardust/current/assets/css/` — the source stylesheets (common2024/css/common.css, top/css/style.css).
- `stardust/current/assets/media/` — images the pages load.
- `stardust/current/_computed-styles.json`, `_brand-extraction.json`, `_crawl-log.json`.

## Product Principles

_provenance: inferred — basis: the help-page component system (section__*, accordion, phone panels)._
1. Get the customer to the right contact channel fast.
2. Consistent component vocabulary across support pages.
3. Plain, polite Japanese copy (お客さま, ご確認ください).

## Accessibility & Inclusion

A sign-language interpretation service (手話通訳サービス) has a dedicated page; root font size 62.5% with rem-based type.
