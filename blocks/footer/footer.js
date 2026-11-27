import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * vwfs.ch footer: the grey social strip (.module-theme.-primary) and the brand
 * band with the inline legal links and the copyright (.module-theme.-secondary).
 * Template-slotted: /footer section 1 = social links (ul), section 2 = legal
 * links (ul) + copyright paragraph. Authored nodes are MOVED, never rebuilt.
 */

const LOCALES = ['de', 'fr', 'it'];
const SOCIAL_ICONS = [
  ['facebook.', 'fa-facebook'],
  ['xing.', 'fa-xing'],
  ['linkedin.', 'fa-linkedin'],
  ['youtube.', 'fa-youtube'],
];

function el(tag, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  return node;
}

function footerPath() {
  const meta = getMetadata('footer');
  if (meta) return new URL(meta, window.location).pathname;
  const seg = window.location.pathname.split('/')[1];
  return LOCALES.includes(seg) && seg !== 'de' ? `/${seg}/footer` : '/footer';
}

/** the pipeline may wrap list links in <p> on live (#98): unwrap so `li > a` holds */
function unwrapListLinks(list) {
  list.querySelectorAll(':scope > li > p').forEach((p) => {
    const li = p.parentElement;
    while (p.firstChild) li.insertBefore(p.firstChild, p);
    p.remove();
  });
}

/** module shell: theme band > module > container */
function band(theme, spaced) {
  const shell = el('div', `footer-band ${theme}`);
  const module = el('div', spaced ? 'footer-module footer-module-spaced' : 'footer-module');
  const container = el('div', 'footer-container');
  module.append(container);
  shell.append(module);
  return { shell, container };
}

function buildSocial(section) {
  const { shell, container } = band('footer-social', true);
  const list = section?.querySelector('ul');
  if (!list) return shell;
  unwrapListLinks(list);
  list.classList.add('social-media-elements');
  list.querySelectorAll(':scope > li').forEach((li) => {
    li.classList.add('social-media-element');
    const a = li.querySelector('a');
    if (!a) return;
    a.classList.add('social-media-link');
    const host = new URL(a.href, window.location.href).hostname;
    const icon = SOCIAL_ICONS.find(([key]) => host.includes(key));
    const wrap = el('span', 'social-media-link-icon');
    const label = el('span', 'social-media-link-label');
    while (a.firstChild) label.append(a.firstChild);
    if (icon) {
      const glyph = el('span', `fa ${icon[1]}`);
      glyph.setAttribute('aria-hidden', 'true');
      wrap.append(glyph, ' ');
    }
    wrap.append(label);
    a.append(wrap);
    if (a.origin !== window.location.origin) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
  });
  container.append(list);
  return shell;
}

function buildLegal(section) {
  const { shell, container } = band('footer-legal', false);
  const col = el('div', 'footer-col');
  const wrapper = section?.querySelector('.default-content-wrapper') || section;
  if (wrapper) {
    // capture the authored children before moving them (EW1)
    [...wrapper.children].forEach((node) => {
      const content = el('div', 'footer-content');
      if (node.tagName === 'UL') {
        unwrapListLinks(node);
        node.classList.add('footer-links');
      }
      content.append(node);
      col.append(content);
    });
  }
  container.append(col);
  return shell;
}

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const fragment = await loadFragment(footerPath());
  if (!fragment) return;
  const [social, legal] = fragment.querySelectorAll(':scope > .section');
  block.replaceChildren(buildSocial(social), buildLegal(legal));
}
