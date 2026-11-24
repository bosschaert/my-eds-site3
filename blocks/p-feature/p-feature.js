/**
 * p-feature — program feature row: section title + lead, a photo, and a list of check items
 * (item title + body). Two layouts, chosen by the block variant:
 *   p-feature (text-right): centred head above the row, photo left / items right
 *   p-feature (text-left):  title + lead + items left, photo right
 *
 * Schema: stardust/eds-schema/drug-testing.json, sections p-feature (heading, body,
 * repeat group of LI.p-item = heading + body).
 * Decode tier: template-slotted head/media + reconstructive item list (segmented on the
 * item heading tag, the most frequent heading below the title).
 *
 * Authoring (one cell or several rows; classified by content, order free):
 *   - the section title: the first h2 (or the highest-level heading)
 *   - lead paragraph(s): paragraphs before the first item heading
 *   - picture: the row photo
 *   - items: a heading (h5) followed by its body paragraph(s)
 *
 *   - CTA paragraphs: <strong><a></a></strong> (primary) / <em><a></a></em> (outline) — after
 *     the items, they stack below the list
 *
 * @variants block class: text-right | text-left | photo | report (default text-right)
 *   photo:  photo left (5/12), title + items + CTAs right (7/12), copy vertically centred
 *   report: the picture paints the left third as a cover background (+ the theme's corner
 *           shape), title + two-column items + CTA right
 *   tight-top (modifier): the head sits 13px under the hero band instead of 84px (the
 *           source section overlaps the scroll band on some program pages)
 */

function el(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

function collectNodes(block) {
  const out = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    let kids = [...cell.children];
    if (kids.length === 1 && kids[0].tagName === 'P' && kids[0].querySelector('picture, img')) {
      kids = [...kids[0].childNodes].map((n) => {
        if (n.nodeType === 1) return n;
        // HARNESS-ONLY fallback (EW5): move a bare text node into a <p>, never copy it
        if (n.textContent.trim()) {
          const p = document.createElement('p');
          p.append(n);
          return p;
        }
        return null;
      }).filter(Boolean);
    }
    if (kids.length) out.push(...kids);
    else if (cell.textContent.trim()) {
      // HARNESS-ONLY fallback (EW5): wrap the existing text nodes
      const p = document.createElement('p');
      p.append(...cell.childNodes);
      out.push(p);
    }
  });
  return out;
}

const level = (n) => Number(n.tagName.slice(1));
const isHeading = (n) => /^H[1-6]$/.test(n.tagName);
const isCta = (n) => n.tagName === 'P' && !n.querySelector('picture, img')
  && (n.classList.contains('button-wrapper')
    || (n.children.length === 1 && /^(STRONG|EM)$/.test(n.firstElementChild.tagName)
      && !!n.firstElementChild.querySelector('a[href]')
      && n.textContent.trim() === n.firstElementChild.textContent.trim()));

export default function decorate(block) {
  if (block.querySelector(':scope > .p-feature-row')) return; // EW9: already decorated
  const textLeft = block.classList.contains('text-left');
  const photo = block.classList.contains('photo') || block.classList.contains('report');
  if (!textLeft && !photo) block.classList.add('text-right');

  const nodes = collectNodes(block);
  const headings = nodes.filter(isHeading);
  const top = Math.min(...headings.map(level));
  const titleNode = headings.find((h) => level(h) === top);
  const itemHeadings = headings.filter((h) => h !== titleNode);

  const media = el('p-feature-media');
  const title = el('p-feature-title');
  const lead = el('p-feature-lead');
  const list = el('p-feature-list');
  const ctas = el('p-feature-ctas');
  let item = null;
  let body = null;

  nodes.forEach((n) => {
    if (n === titleNode) {
      title.append(n);
    } else if (n.matches('picture, img') || (n.tagName === 'P' && n.querySelector('picture, img')
      && !n.textContent.trim())) {
      media.append(n.querySelector('picture') || n);
    } else if (isCta(n) && (item || nodes.slice(nodes.indexOf(n)).every((x) => isCta(x)))) {
      ctas.append(n);
    } else if (itemHeadings.includes(n)) {
      item = el('p-item');
      const text = el('p-item-text');
      const head = el('p-item-title');
      head.append(n);
      body = el('p-item-body');
      text.append(head, body);
      item.append(el('p-item-icon', 'span'), text);
      list.append(item);
    } else if (item) {
      body.append(n);
    } else {
      lead.append(n);
    }
  });

  const copy = el('p-feature-copy');
  const row = el('p-feature-row');
  if (photo) {
    copy.append(title, lead, list);
    if (ctas.children.length) copy.append(ctas);
    if (block.classList.contains('report')) {
      const shape = el('p-feature-shape', 'span');
      shape.setAttribute('aria-hidden', 'true');
      media.append(shape);
    }
    row.append(media, copy);
    block.replaceChildren(row);
  } else if (textLeft) {
    copy.append(title, lead, list);
    if (ctas.children.length) copy.append(ctas);
    row.append(copy, media);
    block.replaceChildren(row);
  } else {
    const head = el('p-feature-head');
    head.append(title, lead);
    copy.append(list);
    if (ctas.children.length) copy.append(ctas);
    row.append(media, copy);
    block.replaceChildren(head, row);
  }
}
