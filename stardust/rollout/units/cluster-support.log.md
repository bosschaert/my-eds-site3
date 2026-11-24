## render support + cluster-support

Template `support`, archetype `help` (live /help → /support). Siblings `contact` (live /contact → /support) and `support` (live /support) resolve to the same document as the archetype.

### Unit 1 — migrate render `support`
- Variance probe (`sibling-variance.mjs https://www.dat.com/help …/contact …/support --probe hero=h1 --probe section=.support-pg-section --probe qbtn=.cgQuickActionBtn --probe search=.search-box --width 1440`): exit 0, 0 of 4 probes vary → `stardust/rollout/units/support-variance.json`. No variants.
- Captures: `contact.json` / `support.json` identical to `help.json` apart from url/fetchedAt; `support` additionally caught the OneTrust consent modal (dropped, logged).
- Structural clone = the archetype prototype `help-proposed.html` (same verbatim content, same title/description as each own capture) → `stardust/.work/migrate/<slug>.html`; `state.mjs advance … --to directed`, then `migrate.mjs render contact support --archetype <s>=help --source <s>=…` → both Path A′, `fidelityTier sibling`, `template`/`archetypeSource` `help`. modules = s-search s-qa s-links s-contact s-numbers; decision `duplicate-of help`.
- content-diff (capture, scripts stripped, vs migrated): nothing-lost 0; looks-same 57 🔴 — finding-for-finding identical to the archetype's own run (help capture vs migrated/help: 57 🔴, the recorded replica residuals: cg-button → `<a>` role swaps, hidden breakpoint-copy CTAs, h6 tokenisation). Logged as `contentDeviations[]` on both sidecars; gates variance-probe, content-fidelity, content-count recorded.
- `state.mjs advance … --to migrated` (migratedPath = stardust/migrated/<slug>/index.html).

### Unit 2 — cluster-support
- Encoder: content/contact/index.html and content/support/index.html = the archetype's content page verbatim (same blocks, same decode tiers; no new blocks, no variants, no block code changes → archetype not re-gated).
- Chain: delivery-lint 0/0/0; media-reconcile 2 hosted (DA `media/support/`); davids-model-lint PASS with the archetype's 🟡 D1 s-search / s-qa, 🟡 D3 s-contact (justified in archetype-support.log.md); sanitise unchanged; block-roundtrip `--ew` vs help prototype 0 🔴, EW 64/64 per page. localize-links: no change in these pages (the dry-run's pending normalisations are in nav/footer/drug-testing/fleet-compliance — not this unit's).
- Deploy (publish) `cluster-support.paths` → 2 OK; `/contact/index.plain.html`, `/support/index.plain.html` 200 on .page and .live, one h1, 0 about:error; coverage → deployed.
- Published-origin gate, round 0 (no fix rounds):
  - contact 1440 aligned 1.01 % (unaligned 1.58 %), 3 steps / 3 px (bound 32), Δh 1, clip 0, MISSING/HIDDEN 0 → PASS; 360 aligned 1.66 % (5.35 %), 6 steps / 8 px (bound 62), Δh -2, clip 0 → PASS.
  - support identical numbers → PASS both widths.
- Residuals: the archetype's (header current-page state, FA vs cg-icon imagery). foundation-freeze: unchanged.
