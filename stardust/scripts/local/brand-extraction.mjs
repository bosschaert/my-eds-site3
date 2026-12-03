// One-off: consolidate the style census aggregate into stardust/current/_brand-extraction.json (extract Phase 3).
import fs from 'node:fs';
const cs = JSON.parse(fs.readFileSync('stardust/current/_computed-styles.json', 'utf8')).aggregate;
const home = JSON.parse(fs.readFileSync('stardust/current/pages/index.json', 'utf8'));
const out = {
  _provenance: { writtenBy: 'stardust:extract', writtenAt: new Date().toISOString(), sources: ['stardust/current/_computed-styles.json', 'stardust/current/assets/css/common2024/css/common.css', 'stardust/current/pages/*.html'] },
  origins: [{ origin: 'https://www.mizuhobank.co.jp', role: 'primary', pages: 10 }],
  logo: { source: 'img', url: 'https://www.mizuhobank.co.jp/common2024/images/logo_bk_header.svg', selector: '.header__pc-logo img', alt: 'みずほ銀行', file: 'stardust/current/assets/media/common2024/images/logo_bk_header.svg' },
  favicon: { url: 'https://www.mizuhobank.co.jp/favicon.ico' },
  palette: cs.colors.map((c) => ({ hex: c.hex, roles: c.roles, weight: c.weight, sources: (c.sources || []).slice(0, 3) })),
  type: { families: cs.type.families, headingFamily: cs.type.headingFamily, bodyFamily: cs.type.bodyFamily, stack: 'Arial, "游ゴシック体", YuGothic, "游ゴシック", "Yu Gothic", sans-serif', sizes: cs.type.sizes, weights: cs.type.weights, rootFontSize: '62.5% (1rem = 10px)', scaleAudit: { kind: 'ad-hoc' }, files: [], licensing: 'system fonts (Yu Gothic / Arial) — no webfont files served' },
  motifs: cs.motifs,
  hover: cs.hover,
  iconFont: cs.iconFont,
  voice: { heroHeadline: 'あなたの毎日に、新しい5つのナットクを', title: home.title, description: home.description, ctaSamples: home.ctas.slice(0, 6).map((c) => c.text || c.label), heroImage: 'https://www.mizuhobank.co.jp/top/images/kv_img_01.png' },
  systemComponents: [
    { name: 'site-header', selector: 'header.header', pages: 10, note: 'floating rounded white card, logo + 7-item mega-nav + 個人/法人 tabs + search + 宝くじ + ログイン' },
    { name: 'site-footer', selector: 'footer', pages: 10, note: 'navy footer, link rows, outlined button grid, group companies' },
    { name: 'breadcrumb', selector: '.breadcrumb', pages: 9, note: 'help pages, top and bottom' },
    { name: 'floating-faq-band', selector: '.floating', pages: 9, note: 'fixed FAQ（よくあるご質問）band, help pages' },
  ],
  notes: ['Home page section titles are styled non-heading elements: headings[] is empty on index (vision check).'],
};
fs.writeFileSync('stardust/current/_brand-extraction.json', JSON.stringify(out, null, 1));
console.log('ok', out.palette.length, 'colors');
