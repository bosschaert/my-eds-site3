import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * DAT header — template-slotted from the canon chrome (stardust/prototypes/canon.css + canon.js)
 * and stardust/chrome/header-contract.json:
 * - < 768px: the hamburger toggles the drawer (height transition .35s); Products / Solutions /
 *   Resources expand their mega list inline; Escape closes an open list and returns focus.
 * - >= 768px: mega panels open on hover (CSS) and toggle on click; outside click closes.
 * - the search link opens the search modal (fade .15s, dialog slide .3s, scroll lock, focus
 *   into the dialog); Close, the backdrop and the search link close it.
 * - the dark nav is fixed at the top at every scroll position (captured: no hide / morph).
 * Authored /nav: section 1 = brand link + logo, section 2 = the nav list (nested lists = mega
 * columns), section 3 = tools (search, login, signup). Authored nodes are MOVED into the slots.
 * @ew-exempt chrome: the nav is authored in its own /nav document, never edited in-page.
 */

const isDesktop = window.matchMedia('(width >= 768px)');

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  node.append(...children);
  return node;
}

/** the trigger link of a list item: `li > a` (authored) or `li > p > a` (delivered, #98) */
function unwrapTrigger(li) {
  const p = li.querySelector(':scope > p');
  if (p) p.replaceWith(...p.childNodes);
  return li.querySelector(':scope > a, :scope > strong > a');
}

/** moves a list item's own text (no link) into a new anchor */
function textTrigger(li) {
  const a = el('a', { href: '#', role: 'button' });
  [...li.childNodes].filter((n) => !(n.nodeType === 1 && n.matches('ul, ol')))
    .forEach((n) => a.append(n));
  li.prepend(a);
  return a;
}

/** path without a trailing slash (folder index `/x/` and leaf `/x` name the same page) */
function normPath(href) {
  const url = new URL(href, window.location);
  if (url.origin !== window.location.origin) return null;
  return url.pathname.replace(/\/+$/, '') || '/';
}

/**
 * marks the top-level item whose link, or any link of its menu, is the current page — the live
 * site's current-menu-item / current-menu-ancestor (Contact on /support, Resources on /blog)
 */
function markCurrent(list) {
  const here = normPath(window.location.href);
  const item = [...list.children].find((li) => [...li.querySelectorAll('a[href]')]
    .some((a) => !a.getAttribute('href').startsWith('#') && normPath(a.href) === here));
  if (!item) return;
  item.classList.add('is-current');
  const link = item.querySelector(':scope > .site-nav-link');
  if (link && link.getAttribute('href') !== '#' && normPath(link.href) === here) {
    link.setAttribute('aria-current', 'page');
  }
}

function decorateMega(list) {
  list.classList.add('mega');
  [...list.children].forEach((col) => {
    col.classList.add('mega-col');
    const head = unwrapTrigger(col) || textTrigger(col);
    head.classList.add('mega-head');
    if (head.getAttribute('href') === '#') {
      head.addEventListener('click', (e) => e.preventDefault());
    }
    const sub = col.querySelector(':scope > ul');
    if (!sub) {
      head.classList.add('mega-head-plain');
      col.classList.add('mega-col-plain');
      return;
    }
    sub.classList.add('mega-sub');
    sub.querySelectorAll(':scope > li').forEach((li) => {
      const a = unwrapTrigger(li);
      if (!a) return;
      a.classList.add('mega-link');
      if (a.parentElement.tagName === 'STRONG') {
        a.classList.add('mega-head');
        col.classList.add('mega-col-rule');
      }
    });
  });
}

function closeItem(item) {
  item.classList.remove('is-open');
  const trigger = item.querySelector(':scope > .site-nav-link');
  if (trigger) trigger.setAttribute('aria-expanded', 'false');
}

function buildSearchModal() {
  const field = el('input', {
    type: 'search',
    id: 'search-form-1',
    class: 'search-modal-field',
    placeholder: 'Search for keywords, products, resources',
    'aria-label': 'SEARCH DAT',
    name: 's',
    value: '',
  });
  const submit = el('button', {
    class: 'search-modal-submit', type: 'submit', 'aria-label': 'Search',
  }, el('span', { class: 'search-icon', 'aria-hidden': 'true' }));
  const form = el(
    'form',
    {
      role: 'search', method: 'get', class: 'search-modal-form', action: 'https://www.dat.com/',
    },
    el('div', { class: 'search-modal-group' }, field, submit),
  );
  const close = el('button', {
    type: 'button', class: 'search-modal-close', 'aria-label': 'Close',
  }, el('span', { 'aria-hidden': 'true' }, '×'));
  const dialog = el(
    'div',
    { class: 'search-modal-dialog' },
    el(
      'div',
      { class: 'search-modal-content' },
      el('div', { class: 'search-modal-header' }, close),
      el('div', { class: 'search-modal-body' }, form),
    ),
  );
  const modal = el('div', {
    class: 'search-modal', id: 'searchModal', tabindex: '-1', 'aria-hidden': 'true',
  }, dialog);
  modal.hidden = true;
  return modal;
}

