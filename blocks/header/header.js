import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * vwfs.ch chrome: the fixed `nav.navbar` (language list, centred logo, nav row,
 * 360 hamburger with the bootstrap collapse animation) plus the floating
 * `nav.sidebar-nav` (Prämienrechner / Kontakt). Template-slotted: authored
 * nodes from the /nav document are MOVED into the chrome template by role.
 * /nav sections: 1 brand (logo picture + home link), 2 nav links (ul),
 * 3 language links (ul), 4 side buttons (ul).
 */

const isDesktop = window.matchMedia('(width >= 768px)');
const SIDE_ICONS = ['fa-calculator', 'fa-at'];
const LOCALES = ['de', 'fr', 'it'];

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

/** the pipeline wraps list links in <p> on live (#98): unwrap so `li > a` holds */
function unwrapListLinks(list) {
  list.querySelectorAll(':scope > li > p').forEach((p) => {
    const li = p.parentElement;
    while (p.firstChild) li.insertBefore(p.firstChild, p);
    p.remove();
  });
}

function normPath(path) {
  return path.replace(/\/index$/, '/').replace(/(.)\/$/, '$1');
}

function isCurrent(a) {
  if (!a?.href) return false;
  const url = new URL(a.href, window.location.href);
  if (url.origin !== window.location.origin) return false;
  const here = normPath(window.location.pathname);
  const target = normPath(url.pathname);
  return here === target || here.startsWith(`${target}/`);
}

function currentLocale() {
  const seg = window.location.pathname.split('/')[1];
  return LOCALES.includes(seg) ? seg : 'de';
}

/* accessible names of the chrome controls, per locale (the source has none) */
const LABELS = {
  de: {
    nav: 'Hauptnavigation', side: 'Schnellzugriff', open: 'Navigation öffnen', close: 'Navigation schliessen',
  },
  fr: {
    nav: 'Navigation principale', side: 'Accès rapide', open: 'Ouvrir la navigation', close: 'Fermer la navigation',
  },
  it: {
    nav: 'Navigazione principale', side: 'Accesso rapido', open: 'Apri la navigazione', close: 'Chiudi la navigazione',
  },
};

function chromeLabel(key) {
  return LABELS[currentLocale()][key];
}

/** presentational clone: drop editor instrumentation (EW4) */
function stripInstrumentation(node) {
  [node, ...node.querySelectorAll('*')].forEach((n) => {
    [...n.attributes].forEach((attr) => {
      if (attr.name.startsWith('data-')) n.removeAttribute(attr.name);
    });
  });
  return node;
}

function chromePath(kind) {
  const meta = getMetadata(kind);
  if (meta) return new URL(meta, window.location).pathname;
  const locale = currentLocale();
  return locale === 'de' ? `/${kind}` : `/${locale}/${kind}`;
}

function toggleMenu(button, menu, force) {
  if (menu.dataset.busy === 'true') return;
  const open = force ?? !menu.classList.contains('in');
  if (open === menu.classList.contains('in')) return;
  button.classList.toggle('collapsed', !open);
  button.setAttribute('aria-expanded', String(open));
  button.setAttribute('aria-label', chromeLabel(open ? 'close' : 'open'));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const done = () => {
    menu.classList.remove('collapsing');
    menu.classList.add('collapse');
    menu.classList.toggle('in', open);
    menu.style.height = '';
    menu.dataset.busy = 'false';
  };
  if (reduce || isDesktop.matches) {
    done();
    return;
  }
  menu.dataset.busy = 'true';
  if (open) {
    menu.classList.remove('collapse');
    menu.classList.add('collapsing');
    menu.style.height = '0px';
    menu.getBoundingClientRect();
    menu.style.height = `${menu.scrollHeight}px`;
  } else {
    menu.style.height = `${menu.getBoundingClientRect().height}px`;
    menu.getBoundingClientRect();
    menu.classList.add('collapsing');
    menu.classList.remove('collapse', 'in');
    menu.style.height = '0px';
  }
  const end = (e) => {
    if (e.target !== menu) return;
    menu.removeEventListener('transitionend', end);
    done();
  };
  menu.addEventListener('transitionend', end);
  // safety net if the transition never fires
  setTimeout(() => {
    if (menu.dataset.busy === 'true') done();
  }, 600);
}

