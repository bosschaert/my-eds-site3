// One-off: render stardust/current/brand-review.html from _brand-extraction.json (extract Phase 5).
import fs from 'node:fs';
const be = JSON.parse(fs.readFileSync('stardust/current/_brand-extraction.json', 'utf8'));
const pages = fs.readdirSync('stardust/current/pages').filter((f) => f.endsWith('.json')).map((f) => JSON.parse(fs.readFileSync(`stardust/current/pages/${f}`, 'utf8')));
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const radii = (be.motifs.radius.values || []).filter((v) => parseFloat(v.value) < 16 && (v.count || 0) >= 10);
const imgs = pages.flatMap((p) => p.media.imgs || []);
const emptyAlt = imgs.filter((i) => !String(i.alt || '').trim()).length;
const tokens = pages.some((p) => Object.keys(p.customProps || {}).some((k) => !k.startsWith('--swiper') && k !== '--vh'));
const tensions = [
  ['T-scale', `Type scale is ad-hoc (${be.type.sizes.map((s) => s.px).join(' → ')}px, no consistent ratio). Replica keeps it as captured.`],
  ['T-logo-variants', `Only one logo variant captured (${be.logo.source}: ${be.logo.url}).`],
  ...(radii.length > 2 ? [['T-radius-vocab', `Radius vocabulary is fragmented: ${radii.map((r) => `${r.value}×${r.count}`).join(', ')}.`]] : []),
  ...(!tokens ? [['T-no-tokens', 'No CSS custom properties defined (only Swiper/--vh helpers). The migration target introduces a token layer.']] : []),
  ...(imgs.length && emptyAlt / imgs.length >= 0.3 ? [['T-img-alt-empty', `${Math.round((100 * emptyAlt) / imgs.length)}% of images carry empty alt text.`]] : []),
];
const sw = be.palette.map((c) => `<figure><div style="background:${c.hex}"></div><figcaption>${c.hex}<br><small>${esc((c.roles || []).join(', '))}</small></figcaption></figure>`).join('');
const html = `<!doctype html><html lang="ja"><head><meta charset="utf-8"><title>Brand review — みずほ銀行 (current state)</title>
<style>body{margin:0;font-family:${be.type.stack};color:#333;background:#f0f4ff;font-size:16px}
nav{position:sticky;top:0;background:#08287f;color:#fff;padding:12px 32px;display:flex;gap:24px}nav a{color:#fff}
main{max-width:966px;margin:0 auto;padding:32px 16px}section{background:#fff;border-radius:10px;padding:24px 32px;margin:0 0 24px;box-shadow:0 0 10px rgba(0,0,0,.1)}
h1{font-size:36px;color:#08287f}h2{font-size:24px;color:#08287f;margin-top:0}.sw{display:grid;grid-template-columns:repeat(6,1fr);gap:12px}
figure{margin:0}figure div{height:56px;border-radius:10px;border:1px solid #ccc}figcaption{font-size:12px}
.btn{display:inline-flex;align-items:center;justify-content:center;height:64px;padding:0 36px;border-radius:32px;background:#08287f;color:#fff;font-weight:700;font-size:20px;box-shadow:0 0 20px rgba(0,0,0,.2)}.btn.s{background:#285ae1}
.card{border-left:4px solid #d92214;padding:8px 16px;margin:8px 0;background:#fff}cite{font-size:12px;color:#555}</style></head><body>
<nav><strong>Brand review (current)</strong><a href="#palette">Palette</a><a href="#type">Type</a><a href="#components">Components</a><a href="#tensions">Tensions</a></nav>
<main><h1>みずほ銀行 — captured current state</h1><p>Coverage: ${pages.length}/10 selected pages (of 4662 discovered), all live Playwright renders. Logo, palette, type, motifs and system components captured; no webfonts (system Yu Gothic).</p>
<section id="logo"><h2>Logo</h2><img src="assets/media/common2024/images/logo_bk_header.svg" alt="みずほ銀行" height="40"><br><cite>_brand-extraction.json § logo</cite></section>
<section id="palette"><h2>Palette</h2><div class="sw">${sw}</div><cite>_brand-extraction.json § palette</cite></section>
<section id="type"><h2>Typography</h2><p style="font-size:36px;font-weight:700;margin:0">困ったときは</p><p style="font-size:24px;font-weight:700">ログインができずお困りの方</p><p>${esc(be.voice.description)}</p><p>Stack: <code>${esc(be.type.stack)}</code>; root ${esc(be.type.rootFontSize)}</p><cite>_brand-extraction.json § type</cite></section>
<section id="components"><h2>Components</h2><p><span class="btn">ログインパスワードの再設定はこちら</span> <span class="btn s">ご利用カードの再発行はこちら</span></p><ul>${be.systemComponents.map((c) => `<li><b>${c.name}</b> — ${esc(c.note)}</li>`).join('')}</ul><cite>_brand-extraction.json § systemComponents; common.css .section__button</cite></section>
<section id="tensions"><h2>Tensions</h2>${tensions.map(([id, t]) => `<div class="card"><b>${id}</b> — ${esc(t)}</div>`).join('')}</section>
</main></body></html>`;
fs.writeFileSync('stardust/current/brand-review.html', html);
console.log('tensions:', tensions.map((t) => t[0]).join(', '));
