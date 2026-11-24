/**
 * blist — the DAT blog listing: filter sidebar (UI only), result count, card grid, pager.
 *
 * Schema: stardust/eds-schema/blog.json, section blist.
 * Decode tier: reconstructive. Every authored node is classified by content, never by row index:
 *   - filter head: a row with an h4 (title, <em> "clear all" action, hint paragraph)
 *   - filter group: a row with an h5 (group title, hint paragraph, ul of option labels); the
 *     last group also gets the hidden custom date-range box (live: "Custom" option, closed)
 *   - pager: a list whose items are page links (a row holding only a list)
 *   - count: a paragraph with no link/picture outside a card (the "Records Found" line)
 *   - cards: segmented on the most frequent heading tag (h3); the picture, date paragraph and
 *     category paragraph (icon picture + name) before a card heading are buffered into that
 *     card; the text paragraph and the CTA paragraph after it close it. Leftovers end up in the
 *     main column, never dropped.
 *
 * Live state delivered (captureState): no active filters → the active-filter tags exist but are
 * hidden; the mobile filter overlay and the two date-range pickers exist but are hidden.
 * Tags and overlay are presentational clones of the authored filter labels (EW4: instrumentation
 * stripped, aria-hidden).
 * @ew-exempt filter UI strings — "Select Date & Click Search:", "search",
 *   "Loading...", "Apply Filter", "Cancel", "Apply" are fixed widget UI of the listing template
 *   (live theme code), hidden at rest; not authored content.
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

function stripInstrumentation(node) {
  node.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  node.removeAttribute('data-prose-index');
  node.removeAttribute('data-image-index');
  return node;
}

const isHeading = (n) => /^H[1-6]$/.test(n.tagName);
const hasPicture = (n) => n.matches('picture, img') || !!n.querySelector('picture, img');
const isMedia = (n) => n.matches('picture, img')
  || (n.tagName === 'P' && hasPicture(n) && !n.textContent.trim());
const isCta = (n) => n.tagName === 'P' && !!n.querySelector('a.button, strong a, em a');
const DATE = /^\s*[A-Z][a-z]+ \d{1,2}, \d{4}\s*$/;

function hint(p) {
  const box = el('fhint');
  const icon = el('fhint-icon', 'span');
  icon.setAttribute('aria-hidden', 'true');
  const text = el('fhint-text');
  text.append(p);
  box.append(icon, text);
  return box;
}

function optionList(ul, prefix) {
  [...ul.children].forEach((li, i) => {
    const id = `${prefix}-${i}`;
    const input = el('', 'input');
    input.type = 'checkbox';
    input.id = id;
    const label = el('', 'label');
    label.htmlFor = id;
    label.append(...li.childNodes);
    li.append(input, label);
  });
  return ul;
}

function customRange(id) {
  const box = el('fcustom');
  box.hidden = true;
  const label = el('', 'label');
  label.htmlFor = id;
  label.textContent = 'Select Date & Click Search:';
  const input = el('fcustom-input', 'input');
  input.type = 'text';
  input.id = id;
  const btn = el('fcustom-btn', 'button');
  btn.type = 'button';
  btn.textContent = 'search';
  box.append(label, input, btn);
  return box;
}

function dateRangePicker() {
  const drp = el('drp');
  drp.hidden = true;
  const buttons = el('drp-buttons');
  const sel = el('drp-selected', 'span');
  const cancel = el('drp-cancel', 'button');
  cancel.type = 'button';
  cancel.textContent = 'Cancel';
  const apply = el('drp-apply', 'button');
  apply.type = 'button';
  apply.textContent = 'Apply';
  buttons.append(sel, cancel, apply);
  drp.append(buttons);
  return drp;
}

function buildCard(nodes) {
  const card = el('bcard', 'article');
  const media = el('bcard-media', 'a');
  const meta = el('bcard-meta');
  const date = el('bcard-date');
  const cat = el('bcard-cat');
  const body = el('bcard-body');
  const title = el('bcard-title');
  const text = el('bcard-text');
  const more = el('bcard-more');
  nodes.forEach((n) => {
    if (isHeading(n)) title.append(n);
    else if (isMedia(n)) media.append(n);
    else if (n.tagName === 'P' && hasPicture(n)) {
      // category: icon picture + name; the name is hidden like live (the icon carries it)
      [...n.childNodes].forEach((c) => {
        if (c.nodeType === 3 && c.textContent.trim()) {
          const span = el('bcard-cat-name', 'span');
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

export default function decorate(block) {
  if (block.querySelector('.blist-main')) return; // EW9 re-entrant
  const side = el('blist-side', 'aside');
  const fbox = el('fbox');
  const main = el('blist-main');
  const loading = el('blist-loading', 'p');
  loading.hidden = true;
  loading.textContent = 'Loading...';
  const count = el('blist-count');
  const grid = el('blist-grid');
  const pager = el('bpager', 'nav');
  pager.setAttribute('aria-label', 'Pagination');
  const leftovers = el('blist-more');

  const head = el('fgroup-head fgroup-head-active');
  const groups = [];
  const cardNodes = [];

  block.querySelectorAll(':scope > div').forEach((row) => {
    const nodes = [];
    row.querySelectorAll(':scope > div').forEach((cell) => nodes.push(...cellChildren(cell)));
    const h4 = nodes.find((n) => n.tagName === 'H4');
    const h5 = nodes.find((n) => n.tagName === 'H5');
    if (h4) {
      const title = el('fbox-title');
      nodes.forEach((n) => {
        if (n === h4) title.append(n);
        else if (n.querySelector('em, strong')) {
          // the "clear all filters" action: the authored mark is moved into an action link
          const mark = n.querySelector('em, strong');
          const action = el('fbox-clear', 'a');
          action.setAttribute('role', 'button');
          action.tabIndex = 0;
          mark.before(action);
          action.append(mark);
          title.append(n);
        } else head.append(hint(n));
      });
      head.prepend(title);
    } else if (h5) {
      const ghead = el('fgroup-head');
      const opts = [];
      nodes.forEach((n) => {
        if (n === h5) ghead.append(n);
        else if (n.tagName === 'UL' || n.tagName === 'OL') opts.push(n);
        else ghead.append(hint(n));
      });
      groups.push({ head: ghead, lists: opts });
    } else if (nodes.length === 1 && nodes[0].tagName === 'UL') {
      const ul = nodes[0];
      [...ul.children].forEach((li) => {
        if (!li.querySelector('a')) li.setAttribute('aria-current', 'page');
      });
      pager.append(ul);
    } else if (nodes.length === 1 && nodes[0].tagName === 'P' && !hasPicture(nodes[0])
      && !nodes[0].querySelector('a')) {
      count.append(nodes[0]);
    } else {
      cardNodes.push(...nodes);
    }
  });

  // reconstructive card segmentation on the most frequent heading tag
  const freq = {};
  cardNodes.filter(isHeading).forEach((h) => {
    freq[h.tagName] = (freq[h.tagName] || 0) + 1;
  });
  const cardTag = Object.keys(freq).sort((a, b) => freq[b] - freq[a])[0];
  let buffer = [];
  let current = null;
  const flush = () => {
    if (current) grid.append(buildCard(current));
    current = null;
  };
  cardNodes.forEach((n) => {
    if (n.tagName === cardTag) {
      flush();
      current = [...buffer, n];
      buffer = [];
    } else if (current && !isMedia(n) && !hasPicture(n) && !DATE.test(n.textContent)) {
      current.push(n);
    } else {
      if (current) flush();
      buffer.push(n);
    }
  });
  flush();
  leftovers.append(...buffer);

  // active-filter tags: hidden clones of every option label (no filter is active at rest)
  const tags = el('ftags', 'span');
  groups.forEach((g) => g.lists.forEach((ul) => [...ul.children].forEach((li) => {
    const tag = el('ftag', 'a');
    tag.hidden = true;
    tag.setAttribute('aria-hidden', 'true');
    tag.append(...[...li.childNodes].map((c) => {
      const copy = c.cloneNode(true);
      return copy.nodeType === 1 ? stripInstrumentation(copy) : copy;
    }));
    tags.append(tag);
  })));

  // sidebar: head + tags, then the groups (rules between all but the last, as on live)
  const first = el('fgroup');
  first.append(head, tags);
  const last = el('fgroup');
  groups.forEach((g, i) => {
    const target = i === groups.length - 1 && groups.length > 1 ? last : first;
    if (target === first) target.append(el('', 'hr'));
    const isLast = i === groups.length - 1;
    g.lists.forEach((ul, k) => optionList(ul, `f${i}-${k}`));
    target.append(g.head, ...g.lists);
    if (isLast) target.append(customRange('daterange'));
  });
  fbox.append(first);
  if (last.children.length) fbox.append(last);
  side.append(fbox);

  if (count.children.length) main.append(loading, count);
  else main.append(loading);
  main.append(grid);
  if (leftovers.children.length) main.append(leftovers);
  // the pager items are inline; keep the word gaps live has between them
  pager.querySelectorAll('li + li').forEach((li) => li.before(' '));
  main.append(pager);

  // mobile filter overlay (hidden at rest, as on live): a presentational clone of the sidebar
  const overlay = el('foverlay');
  overlay.hidden = true;
  overlay.setAttribute('aria-hidden', 'true');
  const panel = el('foverlay-panel');
  const apply = el('foverlay-apply');
  const applyTitle = el('', 'h4');
  applyTitle.textContent = 'Apply Filter';
  apply.append(applyTitle);
  const clone = stripInstrumentation(fbox.cloneNode(true));
  clone.querySelectorAll('[id]').forEach((n) => n.setAttribute('id', `${n.id}m`));
  clone.querySelectorAll('label[for]').forEach((n) => n.setAttribute('for', `${n.htmlFor}m`));
  clone.prepend(apply);
  panel.append(el('foverlay-close', 'span'), clone);
  overlay.append(panel);

  block.replaceChildren(side, main, overlay, dateRangePicker(), dateRangePicker());
}
