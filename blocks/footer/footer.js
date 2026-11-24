import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * DAT footer — template-slotted from the canon chrome (stardust/prototypes/canon.css § FOOTER).
 * Authored /footer, one section per band, classified by content:
 * - link columns: an <h6> column head followed by its <ul>, repeated;
 * - social: a list of links to social networks (icon chosen by host);
 * - apps + reviews: note, app-badge list, note, review-badge list;
 * - legal: the legal link list and the copyright line.
 * Authored nodes are MOVED into slot wrappers; the slots carry the layout classes.
 * @ew-exempt chrome: the footer is authored in its own /footer document, never edited in-page.
 */

const SOCIAL = {
  facebook: 'facebook-f',
  'x.com': 'x',
  twitter: 'x',
  linkedin: 'linkedin-in',
  youtube: 'youtube',
  instagram: 'instagram',
};

function el(tag, cls, ...children) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  node.append(...children);
  return node;
}

function socialIcon(href) {
  const key = Object.keys(SOCIAL).find((k) => href.includes(k));
  return key ? SOCIAL[key] : null;
}

function buildColumns(wrapper) {
  const cols = el('div', 'footer-cols');
  let col;
  [...wrapper.children].forEach((node) => {
    if (/^H[1-6]$/.test(node.tagName) || !col) {
      col = el('div', 'footer-col');
      cols.append(col);
    }
    col.append(node);
  });
  return el('div', 'footer-top', el('div', 'footer-wrap', cols));
}

function buildSocial(wrapper) {
  wrapper.querySelectorAll('li a').forEach((a) => {
    const icon = socialIcon(a.href);
    const label = el('span', 'footer-social-text');
    label.append(...a.childNodes);
    const glyph = el('span', `footer-social-glyph glyph-${icon || 'link'}`);
    glyph.setAttribute('aria-hidden', 'true');
    a.append(el('span', 'footer-social-icon', glyph), label);
    a.target = '_blank';
    a.rel = 'nofollow noopener';
    a.removeAttribute('title');
  });
  return el('div', 'footer-social', el('div', 'footer-wrap', ...wrapper.childNodes));
}

function buildBottom(appsWrapper, legalWrapper) {
  const wrap = el('div', 'footer-wrap');
  if (appsWrapper) {
    const lists = [...appsWrapper.querySelectorAll(':scope > ul')];
    const notes = [...appsWrapper.querySelectorAll(':scope > p')];
    if (notes[0]) wrap.append(el('div', 'footer-note', notes[0]));
    if (lists[0]) wrap.append(el('div', 'footer-apps', lists[0]));
    if (notes[1]) wrap.append(el('div', 'footer-note footer-apps-sep', notes[1]));
    if (lists[1]) wrap.append(el('div', 'footer-reviews', lists[1]));
    appsWrapper.querySelectorAll('a').forEach((a) => {
      a.target = '_blank';
      a.rel = 'nofollow noopener';
    });
  }
  if (legalWrapper) {
    const list = legalWrapper.querySelector(':scope > ul');
    if (list) wrap.append(el('nav', 'footer-legal', list));
    legalWrapper.querySelectorAll(':scope > p').forEach((p) => {
      wrap.append(el('div', 'footer-note footer-copy', p));
    });
  }
  return el('div', 'footer-bottom', wrap);
}

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);
  if (!fragment) return;

  const wrappers = [...fragment.querySelectorAll(':scope > .section')]
    .map((s) => s.querySelector('.default-content-wrapper'))
    .filter(Boolean);
  const isSocial = (w) => {
    const links = [...w.querySelectorAll('a')];
    return links.length > 0 && !w.querySelector('img') && links.every((a) => socialIcon(a.href));
  };
  const colsW = wrappers.find((w) => w.querySelector('h1, h2, h3, h4, h5, h6'));
  const socialW = wrappers.find(isSocial);
  const appsW = wrappers.find((w) => w.querySelector('img'));
  const legalW = wrappers.find((w) => ![colsW, socialW, appsW].includes(w));

  block.textContent = '';
  const footer = el('div', 'site-footer');
  if (colsW) footer.append(buildColumns(colsW));
  if (socialW) footer.append(buildSocial(socialW));
  footer.append(buildBottom(appsW, legalW));
  block.append(footer);
}
