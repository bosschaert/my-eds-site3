/**
 * rescards — dark resource-card band: centred head, 4 icon cards (whole card links to the
 * "Learn more" target), foot CTA. On phones the cards become a looping carousel
 * of presentational copies (2 loop clones each side, starts on the 3rd card) with dots.
 * Schema: stardust/eds-schema/fleet-compliance.json § rescards.
 * Decode tier: template-slotted head/foot, reconstructive cards.
 *
 * Authoring rows: head row (h2 + paragraph); one row per card (icon image, h4 title,
 * teaser paragraph, plain "Learn more" link paragraph); foot row (bold-link CTA).
 */
function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

function stripInstrumentation(el) {
  el.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  el.removeAttribute('data-prose-index');
  return el;
}

const isCta = (el) => !!el.querySelector('a.button, strong > a, em > a');
const isMedia = (el) => el.matches('picture, img') || !!el.querySelector('picture, img');
const isCardRow = (row) => !!row.querySelector('h3, h4, h5, h6') && !!row.querySelector('picture, img');
const STEP = 255;

function buildCard(row) {
  const card = document.createElement('li');
  card.className = 'rcard';
  const link = document.createElement('a');
  link.className = 'rcard-link';
  let more = null;
  [...row.querySelectorAll(':scope > div > *')].forEach((el) => {
    if (isMedia(el)) {
      link.append(el);
      card.append(link);
    } else if (/^H[1-6]$/.test(el.tagName)) {
      card.append(wrapNode(el, 'rcard-title'));
    } else if (el.querySelector('a') && !more) {
      more = el;
    } else {
      card.append(wrapNode(el, 'rcard-text'));
    }
  });
  if (more) {
    const a = more.querySelector('a');
    link.href = a.href;
    a.replaceWith(...a.childNodes);
    card.append(wrapNode(more, 'rcard-more'));
  }
  if (!link.parentElement) card.prepend(link);
  return card;
}

function initCarousel(root) {
  const track = root.querySelector('.rescar-track');
  const items = [...track.children];
  if (items.length < 2) return;
  const lead = Math.min(2, items.length);
  items.slice(-lead).reverse().forEach((li) => track.prepend(li.cloneNode(true)));
  items.slice(0, lead).forEach((li) => track.append(li.cloneNode(true)));
  const dots = root.querySelector('.rescar-dots');
  const go = (i) => {
    track.style.setProperty('--rx', `${-(lead + i) * STEP}px`);
    [...dots.children].forEach((d, k) => d.classList.toggle('active', k === i));
  };
  [...dots.children].forEach((d, k) => d.addEventListener('click', () => go(k)));
  go(Math.min(2, items.length - 1));
}

function navButton(cls, label, glyph) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = cls;
  b.setAttribute('aria-label', label);
  const s = document.createElement('span');
  s.setAttribute('aria-label', label);
  s.textContent = glyph;
  b.append(s);
  return b;
}

export default function decorate(block) {
  const rows = [...block.querySelectorAll(':scope > div')];
  const firstCard = rows.findIndex(isCardRow);
  const head = document.createElement('div');
  head.className = 'rescards-head';
  const foot = document.createElement('div');
  foot.className = 'rescards-foot';
  const grid = document.createElement('ul');
  grid.className = 'rescards-grid';

  rows.forEach((row, i) => {
    if (isCardRow(row)) {
      grid.append(buildCard(row));
      return;
    }
    [...row.querySelectorAll(':scope > div > *')].forEach((el) => {
      if (isCta(el)) foot.append(el);
      else if (firstCard >= 0 && i > firstCard) foot.append(el);
      else if (/^H[1-6]$/.test(el.tagName)) head.append(wrapNode(el, 'rescards-title'));
      else head.append(wrapNode(el, 'rescards-text'));
    });
  });

  // phone carousel = presentational copies of the cards (the desktop grid keeps the
  // authored, editable nodes — EW4: copies carry no editor indices and are aria-hidden)
  const car = document.createElement('div');
  car.className = 'rescar';
  car.setAttribute('aria-hidden', 'true');
  const clip = document.createElement('div');
  clip.className = 'rescar-clip';
  const track = document.createElement('ul');
  track.className = 'rescar-track';
  [...grid.children].forEach((li) => {
    const c = stripInstrumentation(li.cloneNode(true));
    c.querySelectorAll('a').forEach((a) => a.setAttribute('tabindex', '-1'));
    track.append(c);
  });
  clip.append(track);
  const nav = document.createElement('div');
  nav.className = 'rescar-nav';
  nav.append(navButton('rescar-prev', 'Previous', '\u2039'), navButton('rescar-next', 'Next', '\u203a'));
  const dots = document.createElement('div');
  dots.className = 'rescar-dots';
  [...grid.children].forEach((_, k) => {
    const d = document.createElement('button');
    d.type = 'button';
    d.className = 'rescar-dot';
    d.setAttribute('aria-label', `Slide ${k + 1}`);
    d.append(document.createElement('span'));
    dots.append(d);
  });
  car.append(clip, nav, dots);
  block.replaceChildren(head, grid, car, foot);
  if (!window.matchMedia('(min-width: 768px)').matches) initCarousel(car);
}
