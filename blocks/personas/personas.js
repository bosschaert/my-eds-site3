/**
 * personas — section title + persona cards (eyebrow, name, CTA, photo, blurb).
 * Schema: stardust/eds-schema/index.json § personas. Decode tier: reconstructive (repeat group).
 *
 * Authoring: first row = section title (h2); then one row per card:
 *   h4 eyebrow, h3 name, <strong> link CTA, image, blurb paragraph (any order inside the row).
 * A flattened single cell is segmented on the card heading (h3) with the eyebrow buffered.
 */

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

const isMedia = (el) => el.matches('picture, img') || !!el.querySelector('picture, img');

function collectNodes(block) {
  const out = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    let kids = [...cell.children];
    if (kids.length === 1 && kids[0].tagName === 'P' && kids[0].querySelector('picture, img')
      && kids[0].childNodes.length > 1) {
      kids = [...kids[0].childNodes].map((n) => {
        if (n.nodeType === 1) return n;
        // HARNESS-ONLY fallback (EW5): wrap a bare text node, never copy it
        if (n.textContent.trim()) {
          const p = document.createElement('p');
          p.append(n);
          return p;
        }
        return null;
      }).filter(Boolean);
    }
    out.push(...kids);
  });
  return out;
}

function buildCard(parts) {
  const card = document.createElement('div');
  card.className = 'persona';
  parts.forEach((el) => {
    const link = el.matches('a') ? el : el.querySelector('a');
    if (el.tagName === 'H3') card.append(wrapNode(el, 'persona-name'));
    else if (/^H[4-6]$/.test(el.tagName)) card.append(wrapNode(el, 'persona-eyebrow'));
    else if (isMedia(el)) card.append(wrapNode(el, 'persona-img'));
    else if (link) card.append(wrapNode(el, 'persona-cta'));
    else card.append(wrapNode(el, 'persona-text'));
  });
  return card;
}

export default function decorate(block) {
  const nodes = collectNodes(block);
  const head = document.createElement('div');
  head.className = 'personas-head';
  const grid = document.createElement('div');
  grid.className = 'personas-grid';
  let current = null;
  let pending = [];
  nodes.forEach((el) => {
    if (/^H[12]$/.test(el.tagName)) {
      head.append(el);
    } else if (/^H[4-6]$/.test(el.tagName) && (!current || current.some((n) => n.tagName === 'H3'))) {
      // an eyebrow before its name opens the next card
      if (current) grid.append(buildCard(current));
      current = null;
      pending.push(el);
    } else if (el.tagName === 'H3') {
      if (current && current.some((n) => n.tagName === 'H3')) grid.append(buildCard(current));
      current = [...pending, el];
      pending = [];
    } else if (current) {
      current.push(el);
    } else {
      pending.push(el);
    }
  });
  if (current) grid.append(buildCard(current));
  pending.forEach((el) => grid.append(el));
  const out = [];
  if (head.children.length) out.push(head);
  out.push(grid);
  block.replaceChildren(...out);
}
