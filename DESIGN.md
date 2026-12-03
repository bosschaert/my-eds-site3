---
name: みずほ銀行 (Mizuho Bank retail)
description: Captured current state of www.mizuhobank.co.jp — navy and royal-blue banking portal with a dense help section.
colors:
  navy: "#08287f"
  royal-blue: "#285ae1"
  link-blue: "#0000b3"
  sky-blue: "#759bfd"
  pale-blue: "#f0f4ff"
  ice-blue: "#e2eaff"
  mist-blue: "#c0d2ff"
  text: "#333333"
  text-muted: "#555555"
  white: "#ffffff"
  rule: "#cccccc"
  rule-light: "#e0e0e0"
  cream: "#faf9eb"
  alert-red: "#d92214"
  alert-red-alt: "#dc2600"
  alert-pink: "#ffcfc9"
typography:
  page-title:
    fontFamily: "\"游ゴシック体\", YuGothic, \"游ゴシック\", \"Yu Gothic\", sans-serif"
    fontSize: "36px"
    fontWeight: 700
    lineHeight: 1.4
  page-title-sp:
    fontFamily: "\"游ゴシック体\", YuGothic, \"游ゴシック\", \"Yu Gothic\", sans-serif"
    fontSize: "26px"
    fontWeight: 700
    lineHeight: 1.4
  section-heading:
    fontFamily: "\"游ゴシック体\", YuGothic, \"游ゴシック\", \"Yu Gothic\", sans-serif"
    fontSize: "30px"
    fontWeight: 700
  sub-heading:
    fontFamily: "\"游ゴシック体\", YuGothic, \"游ゴシック\", \"Yu Gothic\", sans-serif"
    fontSize: "24px"
    fontWeight: 700
  body:
    fontFamily: "\"游ゴシック体\", YuGothic, \"游ゴシック\", \"Yu Gothic\", sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "Arial, \"游ゴシック体\", YuGothic, \"游ゴシック\", \"Yu Gothic\", sans-serif"
    fontSize: "14px"
rounded:
  sm: "10px"
  button: "24px"
  button-pc: "32px"
  pill: "50%"
spacing:
  xs: "8px"
  sm: "16px"
  md: "32px"
  lg: "64px"
components:
  button-primary:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.white}"
    rounded: "{rounded.button-pc}"
    padding: "0 36px"
    height: "64px"
  button-secondary:
    backgroundColor: "{colors.royal-blue}"
    textColor: "{colors.white}"
    rounded: "{rounded.button-pc}"
    height: "64px"
  card:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.sm}"
---

## Overview

Descriptive snapshot of the live retail site (10 captured pages: home + 9 help pages). A white, rounded,
floating header card with a 7-item mega-nav sits over every page; a large navy footer closes every page. The
home page is a portal on a pale lavender/blue gradient with rounded white cards; help pages are a narrow centred
column on white built from one component vocabulary (`section__*` in common2024/css/common.css).

## Colors

Navy `#08287f` (primary buttons, footer), royal blue `#285ae1` (secondary buttons, accents), pale blue
`#f0f4ff` / `#e2eaff` surfaces, body text `#333`, rules `#ccc`, cream `#faf9eb` phone panels, red `#d92214`
notices. Source: `_computed-styles.json#aggregate.colors`.

## Typography

Root `html { font-size: 62.5% }` (1rem = 10px). Body `"游ゴシック体", YuGothic, "游ゴシック", "Yu Gothic", sans-serif`
16px; many components prefix `Arial`. Page title 26px → 36px at ≥768px, weight 700, line-height 1.4. Section
headings 30px / 24px. No webfonts are served (system faces).

## Layout

Source breakpoint `768px` (741 `min-width: 768px` rules; mobile-first) with minor steps at 967px and 1201px.
Help content column is narrow and centred; container model in DESIGN.json `extensions.breakpoints`.

## Elevation & Depth

Shadows: `0 0 20px rgba(0,0,0,.2)` (buttons, cards), `0 0 10px rgba(0,0,0,.1)`, `8px 4px 30px rgba(0,0,0,.16)`.

## Shapes

Radius mode 10px (cards, panels); buttons 24px (SP) / 32px (PC) pills; circular icons 50%.

## Components

Primary button: navy, white 20px bold text, 64px tall, max-width 336px, 32px radius, shadow (SP: 48px, 18px, 24px).
Secondary button: royal blue. Accordion: 1px #ccc top/bottom rules, bold 16px switch with right-side icon.
Phone panel: large blue toll-free number on cream, grey hours box below. FAQ box: grey rounded panel of Q-prefixed links.

## Do's and Don'ts

- Do keep the navy / royal-blue pair and rounded pill buttons.
- Don't introduce webfonts; the site renders system Yu Gothic.