function wireSearch(nav, modal, search) {
  const open = () => {
    modal.hidden = false;
    modal.removeAttribute('aria-hidden');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('role', 'dialog');
    document.body.classList.add('has-modal');
    requestAnimationFrame(() => requestAnimationFrame(() => modal.classList.add('is-open')));
    modal.focus();
  };
  const close = () => {
    modal.classList.remove('is-open');
    document.body.classList.remove('has-modal');
    modal.setAttribute('aria-hidden', 'true');
    modal.removeAttribute('aria-modal');
    setTimeout(() => {
      modal.hidden = true;
    }, 300);
  };
  search.addEventListener('click', (e) => {
    e.preventDefault();
    if (modal.hidden) open();
    else close();
  });
  modal.querySelector('.search-modal-close').addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
}

function wireDrawer(nav, toggle, menu) {
  toggle.addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    if (open) {
      nav.classList.add('is-open');
      const h = menu.scrollHeight;
      menu.style.height = '0px';
      requestAnimationFrame(() => {
        menu.style.height = `${h}px`;
      });
      menu.addEventListener('transitionend', () => {
        menu.style.height = '';
      }, { once: true });
    } else {
      menu.style.height = `${menu.scrollHeight}px`;
      requestAnimationFrame(() => {
        menu.style.height = '0px';
        menu.addEventListener('transitionend', () => {
          nav.classList.remove('is-open');
          menu.style.height = '';
        }, { once: true });
      });
    }
    toggle.setAttribute('aria-expanded', String(open));
  });
}

function wireMega(nav) {
  nav.querySelectorAll('.site-nav-item-mega > .site-nav-link').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const item = trigger.parentElement;
      const open = !item.classList.contains('is-open');
      nav.querySelectorAll('.site-nav-item.is-open').forEach((o) => {
        if (o !== item) closeItem(o);
      });
      item.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', String(open));
    });
  });
  nav.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const item = nav.querySelector('.site-nav-item.is-open');
    if (!item) return;
    closeItem(item);
    item.querySelector(':scope > .site-nav-link').focus();
  });
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target)) nav.querySelectorAll('.site-nav-item.is-open').forEach(closeItem);
  });
}

/**
 * loads and decorates the header
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  const navMeta = getMetadata('nav');
  const navPath = navMeta ? new URL(navMeta, window.location).pathname : '/nav';
  const fragment = await loadFragment(navPath);
  if (!fragment) return;
  const [brandSection, listSection, toolsSection] = [...fragment.querySelectorAll(':scope > .section')];

  block.textContent = '';
  const nav = el('nav', { class: 'site-nav', id: 'top-nav', 'aria-label': 'Main' });

  // brand slot: the authored logo link
  const brand = el('div', { class: 'site-nav-brand' });
  const brandContent = brandSection && brandSection.querySelector('.default-content-wrapper');
  if (brandContent) {
    const pic = brandContent.querySelector('picture, img');
    const link = brandContent.querySelector('a');
    if (pic && link && !link.contains(pic)) {
      const host = pic.closest('p');
      link.textContent = '';
      link.append(pic);
      if (host && !host.textContent.trim() && !host.querySelector('picture, img')) host.remove();
    }
    if (link) link.removeAttribute('title');
    brand.append(...brandContent.childNodes);
  }

  const toggle = el('button', {
    class: 'site-nav-toggle',
    type: 'button',
    'aria-controls': 'main-menu',
    'aria-expanded': 'false',
    'aria-label': 'Toggle navigation',
  }, el('span', { class: 'site-nav-toggle-icon' }));

  // list slot: the authored nav list + the tool items
  const menu = el('div', { class: 'site-nav-menu', id: 'main-menu' });
  const list = (listSection && listSection.querySelector('ul')) || el('ul');
  list.classList.add('site-nav-list');
  [...list.children].forEach((li) => {
    li.classList.add('site-nav-item');
    const sub = li.querySelector(':scope > ul');
    const trigger = unwrapTrigger(li) || textTrigger(li);
    trigger.classList.add('site-nav-link');
    trigger.removeAttribute('title');
    if (!sub) return;
    li.classList.add('site-nav-item-mega');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-haspopup', 'true');
    trigger.append(el('span', { class: 'site-nav-caret', 'aria-hidden': 'true' }));
    decorateMega(sub);
  });
  markCurrent(list);

  let search;
  const tools = toolsSection ? [...toolsSection.querySelectorAll('li')] : [];
  const buttons = [];
  tools.forEach((li) => {
    const a = unwrapTrigger(li);
    if (!a) return;
    li.classList.add('site-nav-item');
    a.removeAttribute('title');
    list.append(li);
    if (a.getAttribute('href').includes('#search')) {
      search = a;
      a.classList.add('site-nav-link', 'search-link');
      // icon-only like the live link; the authored word stays its accessible name (labelledby)
      const label = el('span', { id: 'site-nav-search-label', hidden: '' });
      label.append(...a.childNodes);
      a.setAttribute('aria-labelledby', label.id);
      a.append(el('span', { class: 'search-icon', 'aria-hidden': 'true' }));
      li.append(label);
    } else {
      a.classList.add('site-nav-btn');
      buttons.push(a);
    }
  });
  if (buttons.length > 1) buttons[buttons.length - 1].classList.add('site-nav-btn-blue');
  menu.append(list);

  nav.append(brand, toggle, menu);
  const modal = buildSearchModal();
  block.append(nav, modal);

  wireDrawer(nav, toggle, menu);
  wireMega(nav);
  if (search) wireSearch(nav, modal, search);
  isDesktop.addEventListener('change', () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  });
}
