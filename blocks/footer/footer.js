import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * Footer — the mizuhobank.co.jp footer + floating chrome, template-slotted.
 *
 * The authored `/footer` document (default content only), by section:
 *   1..n-2  bands — each becomes one `.footer-menu` row; inside a band a bold-only `<p>`
 *           (`<p><strong>…</strong></p>`) opens a headed column, a plain `<p>` is the
 *           column text, a `<ul>` of `<strong>`-wrapped links is the button list, a `<ul>`
 *           right after a heading is a note list, any other `<ul>` a link list.
 *           A band holding only plain text is the copyright line.
 *   n-1     (same rules — usually the copyright band)
 *   n       floating chrome — `<ul>` (chat support, help) + `<p><a>` page-top link.
 * Markup and classes follow stardust/prototypes/partials/{footer,floating}.html so the
 * canon CSS (footer.css) applies unchanged. Page metadata `footer-variant: top` adds the
 * home page's `.top-footer` variant.
 */

function h(tag, attrs = {}, ...kids) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'class') node.className = v;
    else node.setAttribute(k, v);
  });
  kids.flat().filter((k) => k !== null && k !== undefined).forEach((k) => node.append(k));
  return node;
}

function sectionsOf(fragment) {
  return [...fragment.querySelectorAll(':scope > .section')].map((section) => {
    const wrapper = section.querySelector(':scope > .default-content-wrapper') || section;
    return [...wrapper.children];
  });
}

const isHead = (n) => n.matches('p')
  && !n.querySelector('a')
  && n.querySelector('strong')
  && n.textContent.trim() === n.querySelector('strong').textContent.trim();
const isButtonList = (n) => n.matches('ul, ol')
  && n.querySelector('a')
  && [...n.querySelectorAll('a')].every((a) => a.closest('strong'));
const isPlainText = (n) => n.matches('p') && !n.querySelector('a, strong');

function decorateBand(nodes) {
  if (nodes.length && nodes.every(isPlainText)) {
    nodes.forEach((p) => p.classList.add('footer-copyright__text'));
    return h('div', { class: 'footer-menu footer-copyright' }, nodes);
  }
  const band = h('div', { class: 'footer-menu' });
  let item = null;
  let headed = false;
  let lastKind = '';
  const open = () => {
    item = h('div', { class: 'footer-menu__item' });
    band.append(item);
    headed = false;
  };
  nodes.forEach((n) => {
    if (isHead(n)) {
      open();
      headed = true;
      n.classList.add('footer-menu__head');
      item.append(n);
      lastKind = 'head';
      return;
    }
    if (n.matches('ul, ol')) {
      if (isButtonList(n)) {
        open();
        n.className = 'footer-menu__button-list';
        [...n.children].forEach((li) => {
          li.className = 'footer-menu__button-list-item';
          li.querySelectorAll('a').forEach((a) => a.classList.add('footer__button'));
        });
        item.append(n);
        lastKind = 'buttons';
        return;
      }
      if (headed && (lastKind === 'head' || lastKind === 'note')) {
        n.className = 'footer-menu__note-list';
        [...n.children].forEach((li) => { li.className = 'footer-menu__note-list-item'; });
        item.append(n);
        lastKind = 'note';
        return;
      }
      open();
      n.className = 'footer-menu__list';
      [...n.children].forEach((li) => {
        li.className = 'footer-menu__list-item';
        li.querySelectorAll('a').forEach((a) => a.classList.add('footer__link'));
      });
      item.append(n);
      lastKind = 'list';
      return;
    }
    if (!item || lastKind === 'list' || lastKind === 'buttons') open();
    if (n.matches('p')) n.classList.add('footer-menu__text');
    item.append(n);
    lastKind = 'text';
  });
  // a note list followed by another one is the source's `.main-list`
  band.querySelectorAll('.footer-menu__note-list').forEach((ul) => {
    const next = ul.nextElementSibling;
    if (next && next.classList.contains('footer-menu__note-list')) ul.classList.add('main-list');
  });
  return band;
}

function decorateFloating(nodes) {
  const list = nodes.find((n) => n.matches('ul, ol'));
  const pagetopP = nodes.find((n) => n.matches('p') && n.querySelector('a'));
  let rightarea = null;
  if (list) {
    list.className = 'floating-rightarea-list';
    [...list.children].forEach((li) => {
      const a = li.querySelector('a');
      const help = a && /\/help(\/|$|\.)/.test(new URL(a.href, window.location.href).pathname);
      li.className = help
        ? 'floating-rightarea-list__item'
        : 'floating-rightarea-list__item floating-rightarea-list__item-chat';
      if (a) a.classList.add('floating-rightarea-btn', help ? 'floating-rightarea-btn-help' : 'floating-rightarea-btn-chat');
    });
    rightarea = h('div', { class: 'floating-rightarea' }, list);
  }
  let pagetop = null;
  if (pagetopP) {
    const a = pagetopP.querySelector('a');
    a.classList.add('pagetop-btn');
    pagetop = h('div', { class: 'pagetop' }, pagetopP);
    const onScroll = () => pagetop.classList.toggle('is-show', window.scrollY >= window.innerHeight);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    a.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
  return { rightarea, pagetop };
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

  const sections = sectionsOf(fragment);
  const floatingNodes = sections.length > 1 ? sections.pop() : [];
  const inner = h('div', { class: 'footer__inner', id: 'anchorFooter' }, sections.map(decorateBand));
  const { rightarea, pagetop } = decorateFloating(floatingNodes);

  block.classList.add('footer--retail');
  if (getMetadata('footer-variant') === 'top') block.classList.add('top-footer');
  block.id = 'footer-area';
  block.replaceChildren(inner, pagetop || '', rightarea || '');
}
