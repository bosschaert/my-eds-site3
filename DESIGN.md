<!-- stardust:provenance
  writtenBy: stardust:extract
  writtenAt: 2026-11-26T13:20:00Z
  mode: descriptive (current state of https://www.vwfs.ch/, --prep, replica flow)
  readArtifacts:
    - stardust/current/_brand-extraction.json
    - stardust/current/_computed-styles.json
    - stardust/current/pages/*.json (18 live Playwright renders)
    - stardust/chrome/header-contract.json
  synthesizedInputs: []
  stardustVersion: 0.46.8
-->
---
name: Volkswagen Financial Services Schweiz AG
description: Insurance services for VW Group vehicle owners in Switzerland — "Wir versichern, was Sie bewegt."
colors:
  petrol-navy: "#004666"
  steel-blue: "#80b0c8"
  cta-olive: "#95a946"
  cta-olive-hover: "#758537"
  cta-olive-hover-border: "#6f7e34"
  slate-text: "#4c5356"
  ink: "#333333"
  paper: "#ffffff"
  mist-grey: "#eeeff0"
  hairline: "#cbcccc"
  caption-veil: "rgba(255, 255, 255, 0.7)"
  icon-bar-grey: "#888888"
typography:
  hero-caption-title:
    fontFamily: "\"Merriweather Sans\", Arial, sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: "60px"
    letterSpacing: "normal"
  hero-subtitle:
    fontFamily: "\"Merriweather Sans\", Arial, sans-serif"
    fontSize: "30px"
    fontWeight: 300
    lineHeight: "50px"
    letterSpacing: "normal"
  statement:
    fontFamily: "\"Merriweather Sans\", Arial, sans-serif"
    fontSize: "35px"
    fontWeight: 300
    lineHeight: "54px"
    letterSpacing: "normal"
  headline:
    fontFamily: "\"Merriweather Sans\", Arial, sans-serif"
    fontSize: "28px"
    fontWeight: 400
    lineHeight: "32px"
    letterSpacing: "normal"
  section-title:
    fontFamily: "\"Merriweather Sans\", Arial, sans-serif"
    fontSize: "25px"
    fontWeight: 400
    lineHeight: "27px"
    letterSpacing: "normal"
  subhead:
    fontFamily: "\"Merriweather Sans\", Arial, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: "20px"
    letterSpacing: "normal"
  tile-title:
    fontFamily: "\"Merriweather Sans\", Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: "20px"
    letterSpacing: "normal"
  body:
    fontFamily: "\"Merriweather Sans\", Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 300
    lineHeight: "22px"
    letterSpacing: "normal"
  nav:
    fontFamily: "\"Merriweather Sans\", Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    letterSpacing: "normal"
  button:
    fontFamily: "\"Merriweather Sans\", Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    letterSpacing: "normal"
rounded:
  none: "0px"
  sm: "3px"
  md: "5px"
spacing:
  button-y: "6px"
  button-x: "12px"
  caption-bleed: "12px"
  caption-bleed-narrow: "7px"
components:
  button-primary:
    backgroundColor: "{colors.cta-olive}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "6px 12px"
  button-primary-hover:
    backgroundColor: "{colors.cta-olive-hover}"
    textColor: "{colors.paper}"
  button-download:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.petrol-navy}"
    rounded: "{rounded.sm}"
  hero-caption-title:
    backgroundColor: "{colors.petrol-navy}"
    textColor: "{colors.paper}"
    typography: "{typography.hero-caption-title}"
    rounded: "{rounded.none}"
  hero-caption-subtitle:
    backgroundColor: "{colors.caption-veil}"
    textColor: "{colors.petrol-navy}"
    typography: "{typography.hero-subtitle}"
  sticky-tab-calculator:
    backgroundColor: "{colors.steel-blue}"
    textColor: "{colors.paper}"
    typography: "{typography.nav}"
  sticky-tab-contact:
    backgroundColor: "{colors.petrol-navy}"
    textColor: "{colors.paper}"
    typography: "{typography.nav}"
  download-box:
    backgroundColor: "{colors.steel-blue}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
  social-strip:
    backgroundColor: "{colors.mist-grey}"
    textColor: "{colors.slate-text}"
  footer:
    backgroundColor: "{colors.petrol-navy}"
    textColor: "{colors.paper}"
  nav-link:
    textColor: "{colors.slate-text}"
    typography: "{typography.nav}"
  nav-link-hover:
    textColor: "{colors.steel-blue}"
  text-link:
    textColor: "{colors.steel-blue}"
  text-link-hover:
    textColor: "{colors.petrol-navy}"
---

# Design System: Volkswagen Financial Services Schweiz AG

_Descriptive snapshot of the live site (https://www.vwfs.ch/, captured 2026-11-26). It records what is, not what should be._

## Overview

**Creative North Star: "Navy Caption on a Sunlit Road"**

The site is a calm, corporate insurance brochure for VW Group drivers in Switzerland. Every page except three utility pages (Art. 45 VAG, Verhaltensgrundsätze, Sitemap) opens on a 460px, full-bleed lifestyle photo: people in cars, often convertibles, in warm sunlight. A short caption sits in the lower left as a stack of two highlight strips, a solid petrol-navy box with a white title and a translucent white strip with a large, light navy promise. The rest of the page is quiet: white ground, one sans family (Merriweather Sans) used light for body and regular for headings, petrol navy for every heading, and thin grey hairlines between columns.

Density is low and content is short. Sections are stacked Bootstrap 3 modules inside a centred container: an intro text, a row of icon tiles, the group-brand logo strip, a wide image teaser, and a download box. Conversion is handled by system chrome rather than page content. Two sticky tabs on the right edge ("Prämienrechner", "Kontakt") appear on every page, and an olive-green button is the only saturated call to action. Color is used for roles, not decoration: navy carries the brand, steel blue marks links and secondary surfaces, green marks the CTA.

The site uses no gradients, no elevation shadows and almost no rounding. The one recurring trick is `box-shadow` used as horizontal padding on the hero caption strips (±12px solid spread). It makes the highlight boxes bleed past their text.

**Key Characteristics:**
- Full-bleed 460px photo hero with a stacked navy/veil caption in the lower left, on 14 of 17 distinct pages.
- One family, Merriweather Sans: 300 body, 400 headings, 600/700 for small titles. All headings are petrol navy.
- Three-color role system: petrol navy #004666 (brand), steel blue #80b0c8 (links, secondary), olive #95a946 (CTA).
- Square geometry. 5px radius only on buttons, 3px on the download button, 0 everywhere else.
- Persistent right-edge sticky tabs, a grey social strip and a navy footer on every page.
- Trilingual (de/fr/it). The same templates are reused with localized copy.

## Colors

A restrained cool palette: petrol navy and steel blue on white, with one olive-green accent kept for buttons.

### Primary
- **Petrol Navy** (#004666): every heading (h1–h4), the hero caption title box, the footer band, the sticky "Kontakt" tab, the active language link and the hover target for links. It covers 5.38 Mpx² of surface across the crawl (census `aggregate.colors[2]`, e.g. https://www.vwfs.ch/de/ `#wir-versichern-was-sie-bewegt h1`).

### Secondary
- **Steel Blue** (#80b0c8): text links and inactive language links, top-nav hover, the sticky "Prämienrechner" tab and the PDF download boxes (census `aggregate.colors[1]`, e.g. /de/sitemap/ nav links). It also fills the icon-tile illustrations.

### Tertiary
- **CTA Olive** (#95a946): background and border of `.btn-success` buttons ("Hier mehr erfahren", "Jetzt Angebot anfordern", "Ihre Leistungen im Detail"). On hover the fill turns #758537 with border #6f7e34. Only 16 button instances across the crawl (census `aggregate.hover[3]`).

### Neutral
- **Paper** (#ffffff): page ground, header bar, and text on navy/steel/olive fills.
- **Slate Text** (#4c5356): body copy and top-nav links.
- **Ink** (#333333): advantage list items on the landing pages.
- **Mist Grey** (#eeeff0): the social strip, the advantages box and the sitemap band.
- **Hairline** (#cbcccc): 1px column dividers (`col-border-horizontal`), accordion row borders, logo-strip cells.
- **Caption Veil** (rgba(255,255,255,0.7)): the translucent strip behind the hero subtitle.

### Named Rules
**The Navy Headings Rule.** Every heading on the site, h1 through h4, is #004666. Headings never take steel blue, green or slate.
**The One Green Rule.** Olive #95a946 appears only as a button fill/border. It is never used for text, icons or surfaces.

## Typography

**Display Font:** Merriweather Sans (with Arial, sans-serif)
**Body Font:** Merriweather Sans (with Arial, sans-serif)

**Character:** A humanist sans with slightly calligraphic terminals. Light 300 body and large 300 display lines read soft and friendly. Regular 400 headings stay understated. Weights are requested from Google Fonts at 300/400/700/800 (normal and italic).

### Hierarchy
- **Statement** (300, 35px, 54px; 20px/40px at 360): the large promise inside the image teaser ("Wir haben auf jede Ihrer Versicherungsfragen eine einfache Antwort.").
- **Hero subtitle** (300, 30px, 50px): the promise line on the hero veil strip, in navy.
- **Headline / h1** (400, 28px, 32px): the first module heading under the hero.
- **Section title / h2** (400, 25px, 27px; 18px inside the teaser at 360): module headings.
- **Hero caption / h3** (400, 20px, 60px): white on the navy caption box. Content h3 is 700, 20px, 20px.
- **Tile title / h4** (600, 18px, 20px): icon-tile and teaser-card titles. 600 is not a loaded face, so the browser resolves it to 700.
- **Body** (300, 16px, 22px): paragraphs and lists in #4c5356.
- **Nav / Label** (700, 16px): top-nav links, sticky tabs and footer links. No uppercase anywhere: 0% of 80 headings are uppercase. The only uppercase use is the sitemap band (`.text-uppercase`).

### Named Rules
**The Light Promise Rule.** Large promise lines (30–35px) are set in weight 300, never bold. Emphasis comes from size and the navy/veil strip, not weight.

## Layout

The layout is a Bootstrap 3 grid: a centred `.container` with `.row`/`.col-sm-*` columns. A section is a `.module` (`p-y-0`/`p-t-0`), optionally wrapped in `.module-theme` with `.module-background`/`.module-overlay` for themed bands (`-secondary` is the navy footer, `-primary` is themed). The fixed header is 131px tall at 1440 (`navbar-fixed-top`). Below it, the hero slider (slick, one slide, arrows hidden) is a 1920×460 focal-point crop. Content modules use 2-, 3- and 6-column patterns: two teaser cards (`col-sm-6`), three icon tiles or three contact columns (`col-sm-4`), and six logos (`col-xs-6 col-sm-3 col-md-2`). Columns are separated by 1px #cbcccc hairlines, not gaps or cards. At 360 the columns stack, the hero subtitle stays 30px/50px and the teaser statement drops to 20px/40px. The census recorded no padding or gap histogram, so the spacing scale was not measured. The container cap is measured by cap-probe (`extensions.breakpoints`).

## Elevation & Depth

The system is flat. No elevation shadows, gradients or blur appear anywhere in the crawl. Depth comes from photography and tonal bands: white content, a mist-grey social strip and a navy footer. The only `box-shadow` values are flat solid spreads that widen the hero caption highlight boxes horizontally.

### Shadow Vocabulary
- **Caption bleed, navy** (`box-shadow: rgb(0,70,102) 12px 0 0 0, rgb(0,70,102) -12px 0 0 0`): the hero caption title box. 24 elements.
- **Caption bleed, veil** (`box-shadow: rgba(255,255,255,0.7) 12px 0 0 0, rgba(255,255,255,0.7) -12px 0 0 0`): the hero subtitle strip. 21 elements. A 7px variant has 10 elements.

### Named Rules
**The Flat Brochure Rule.** Surfaces never float. Separation is a hairline, a tonal band or a photo edge.

## Shapes

The form language is rectangular. Photos, bands, tiles, teaser cards and download boxes all have square corners. Two radii exist: 5px on `.btn` buttons and the mobile hamburger toggle (31 elements), and 3px on the inner button of the download box (6). The 1px radius in the census belongs only to the hamburger icon bars. Icon tiles carry a `.circle` wrapper class, but the census recorded no circular radius, so the round shapes are in the icon artwork itself. Borders are single 1px #cbcccc vertical dividers.

## Components

### Buttons
- **Shape:** gently squared (5px).
- **Primary:** olive #95a946 fill with a 1px #95a946 border, white Merriweather Sans 400 16px, padding 6px 12px. No shadow, no uppercase.
- **Hover / Focus:** fill #758537, border #6f7e34 (Bootstrap `btn-success` darkening). No focus styling was captured.
- **Download button:** a white `btn-default` inside the steel-blue download box, navy text, `fa-arrow-circle-o-right` icon, 3px radius, label "Jetzt downloaden".

### Cards / Containers
- **Corner Style:** square (0).
- **Background:** transparent on white. The advantages box is mist grey (#eeeff0) and the download box is steel blue (#80b0c8).
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** 1px #cbcccc vertical hairlines between sibling columns only.
- **Internal Padding:** not measured by the census.

### Inputs / Fields
- **Style:** only on /de/kontakt/ (Umbraco Forms, two-column fieldsets, dropdowns for salutation and request type, reCAPTCHA v2, "Senden" button). The computed-style census timed out on that page at both widths, so field tokens are not captured.

### Navigation
- **Header:** fixed white bar, 131px at 1440. The VWFS Schweiz wordmark (410×40 PNG) is centred. The de | fr | it language list sits top right (active navy, others steel blue). A hairline rule (`.nav-header-border`) sits above a centred single row of six text links (Slate Text 700 16px, hover steel blue, active underlined). There are no dropdowns or mega menus (header contract: 0 controls at 390 and 1440). Below the breakpoint, a hamburger (`.navbar-toggle`, three #888 bars) collapses the row.
- **Sticky side tabs:** `nav.sidebar-nav`, fixed to the right edge (105×140 at y=380). "Prämienrechner" (fa-calculator, steel blue) is stacked above "Kontakt" (fa-at, navy), with white 700 labels. On every page.
- **Footer:** a mist-grey social strip (four columns of FontAwesome icon + "VWFS auf Facebook/Xing/LinkedIn/Youtube"), then a solid navy band with a centred pipe-divided row of 8 white links and the copyright line.

### Hero Caption (signature)
A full-bleed CSS-background photo (1920×460 focal crop) with a lower-left stack: the h3 title in a navy box (white 20px/60px, extended ±12px by box-shadow) above the subtitle on a rgba(255,255,255,0.7) strip (navy 30px/300/50px, same bleed). The slick carousel always has a single slide on the crawled pages, and its arrows are hidden.

### Icon Tiles
A `.row.texticon-elements` of `col-sm-4` tiles, each with an illustrated icon image (steel-blue artwork), an h4 18px/600 navy title and a short body line. Used for "Ihre Vorteile im Überblick" and the customer-promise values (3, 6 or 7 tiles).

### Brand Logo Strip
Six grey group-brand logos (VW, VW Nutzfahrzeuge, Audi, Skoda, SEAT, Cupra; 165×82 each) in a single row, with an optional h2 above. The same six image URLs appear on 8 pages.

### Image Statement Teaser
A wide photo (1140×490) with a light 35px navy statement set in short broken lines beside it and an optional h2 above.

### Download Box
A steel-blue block with a `fa-file-pdf-o` 4× icon, a title, the file name and size, and a white download button. The whole block is one link to a /media/*.pdf file.

## Do's and Don'ts

### Do:
- **Do** set every heading in petrol navy #004666 and body copy in #4c5356 at Merriweather Sans 300/16px/22px.
- **Do** open content pages with the 460px photo hero and the stacked navy-box / veil-strip caption, extended ±12px with flat box-shadow.
- **Do** keep olive #95a946 (hover #758537) for buttons only, at 5px radius and 6px 12px padding.
- **Do** separate columns with 1px #cbcccc hairlines rather than card shadows.
- **Do** keep the sticky "Prämienrechner"/"Kontakt" tabs, the social strip and the navy footer on every page.

### Don't:
- **Don't** add elevation shadows, gradients or rounded cards. The incumbent system has none.
- **Don't** set the large promise lines in bold. They are weight 300.
- **Don't** uppercase headings or nav. 0% of the captured headings are uppercase.
- **Don't** introduce a second typeface. The FontAwesome 4.5 icon font is the only other face in use.
