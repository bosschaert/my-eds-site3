/**
 * blog-top — the DAT blog listing's dark top band: (hidden) page title, featured hero post,
 * three featured report cards, the search bar and the "Stories for:" pills.
 *
 * Schema: stardust/eds-schema/blog.json, section blog-top.
 * Decode tier: template-slotted (title / hero / featured cards / pills). Rows are classified by
 * content, never by index:
 *   - title: the h1 (kept for document outline; hidden like live, where it is display: none)
 *   - hero: a row holding an h2 (picture + h2 + CTA <strong><a></a></strong>)
 *   - featured card: a row holding a picture and a plain title link (picture + p>a + CTA)
 *   - pills: a row holding a list (h3 heading + ul of story labels; the first one is active)
 *
 * The search bar (and its sticky twin, hidden as on live at rest) is site UI, not content:
 * @ew-exempt search UI — "Search" button label and the input placeholder are fixed UI strings of
 * the listing template (live renders them from theme code, no backend here).
 * Pills are UI-only (no backend): the authored label is moved into an <a role="button">.
 *
 * Variant `resources` (the resource library, /resources/): the title is visible, there is no hero;
 * the card rows (picture, date paragraph, category paragraph = icon picture + name, heading with
 * link, text, CTA) become a paged carousel (live: owl-carousel, 3 / 2 / 1 per view, loop, arrows)
 * placed after the search bar. @ew-exempt carousel UI — "Previous" / "Next" arrow labels.
 */

// HARNESS-ONLY fallback: aem.js wrapTextNodes wraps a cell that STARTS with a bare <picture>
// (plus siblings) into one <p>; the delivery pipeline already gives the picture its own <p>.
// Expand that wrapper back into its children (moved, never copied).
function cellChildren(cell) {
  const kids = [...cell.children];
  if (kids.length === 1 && kids[0].tagName === 'P'
    && kids[0].firstElementChild?.tagName === 'PICTURE'
    && kids[0].querySelector(':scope > :is(h1, h2, h3, h4, h5, h6, p, ul, ol)')) {
    const wrapper = kids[0];
    const pic = document.createElement('p');
    pic.append(wrapper.firstElementChild);
    wrapper.before(pic);
    const rest = [...wrapper.children];
    wrapper.replaceWith(...rest);
    return [pic, ...rest];
  }
  return kids;
}

function el(className, tag = 'div') {
  const node = document.createElement(tag);
  if (className) node.className = className;
  return node;
}

function cellNodes(block) {
  const out = [];
  block.querySelectorAll(':scope > div').forEach((row) => {
    const nodes = [];
    row.querySelectorAll(':scope > div').forEach((cell) => nodes.push(...cellChildren(cell)));
    out.push(nodes);
  });
  return out;
}

const isMedia = (n) => n.tagName === 'PICTURE' || n.tagName === 'IMG'
  || (n.tagName === 'P' && !!n.querySelector('picture, img') && !n.textContent.trim());
const isCta = (n) => n.tagName === 'P' && !!n.querySelector('a.button, strong a, em a');
const DATE = /^\s*[A-Z][a-z]+ \d{1,2}, \d{4}\s*$/;

// variant resources: one carousel card (classified by content, never by position)
function resCard(nodes) {
  const card = el('rcard', 'article');
  const media = el('rcard-media', 'a');
  const meta = el('rcard-meta');
  const date = el('rcard-date');
  const cat = el('rcard-cat');
  const body = el('rcard-body');
  const title = el('rcard-title');
  const text = el('rcard-text');
  const more = el('rcard-more');
  nodes.forEach((n) => {
    if (/^H[1-6]$/.test(n.tagName)) title.append(n);
    else if (isMedia(n)) media.append(n);
    else if (n.tagName === 'P' && n.querySelector('picture, img')) {
      // category: icon picture + name; the name is hidden like live (the icon carries it)
      [...n.childNodes].forEach((c) => {
        if (c.nodeType === 3 && c.textContent.trim()) {
          const span = el('rcard-cat-name', 'span');
          span.hidden = true;
          span.append(c);
          n.prepend(span);
        }
      });
      cat.append(n);
    } else if (n.tagName === 'P' && DATE.test(n.textContent)) date.append(n);
    else if (isCta(n)) more.append(n);
    else text.append(n);
  });
  const href = title.querySelector('a[href]')?.getAttribute('href')
    || more.querySelector('a[href]')?.getAttribute('href');
  if (href) media.href = href;
  media.tabIndex = -1;
  media.setAttribute('aria-hidden', 'true');
  meta.append(date, cat);
  body.append(title, text, more);
  card.append(media, meta, body);
  return card;
}

function arrow(className, label) {
  const btn = el(className, 'button');
  btn.type = 'button';
  btn.setAttribute('aria-label', label);
  return btn;
}

