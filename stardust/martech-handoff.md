# Martech hand-off

Everything below is scaffolded **off**. To ship it, set `enabled: true` on `consent.cmp` and on each route in `stardust/martech-contract.json`, then re-run `deploy/scripts/martech-scaffold.mjs` and `dynamics/scripts/dynamics-check.mjs` to confirm the enabled tags load. Enabled tags load on `www.dat.com` only; preview with `?martech=on` (add `&consent=accept` to grant every category).

## Consent

- **CMP:** OneTrust · `data-domain-script` = `c90198f9-8c07-4170-a966-f5b2eafce3c4`
- **Model `google-consent-mode`:** the source sets Google Consent Mode defaults inline (`gtag('consent', 'default', …)`), loads Google Tag Manager ungated, and the CMP updates the consent state; Google tags adapt to it. Keep it: leave every route `category` null (gating GTM on a category would drop its cookieless pings), and copy the inline consent default into `head.html` ahead of the tag manager — without it Google tags run with no default.
- **Google Consent Mode:** inline `consent` default on 7 of 8 probed pages; consent-mode calls in `tags/www.googletagmanager.com-gtm-GTM-WMFJ379.js`.
- **Categories** (default rule set of 2 geo rule sets — the CMP applies them, nothing to port): `1` Strictly Necessary Cookies (always active) · `C0017` Targeting Cookies (always active) · `3` Functional Cookies (always active) · `2` Performance Cookies (always active) · `4` Marketing Cookies (always active) · `5` Social Media Cookies (always active) · `SSPD_BG` Optional Cookies (always active)

## Routes

| id | vendor | src | CMP groups listing its host | enabled |
|---|---|---|---|---|
| google-tag-manager-1 | Google Tag Manager | `https://www.googletagmanager.com/gtm.js?id=GTM-TSBQMMD` | — | false |
| google-tag-manager-2 | Google Tag Manager | `https://www.googletagmanager.com/gtm.js?id=GTM-WMFJ379` | — | false |

Also seen, not routed (loaded by the tag manager or inline on the source — confirm each still fires): analytics: Google Analytics / Ads · analytics: session replay · marketing: HubSpot tracking · RUM: New Relic · marketing: ad / retargeting pixel.

## Rewrite before go-live

Nothing found (or no tag-manager library read).

## Data layer

The source pages expose `dataLayer`; keep the same global names.
Rules in Google Tag Manager were not parsed. Read each library listed in `martech/tags.json` and record its rules and data elements in the contract's `tagNotes`, keyed by tag manager, each citing where it was read (`from`); until then their triggers and events come from the tagging plan.
Ask the owner for the tagging plan (solution design reference): each event, its payload and the interaction that pushes it. With it, add each push in the block that owns the interaction.
