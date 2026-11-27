<!-- stardust:provenance
  writtenBy: stardust:extract
  writtenAt: 2026-11-26T13:30:00Z
  mode: descriptive (current state of https://www.vwfs.ch/, --prep, replica flow)
  readArtifacts:
    - stardust/current/_brand-extraction.json
    - stardust/current/pages/*.json (18 live Playwright renders)
    - stardust/current/_crawl-log.json
  synthesizedInputs: []
  stardustVersion: 0.46.8
-->
# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

_provenance: inferred. Basis: navigation labels, product copy and the contact form's request types._

- **Owners and lessees of VW Group vehicles in Switzerland** (VW, VW Nutzfahrzeuge, Audi, Skoda, SEAT, Cupra). They want car, warranty-extension or lease-payment insurance arranged through their brand partner garage. The copy addresses them formally ("Sie", "Fahrzeughalterinnen und Fahrzeughalter").
- **Drivers of other brands** have a dedicated section ("Versicherung für alle anderen Marken" on /de/autoversicherung/, CTA "Jetzt Angebot anfordern").
- **Partner garages and cooperation partners** (/de/partnergaragen/, /de/kooperationen/) and **job seekers** ("Offene Stellen" on /de/unternehmen/) are secondary audiences.
- Users are trilingual: German is the primary language with the full page set, and French and Italian home pages exist (/fr/, /it/).

## Product Purpose

The site is the insurance-services front of Volkswagen Financial Services Schweiz AG (Alte Steinhauserstrasse 12, 6330 Cham). It presents three products: Autoversicherung (car insurance, including reduced deductible, cover for belongings and Europe-wide breakdown help with a replacement car), Garantieversicherung (CarLife / CarLife Plus follow-on warranty, plus "Perfect" for non-represented and third-party brands) and Ratenversicherung (lease-payment protection against unemployment, illness or accident). It routes visitors to the brand partner garage, an online premium calculator page and a contact form. Success, as the page structure implies, is a premium calculation, a quote request or a contact.

## Positioning

The hero says "Wir versichern, was Sie bewegt." / "Nous assurons votre mobilité." / "Assicuriamo l'energia che vi muove." The site positions VWFS as a brand-native insurer that a neighbor cannot copy: "Alles aus einer Hand", from vehicle purchase to insurance through the Marken-Partnergarage, with repairs using only original parts and exclusive benefits for customers of the group brands. The group-brand logo strip repeated on 8 pages reinforces this.

## Capabilities and Constraints

- 18 captured pages: de home + 13 German content pages, fr and it home pages, and the root URL (redirects to /de/). The fr/it home pages link 14 further localized pages each that were not captured (`_crawl-log.json#captureGaps`).
- The CMS is Umbraco (media under /media/<id>/ with query-string image processing; Umbraco Forms with Google reCAPTCHA v2 on /de/kontakt/). The front end is Bootstrap 3, slick-carousel, FontAwesome 4.5 and Google Fonts Merriweather Sans. A Bronson VWFS UI-extension stylesheet is linked but unused.
- The /de/praemienrechner/ page shows a hero, an intro and logo strips. No calculator widget was rendered in the capture.
- Downloadable PDFs (Art. 45 VAG customer information, code of conduct, Perfect warranty folder) are linked from download boxes.
- The header has no menus (header contract: 0 controls). Navigation is a flat six-item row plus sticky Prämienrechner/Kontakt tabs.
- The email link uses an obfuscated `javascript:sendEmail(...)` handler.

## Brand Commitments

- **Register:** `brand` (marketing/brochure: photo heroes, promise copy, product teasers, benefit lists, no authentication).
- **Name and assets:** "Volkswagen Financial Services Schweiz AG" (alt text "VVD Suisse"). Wordmark logo PNG 410×40 (`stardust/current/assets/logo.png`), favicon PNG (`stardust/current/assets/favicon.png`).
- **Personality (observed):** reassuring, fair, competent, close to the customer. The customer-promise values are Kundennähe, Höchstleistung, Verantwortung, Respekt, Erneuerungsfähigkeit, Werte schaffen and Nachhaltigkeit. Tone guess: professional-warm (heuristic).
- **Voice:** formal "Sie", short declarative benefit lines ("Sie zahlen weniger.", "Sie bleiben mobil."), Swiss German orthography ("Mass", "ausschliesslich").
- **Visual identity:** petrol navy #004666, steel blue #80b0c8, olive CTA #95a946, Merriweather Sans, and sunlit lifestyle car photography.
- **Observed anti-references:** no gradients, no elevation shadows, no rounded cards, no uppercase headings. Benefit icons are custom illustrations; FontAwesome is used only for utility glyphs (social, calculator, PDF, arrows).

## Evidence on Hand

- Page records and rendered HTML: `stardust/current/pages/<slug>.json` / `.html` (18; typed `slots` per page).
- Screenshots: `stardust/current/assets/screenshots/<slug>.png`.
- Brand surface: `stardust/current/_brand-extraction.json`. Computed styles: `stardust/current/_computed-styles.json`. The census lacks /de/kontakt/ entirely, /de/impressum/ at 360 and /de/kooperationen/ at 1440 because of timeouts.
- Fonts: `stardust/current/assets/fonts/` (Merriweather Sans latin + latin-ext woff2, normal + italic, OFL).
- Logo and favicon: `stardust/current/assets/logo.png`, `stardust/current/assets/favicon.png`.
- Header contract: `stardust/chrome/header-contract.json`.
- Not captured, so do not fabricate: the fr/it content pages, the premium-calculator widget, PDF contents, testimonials or press (the site has none), and photo assets downloaded locally (they are referenced by URL only).

## Product Principles

_provenance: inferred. Basis: recurring copy and page structure._

1. **One hand from car to cover.** Insurance is presented as part of the brand-garage relationship, not as a standalone product.
2. **Simple answers.** "Wir haben auf jede Ihrer Versicherungsfragen eine einfache Antwort." Pages are short, and benefits come in 3–7 one-line tiles.
3. **Always reachable.** The calculator and contact tabs are on every page, and phone, email and address appear on home and contact.
4. **Fair and transparent.** Legal disclosures (Art. 45 VAG, code of conduct, data protection) are first-class footer pages with downloadable PDFs.

## Accessibility & Inclusion

_provenance: inferred._ Three languages (de/fr/it) must stay at parity. Observed issues to carry into migration decisions: 40 of 99 images use file names as alt text (e.g. "shutterstock_387127942-2.jpg"). Body text is #4c5356 at weight 300 / 16px on white (7.84:1, passes AA). Steel-blue #80b0c8 link text on white is 2.34:1, and white on the #95a946 button is 2.61:1. Both fail WCAG AA for normal text. The email link depends on JavaScript.
