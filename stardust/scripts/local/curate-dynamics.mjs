// One-off: curate the dynamics-plan draft into stardust/dynamic-features.md + dynamic-features-plan.md (replica Phase 2).
import fs from 'node:fs';
const { rows } = JSON.parse(fs.readFileSync('stardust/dynamics/dynamic-features.generated-plan.json', 'utf8'));
const decide = (r) => {
  if (r.class === 'T') return ['owner: which tags run on the new host — carried over OFF in stardust/martech-contract.json (hands-off: keep source stack, every part disabled)', r.disposition];
  if (r.class === 'A' && r.reproducibility === 'needs-human-capture') return ['vendor beacon loaded by the tag stack — rides the martech contract, OFF; no page content depends on it', 'embed-passthrough'];
  if (r.class === 'L') return ['hands-off assumption: editorially curated — the captured items ship as authored rows in the block (interim tier); owner may switch to index-driven', 'static-snapshot'];
  if (r.class === 'CR') return ['captured rendered state ships as authored content (not blank on capture)', r.disposition];
  if (r.class === 'D') return ['navi JSON feeds the header mega-menu; captured menu ships as the nav document', 'static-snapshot'];
  if (r.class === 'S') return ['header search: index-backed search over the migrated pages (widget + results page); SyncSearch suggest service is an owner decision', r.disposition];
  if (r.class === 'V') return ['runtime-injected iframe (tag/chat vendor) — passthrough via martech contract, OFF', r.disposition];
  if (r.class === 'X') return ['login links point to the source みずほダイレクト host (link migrated, no auth rebuilt)', 'embed-passthrough'];
  return [r.decision, r.disposition];
};
const esc = (s) => String(s ?? '').replace(/\|/g, '\\|');
const lines = rows.map((r, i) => { const [d, disp] = decide(r); return `| ${i + 1} | ${r.id} | ${esc(r.feature)} | ${r.class} | ${r.pages} | ${disp} | ${r.target ?? (r.class === 'T' ? 'runtime' : 'content')} | ${r.reproducibility} | ${r.status} | ${r.pattern} | ${esc(d)} | ${esc((r.evidence || []).slice(0, 2).join('; ')).slice(0, 120)} |`; });
const md = `# Dynamic features — www.mizuhobank.co.jp

Drafted by dynamics-plan.mjs (--target-origin https://main--d6e3395a--aemcoder.aem.page --martech) on the 5 archetypes;
curated hands-off. Every row has a disposition; the static recreation continues regardless.

## Listings contract
none — the six listing candidates (home key-visual carousel, important topics, other services, news topics, help
section lists) ship as editorially curated block rows (no query-index listing blocks).

## Features
| # | id | feature | class | reach | disposition | target | reproducibility | status | pattern | decision / owner | evidence |
|---|---|---|---|---|---|---|---|---|---|---|---|
${lines.join('\n')}

## Decision batch
- **Tags & analytics (T, A, V rows)** — the owner keeps the source stack: GTM-TCBVLTP (+ GTM-K97MBH7T, GTM-M834QBFN) carried into
  stardust/martech-contract.json with every route disabled; KARTE, Usergram, Yahoo, nakanohito, bedore, Bing load through them.
  Owner turns routes on (stardust/martech-handoff.md). No CMP detected on the source.
- **Listings (L rows)** — index-driven or editorially curated? Interim: curated rows.
- **Search (S)** — the source uses the SyncSearch service; interim: EDS index-backed search over the migrated pages.
- **Sign-in (X)** — no auth on the new host; ログイン links keep pointing at the source banking app.

## Register (decided-out)
| feature | reason | production statement |
|---|---|---|
| — | none decided out (hands-off never writes decided-out) | — |
`;
fs.writeFileSync('stardust/dynamic-features.md', md);
fs.writeFileSync('stardust/dynamic-features-plan.md', `# Dynamic features plan — www.mizuhobank.co.jp

1. **Static first (replica Phase 3–5).** Every page ships its captured rendered state: carousels as static-first slides
   with the observed motion, accordions as native-behaviour blocks, mega-menu from the nav document.
   Verification: the source-fidelity gate + published-origin gate at 1440/360.
2. **Martech (before deploy).** scripts/martech.js scaffolded from stardust/martech-contract.json, every part OFF.
   Verification: dynamics-check martech feature — \`/\` requests no tag host. Owner: enable routes. Effort: owner-side.
3. **Search (rollout D2).** Header search form → widget over the migrated corpus (helix-query.yaml index + results page).
   Verification: search-query parity check on a probe term. Owner: SyncSearch contract. Effort: small.
4. **Listings.** Curated rows (interim); owner decision index-driven vs curated. Effort: none until decided.
`);
console.log(rows.length, 'rows curated');
