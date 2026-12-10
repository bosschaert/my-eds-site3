<!-- stardust:provenance
  writtenBy: stardust:extract
  writtenAt: 2026-11-06T11:08:21Z
  readArtifacts:
    - stardust/current/_computed-styles.json
    - stardust/current/assets/source/styles.css
    - stardust/current/pages/index.json
    - stardust/current/pages/page1.json
  synthesizedInputs: []
  stardustVersion: 0.37.0
-->
---
name: Super Page
description: Playful single-stylesheet demo site — pastel gradient canvas, white rounded cards, purple and teal accents.
colors:
  brand-purple: "#6a1b9a"
  brand-purple-deep: "#4a148c"
  lede-violet: "#5e35b1"
  teal: "#00897b"
  cyan-rule: "#26c6da"
  pink-rule: "#ec407a"
  tab-blue: "#2196f3"
  text: "#333333"
  text-muted: "#777777"
  text-callout: "#444444"
  tab-text: "#666666"
  surface: "#ffffff"
  surface-lilac: "#f3e5f5"
  tabs-bg: "#f8f8f8"
  rule: "#e0e0e0"
  tab-rule: "#dddddd"
  canvas-start: "#e0f7fa"
  canvas-mid: "#f3e5f5"
  canvas-end: "#fff8e1"
typography:
  display:
    fontFamily: "'Playfair Display', Georgia, serif"
    fontSize: "3rem"
    fontWeight: 700
    letterSpacing: "-0.5px"
  heading:
    fontFamily: "'Playfair Display', Georgia, serif"
    fontSize: "2rem"
    fontWeight: 600
  body:
    fontFamily: "'Poppins', 'Segoe UI', system-ui, sans-serif"
    fontSize: "16px"
    lineHeight: 1.6
  lede:
    fontFamily: "'Poppins', 'Segoe UI', system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 500
  nav:
    fontFamily: "'Poppins', 'Segoe UI', system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 600
  tab:
    fontFamily: "Arial"
    fontSize: "1.1em"
    fontWeight: 700
rounded:
  sm: "8px"
  card-sm: "10px"
  md: "12px"
  full: "50%"
spacing:
  page: "2rem"
  page-mobile: "1rem"
  gap: "1.5rem"
  block: "2rem"
components:
  nav-link:
    textColor: "{colors.brand-purple}"
    typography: "{typography.nav}"
    rounded: "{rounded.sm}"
    padding: "0.4rem 1rem"
  nav-link-hover:
    backgroundColor: "{colors.surface-lilac}"
    textColor: "{colors.brand-purple-deep}"
  media-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "1rem"
  tab-button-active:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.tab-blue}"
    padding: "1em 2em"
  team-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card-sm}"
    padding: "1em"
---

# Design — Super Page (current state, descriptive)

## Overview
A single stylesheet (`styles.css`) drives both pages. The body carries a 135° pastel gradient (cyan → lilac → cream) with 2rem padding (1rem under 768px). Content sits on white rounded cards with a soft purple shadow, centred in a 1200px column. No web fonts are loaded: the declared Poppins / Playfair Display fall back to the system stack.

## Colors
Purple (#6a1b9a) carries the brand — nav links and the H1. Teal (#00897b) with a cyan (#26c6da) underline marks H2s; violet (#5e35b1) the centred paragraphs; pink (#ec407a) the left rule of the callout block; blue (#2196f3) the active tab.

## Typography
Headings: 'Playfair Display', Georgia, serif — H1 3rem/700 centred with a soft text-shadow; H2 2rem/600 inline-block with a 3px cyan bottom border. Body: 'Poppins', 'Segoe UI', system-ui, sans-serif at line-height 1.6; paragraphs 1.15rem/500 centred, max 800px. Tab buttons use the UA button font (Arial) 1.1em bold. Mobile (≤768px): H1 1.8rem, H2 1.4rem.

## Layout
1200px max column (header, footer, tables, galleries, callout). Media rows are tables with 1.5rem border-spacing (stacked under 768px); page 1 uses two-column grids (`fields-gallery`, `video-gallery`, 1fr under 768px). The tabs section is full width of the body box; team cards sit side by side at 48% and stack under 900px.

## Elevation & Depth
Cards: 0 4px 20px rgba(106,27,154,.12); callout 0 4px 20px rgba(233,30,99,.1); team cards 0 2px 8px rgba(0,0,0,.07); media-card hover lifts 4px with 0 8px 30px rgba(0,150,136,.2) and a cyan border.

## Shapes
12px card radius, 8px on nav links and media, 10px team cards, circular 120px portraits.

## Components
Header nav (white pill bar), media table cards, callout block (white→pink gradient, pink left rule), team tabs (three buttons, two cards per tab, fade-in), centred footer with a 2px grey top rule.