function buildBrand(section) {
  const brand = el('a', 'navbar-brand', { href: '/' });
  if (!section) return brand;
  const link = section.querySelector('a[href]');
  const picture = section.querySelector('picture, img');
  if (link) {
    brand.href = link.getAttribute('href');
    // the authored home link becomes the brand anchor; its text stays as the accessible name
    const holder = link.closest('p') || link;
    const label = el('span', 'sr-only');
    while (link.firstChild) label.append(link.firstChild);
    brand.append(label);
    holder.remove();
  }
  if (picture) {
    const img = picture.tagName === 'IMG' ? picture : picture.querySelector('img');
    if (img) {
      img.classList.add('navbar-brand-img');
      img.loading = 'eager';
      img.setAttribute('fetchpriority', 'high');
    }
    brand.prepend(picture);
  }
  return brand;
}

function buildLanguages(list) {
  const desktop = list || el('ul');
  unwrapListLinks(desktop);
  desktop.classList.add('language');
  const locale = currentLocale();
  desktop.querySelectorAll(':scope > li').forEach((li) => {
    li.classList.add('language-element');
    const a = li.querySelector('a');
    if (!a) return;
    const seg = new URL(a.href, window.location.href).pathname.split('/')[1];
    // per-page alternates (page metadata `alternate-de|fr|it`) replace the site-wide roots
    const alternate = getMetadata(`alternate-${seg}`);
    if (alternate) a.href = alternate;
    if (seg === locale) {
      a.classList.add('active-language');
      a.setAttribute('aria-current', 'true');
    }
  });
  // mobile copy inside the collapse (the source renders the list twice)
  const mobile = el('ul', 'nav-language-list');
  const item = el('li', 'nav-language');
  desktop.querySelectorAll(':scope > li > a').forEach((a, i) => {
    const copy = stripInstrumentation(a.cloneNode(true));
    copy.removeAttribute('aria-current');
    copy.classList.add('nav-language-element');
    if (i) item.append(' ');
    item.append(copy);
  });
  mobile.append(item);
  return { desktop, mobile };
}

function buildSideNav(list) {
  const side = el('nav', 'sidebar-nav', { 'aria-label': chromeLabel('side') });
  if (!list) return side;
  unwrapListLinks(list);
  list.querySelectorAll(':scope > li > a').forEach((a, i) => {
    const icon = SIDE_ICONS[i];
    if (icon) a.prepend(el('span', `fa ${icon}`, { 'aria-hidden': 'true' }));
  });
  side.append(list);
  return side;
}

/**
 * loads and decorates the header
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  const fragment = await loadFragment(chromePath('nav'));
  if (!fragment) return;
  const sections = [...fragment.querySelectorAll(':scope > .section')];
  const [brandSection, linkSection, langSection, sideSection] = sections;

  const navbar = el('nav', 'navbar', { id: 'nav', 'aria-label': chromeLabel('nav') });
  const top = el('div', 'container');
  const navHeader = el('div', 'navbar-header');
  const { desktop, mobile } = buildLanguages(langSection?.querySelector('ul'));

  const toggle = el('button', 'navbar-toggle collapsed', {
    type: 'button',
    'aria-controls': 'navbar',
    'aria-expanded': 'false',
    'aria-label': chromeLabel('open'),
  });
  ['top', 'middle', 'bottom'].forEach((pos) => toggle.append(el('span', `icon-bar icon-bar-${pos}`)));
  navHeader.append(desktop, toggle, buildBrand(brandSection));
  top.append(navHeader);

  const bottom = el('div', 'container');
  const collapse = el('div', 'navbar-collapse collapse', { id: 'navbar' });
  const links = linkSection?.querySelector('ul') || el('ul');
  unwrapListLinks(links);
  links.classList.add('nav', 'navbar-nav');
  links.querySelectorAll(':scope > li').forEach((li) => {
    const a = li.querySelector(':scope > a');
    if (isCurrent(a)) {
      li.classList.add('active');
      a.setAttribute('aria-current', 'page');
    }
  });
  collapse.append(links, mobile);
  bottom.append(collapse);
  navbar.append(top, el('div', 'nav-header-border'), bottom);

  toggle.addEventListener('click', () => toggleMenu(toggle, collapse));
  navbar.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && collapse.classList.contains('in') && !isDesktop.matches) {
      toggleMenu(toggle, collapse, false);
      toggle.focus();
    }
  });
  isDesktop.addEventListener('change', () => {
    if (isDesktop.matches) toggleMenu(toggle, collapse, false);
  });

  block.replaceChildren(navbar, buildSideNav(sideSection?.querySelector('ul')));
}
