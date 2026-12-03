// One-off: write stardust/current/DESIGN.json (frontmatter tokens + extensions) — extract Phase 4.
import fs from 'node:fs';
const be = JSON.parse(fs.readFileSync('stardust/current/_brand-extraction.json', 'utf8'));
const md = fs.readFileSync('stardust/current/DESIGN.md', 'utf8');
const prev = fs.existsSync('stardust/current/DESIGN.json') ? JSON.parse(fs.readFileSync('stardust/current/DESIGN.json', 'utf8')) : {};
const colors = Object.fromEntries([...md.matchAll(/^  ([a-z-]+): "(#[0-9a-f]{6})"$/gm)].map((m) => [m[1], m[2]]));
const mod = (id, selector, pages, note) => ({ id, status: 'candidate', selector, pages, note });
const help = ['help-direct', 'help-laundering', 'help-mmc', 'help-products', 'help-takarakuji', 'help-sign-language', 'help-mizuhosan', 'help-dial4-html', 'help'];
const out = {
  _provenance: { writtenBy: 'stardust:extract', writtenAt: new Date().toISOString(), mode: 'prep' },
  name: 'みずほ銀行 (Mizuho Bank retail)',
  colors,
  typography: { stack: be.type.stack, rootFontSize: be.type.rootFontSize, sizes: be.type.sizes },
  rounded: { sm: '10px', button: '24px', 'button-pc': '32px', pill: '50%' },
  extensions: {
    componentStyle: { buttonPrimary: '.section__button (common.css L5349/L5370)', buttonSecondary: '.section__button--secondary (L5426)', accordion: '.section__accordion* (L7992–L8045)' },
    motifs: be.motifs,
    voice: be.voice,
    systemComponents: be.systemComponents,
    sourceBreakpoints: { primary: 768, minor: [967, 1201], mobileFirst: true },
    modules: [
      mod('site-header', 'header.header', ['*'], 'floating rounded header card with mega-nav'),
      mod('site-footer', 'footer', ['*'], 'navy footer'),
      mod('page-title', 'h1.content__title', help, 'help page title'),
      mod('anchor-links', '.section__list-box .section__list-flex', help, 'in-page anchor link pills'),
      mod('accordion', 'dl.section__accordion', help, 'FAQ accordion'),
      mod('button', '.section__button-wrap', help, 'navy / royal-blue pill CTA'),
      mod('phone-panel', '.section__tel*', help, 'toll-free number panel'),
      mod('faq-box', '.section__faq*', help, 'grey rounded FAQ link box'),
      mod('home-hero-carousel', '.top-kv / swiper', ['index'], 'home key-visual carousel'),
    ],
    breakpoints: prev.extensions?.breakpoints ?? null,
  },
};
fs.writeFileSync('stardust/current/DESIGN.json', JSON.stringify(out, null, 1));
console.log(Object.keys(colors).length, 'colors');
