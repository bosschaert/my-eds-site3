# Inconsistency register — www.dat.com

Applied entries change the build (R-03); deferred items change nothing in this run and ride along as a handover list.

## R-01 — Content container width differs between templates

- **Evidence:** cap-probe (stardust/.work/replica/bg/cap-probe.log): contentMaxWidth 1450px (home, carriers, applicant-privacy-policy), 1480px (blog), fluid (drug-testing); single-section module caps 1480 / 1200 px on /blog.
- **Finding:** the same site uses three content widths with no responsive cause.
- **Minimal change:** none in this run — each template keeps its captured width.
- **Status:** deferred
- **Where:** landing, listing, program, product, static page types

## R-02 — Heading levels do not map to sizes

- **Evidence:** _computed-styles.json aggregate.type.levels — h2 and h3 both 36px/600; h6 used as a 10px eyebrow (136 instances).
- **Finding:** heading level and visual size are decoupled across templates.
- **Minimal change:** none in this run — levels and sizes kept as captured.
- **Status:** deferred
- **Where:** all page types

## R-03 — Legal-text tables overflow the page on mobile

- **Evidence:** measure.mjs on https://www.dat.com/applicant-privacy-policy @360: root scrollWidth 1209 (+849 px); dat/style.css `@media (max-width:768px) td,th { white-space: nowrap; background-color:#192129 !important }` applies site-wide to authored tables (700 px inline width).
- **Finding:** the whole page scrolls sideways at mobile because of a global nowrap rule on table cells.
- **Minimal change:** each authored table sits in its own `overflow-x:auto` box (`.legal-text__table`, scrollbar hidden); nowrap, dark cell ground and 700 px width kept as captured, so the page no longer overflows while every pixel inside the viewport stays the same.
- **Status:** applied
- **Where:** static page type (applicant-privacy-policy; any sibling with authored tables)

## R-04 — Blog runs its own header and footer

- **Evidence:** gates/blog-1440 and blog-360 chrome-parity (41–45 deltas): skip link, different menu toggle, footer headings as real headings, extra "Blog"/"Fuel Cards" links, no "Podcast", different review badges, footer +125px.
- **Finding:** /blog (separate WordPress install) carries a drifted copy of the site chrome.
- **Minimal change:** none decided in this run; at C0 either ship a blog chrome variant (nav/footer documents for /blog) or unify on the main-site chrome.
- **Status:** deferred
- **Where:** listing (blog, resources if it shares the install)
