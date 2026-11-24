---
name: DAT Freight & Analytics
description: Descriptive design system of www.dat.com as captured (WordPress + Elementor + Bootstrap theme)
colors:
  ink: "#0a0d10"
  ink-raised: "#192129"
  slate: "#2e3a45"
  slate-mid: "#3f4f5f"
  slate-text: "#636d79"
  slate-light: "#7b8793"
  white: "#ffffff"
  primary: "#0046e0"
  accent: "#1c60f2"
  primary-tint: "#e9effe"
  border-grey: "#979797"
  rule: "#dddddd"
  surface-light: "#f1f1f1"
  black: "#000000"
typography:
  display:
    fontFamily: "Sequel Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "46px"
    fontWeight: 600
  h2:
    fontFamily: "Sequel Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "36px"
    fontWeight: 600
  h4:
    fontFamily: "Sequel Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "20px"
    fontWeight: 600
  h5:
    fontFamily: "Sequel Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 500
  body:
    fontFamily: "Sequel Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
  button:
    fontFamily: "Sequel Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 500
rounded:
  sm: "4px"
  pill: "50px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    typography: "{typography.button}"
  button-primary-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.primary}"
---

<!-- stardust:provenance writtenBy=stardust:extract writtenAt=2026-11-18T17:40:04Z stardustVersion=0.41.0 sources=_computed-styles.json,_brand-extraction.json,pages/*.json mode=descriptive -->

# DAT Freight & Analytics — current design (descriptive)

## Overview
A dark, high-contrast B2B freight brand: near-black (#0a0d10) heroes and chrome, a saturated DAT blue (#0046e0 / #1c60f2) for actions and statement bands, white content sections, and one commercial grotesque (Sequel Sans) carrying everything from 93px display numerals to 10px eyebrows. Built on WordPress/Elementor with a Bootstrap theme; pages are composed of full-bleed sections.

## Colors
- **Ink #0a0d10** — header, footer and dark hero surfaces (source: #top-nav).
- **Ink raised #192129 / slate #2e3a45** — dark cards, tab panels, pricing tables.
- **Primary #0046e0** — primary buttons, links, statement bands; **accent #1c60f2** — check-list bullets and icons.
- **Slate text #636d79** — secondary copy on white; **#979797** borders; **#f1f1f1** light surfaces.
- Gradients: 90deg #00dafd→#0046e0 and #0046e0→#9900e0 brand bars; ink fade overlays on photo heroes.

## Typography
Sequel Sans (400 roman body, 500 "bold headline", 600 "black headline") plus Sequel Sans Book Body. Census levels: h1 46/600, h2 36/600, h3 36/600, h4 20/600, h5 18/500, h6 10/500 eyebrows. Display numerals up to 93px on stats. Ad-hoc scale (no modular ratio).

## Layout
Full-bleed sections with Elementor boxed containers; fixed dark top nav. Container model: see DESIGN.json extensions.breakpoints (cap-probe).

## Elevation & Depth
Mostly flat. Shadows: rgba(22,22,26,.18) 2px 6px 8px on cards; rgba(0,0,0,.2) 0 1px 10px 3px on raised panels.

## Shapes
Pill buttons (50px radius) dominate by count; 4px radius on cards and media by area.

## Components
Primary pill button (blue → inverts to white/blue on hover), dark image cards, check-list feature rows, FAQ accordion, logo/award strip, stat band over photo, testimonial slider, pricing cards, listing card grid with filter sidebar and pagination.

## Do's and Don'ts
- Do keep the dark chrome and blue action colour exactly; do keep pill buttons.
- Don't introduce new colours, radii or type sizes — this is the captured state.
