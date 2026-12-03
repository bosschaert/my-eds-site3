// One-off: seed stardust/state.json from the captured page records (extract Phase 6, replica flow).
import fs from 'node:fs';
const types = { index: 'landing', help: 'listing', 'help-direct': 'static', 'help-laundering': 'static', 'help-mmc': 'static',
  'help-products': 'static', 'help-takarakuji': 'static', 'help-sign-language': 'program', 'help-mizuhosan': 'program', 'help-dial4-html': 'unique' };
const now = new Date().toISOString();
const order = fs.readFileSync('stardust/.labs/site-plan.pages', 'utf8').trim().split('\n');
const recs = fs.readdirSync('stardust/current/pages').filter((f) => f.endsWith('.json')).map((f) => JSON.parse(fs.readFileSync(`stardust/current/pages/${f}`, 'utf8')));
recs.sort((a, b) => order.indexOf(a.url) - order.indexOf(b.url));
const state = {
  _provenance: { writtenBy: 'stardust:extract', writtenAt: now, stardustVersion: '0.37.1' },
  site: { originUrl: 'https://www.mizuhobank.co.jp/', deployUrl: null, extractedAt: now, pageCap: 10, totalDiscovered: 4662, crawled: recs.length, captureGaps: [] },
  direction: null,
  handsOff: true,
  flow: 'replica', flowChosenAt: now, flowSource: 'user-phrase',
  pages: recs.map((r) => ({ slug: r.slug, url: r.url, title: r.title, type: types[r.slug], status: 'extracted',
    history: [{ status: 'extracted', at: r.fetchedAt }], stale: false, staleReason: null,
    currentStatePath: `stardust/current/pages/${r.slug}.json`, prototypePath: null, migratedPath: null })),
};
fs.writeFileSync('stardust/state.json', JSON.stringify(state, null, 2) + '\n');
console.log(state.pages.map((p) => `${p.slug} ${p.type}`).join('\n'));