// variant resources: paged carousel, loop, cards per view from the CSS custom property
function carousel(cards) {
  const car = el('rcar');
  const viewport = el('rcar-viewport');
  const track = el('rcar-track');
  track.append(...cards);
  viewport.append(track);
  const prev = arrow('rcar-prev', 'Previous');
  const next = arrow('rcar-next', 'Next');
  let index = 0;
  const show = () => {
    const step = cards[1] ? cards[1].offsetLeft - cards[0].offsetLeft : 0;
    track.style.transform = `translateX(${-index * step}px)`;
  };
  const move = (dir) => {
    const per = parseInt(getComputedStyle(car).getPropertyValue('--per-view'), 10) || 1;
    const last = Math.max(cards.length - per, 0);
    if (dir > 0) index = index >= last ? 0 : Math.min(index + per, last);
    else index = index <= 0 ? last : Math.max(index - per, 0);
    show();
  };
  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  window.addEventListener('resize', show);
  car.append(viewport, prev, next);
  return car;
}

// interim: search runs on the source site until a query index exists (owner decision)
function searchBar(name, base) {
  const bar = el('bsearch');
  const form = el('bsearch-form', 'form');
  form.setAttribute('role', 'search');
  form.action = base;
  form.method = 'get';
  const icon = el('bsearch-icon', 'span');
  icon.setAttribute('aria-hidden', 'true');
  const input = el('bsearch-input', 'input');
  input.type = 'text';
  input.name = name;
  input.title = 'Search';
  input.placeholder = 'What can we help you find?';
  const clear = el('bsearch-clear', 'button');
  clear.type = 'submit';
  clear.setAttribute('aria-label', 'Clear search');
  form.append(icon, input, clear);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const term = input.value.trim();
    if (term) window.location.href = `${base}?s=${encodeURIComponent(term)}`;
  });
  const go = el('bsearch-go');
  const btn = el('bsearch-btn', 'button');
  btn.type = 'button';
  btn.textContent = 'Search';
  btn.addEventListener('click', () => form.requestSubmit());
  go.append(btn);
  bar.append(form, go);
  return bar;
}

export default function decorate(block) {
  if (block.querySelector('.blog-top-inner')) return; // EW9 re-entrant
  const isRes = block.classList.contains('resources');
  const resCards = [];
  const rows = cellNodes(block);
  const inner = el('blog-top-inner');
  const titleSlot = el('blog-top-title');
  const hero = el('blog-hero');
  const feat = el('blog-feat');
  const pills = el('bpills');
  const pillsInner = el('bpills-inner');
  pills.append(pillsInner);

  rows.forEach((nodes) => {
    const h1 = nodes.find((n) => n.tagName === 'H1');
    const h2 = nodes.find((n) => n.tagName === 'H2');
    const list = nodes.find((n) => n.tagName === 'UL' || n.tagName === 'OL');
    if (h1) {
      titleSlot.append(...nodes);
    } else if (h2) {
      const media = el('blog-hero-media');
      const body = el('blog-hero-body');
      nodes.forEach((n) => {
        if (isMedia(n)) media.append(n);
        else body.append(n);
      });
      hero.append(media, body);
    } else if (list) {
      pillsInner.append(...nodes);
      list.querySelectorAll('li').forEach((li, i) => {
        const a = el(i === 0 ? 'bpills-pill is-active' : 'bpills-pill', 'a');
        a.setAttribute('role', 'button');
        a.tabIndex = 0;
        a.append(...li.childNodes);
        li.append(a);
      });
    } else if (nodes.length && isRes) {
      resCards.push(resCard(nodes));
    } else if (nodes.length) {
      const card = el('blog-feat-card');
      const media = el('blog-feat-media');
      const body = el('blog-feat-body');
      const link = el('blog-feat-link');
      const cta = el('blog-feat-cta');
      nodes.forEach((n) => {
        if (isMedia(n)) media.append(n);
        else if (isCta(n)) cta.append(n);
        else link.append(n);
      });
      body.append(link, cta);
      card.append(media, body);
      feat.append(card);
    }
  });

  // the hero and feature pictures are the LCP candidates of the page
  block.querySelectorAll('img').forEach((img, i) => {
    if (i === 0) img.loading = 'eager';
  });

  inner.append(titleSlot, hero, feat);
  const sticky = el('bsearch-sticky');
  sticky.hidden = true;
  sticky.setAttribute('aria-hidden', 'true');
  const base = `https://www.dat.com/${isRes ? 'resources' : 'blog'}/`;
  sticky.append(searchBar('searchSticky', base));
  const filterBtn = el('bsearch-filter', 'button');
  filterBtn.type = 'button';
  filterBtn.setAttribute('aria-label', 'Filters');
  filterBtn.tabIndex = -1;
  sticky.append(filterBtn);

  if (isRes) {
    inner.replaceChildren(titleSlot);
    block.replaceChildren(inner, sticky, searchBar('search', base), carousel(resCards), pills);
    return;
  }
  block.replaceChildren(inner, sticky, searchBar('search', base), pills);
}
