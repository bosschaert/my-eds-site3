/**
 * s-contact — support duo: two support cards (title, product links, opening hours,
 * phone / email rows) set in two masonry columns with two photos.
 *
 * Schema: stardust/eds-schema/help.json (prototype div.s-duo: s-card--support ×2 + 2 images).
 * Decode tier: reconstructive over rows, classified by content —
 *   - a row holding only a picture = a photo;
 *   - any other row = a card. Inside a card, by content: the heading = title; paragraphs
 *     holding one http(s) link = product links; tel:/mailto: link paragraphs = contact rows
 *     (icon by scheme); the remaining paragraphs = opening hours, read as label / value
 *     pairs. Hours and contacts are separated by rules (presentational <hr>).
 *   Rows are split in two halves = the two desktop columns (authored order: card, photo |
 *   photo, card). On phones the columns dissolve and each card precedes its photo.
 * A card with a single product link uses the one-column link list (live Keypoint card).
 */

function el(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

function external(a) {
  const { host, pathname } = new URL(a.href, window.location.href);
  return (host !== window.location.host && host !== 'www.dat.com') || pathname.endsWith('.pdf');
}

const linkOf = (p) => (p.tagName === 'P' && p.querySelector('a')
  && p.textContent.trim() === p.querySelector('a').textContent.trim()
  ? p.querySelector('a') : null);

function contactRow(p, a) {
  p.classList.add('s-contact-row');
  const icon = el(`s-contact-icon ${a.protocol === 'tel:' ? 'is-phone' : 'is-mail'}`, 'span');
  icon.setAttribute('aria-hidden', 'true');
  p.prepend(icon);
  return p;
}

function buildCard(row) {
  const card = el('s-contact-card');
  const head = el('s-contact-head');
  const links = el('s-contact-links');
  const hours = el('s-contact-hours');
  const contacts = el('s-contact-rows');
  const rest = [];
  let pair = null;
  row.querySelectorAll(':scope > div > *').forEach((node) => {
    const a = linkOf(node);
    if (/^H[1-6]$/.test(node.tagName) && !head.childElementCount) {
      head.append(node);
    } else if (a && /^(tel|mailto):$/.test(a.protocol)) {
      contacts.append(contactRow(node, a));
    } else if (a) {
      node.classList.add('s-contact-link');
      if (external(a)) {
        a.target = '_blank';
        a.rel = 'noopener';
      }
      const chevron = el('s-contact-chevron', 'span');
      chevron.setAttribute('aria-hidden', 'true');
      a.append(chevron);
      links.append(node);
    } else if (node.tagName === 'P') {
      if (!pair) {
        pair = el('s-contact-day');
        node.classList.add('s-contact-label');
        pair.append(node);
        hours.append(pair);
      } else {
        node.classList.add('s-contact-value');
        pair.append(node);
        pair = null;
      }
    } else {
      rest.push(node);
    }
  });
  if (links.childElementCount === 1) links.classList.add('is-one');
  card.append(head);
  if (links.childElementCount) card.append(links);
  [hours, contacts].forEach((group) => {
    if (!group.childElementCount) return;
    const rule = el('s-contact-rule', 'hr');
    card.append(rule, group);
  });
  card.append(...rest);
  return card;
}

export default function decorate(block) {
  if (block.querySelector('.s-contact-col')) return;
  const items = [...block.children].map((row) => {
    const onlyPicture = row.querySelector('picture, img')
      && !row.textContent.trim() && !row.querySelector('h1, h2, h3, h4, h5, h6, a');
    if (onlyPicture) {
      const photo = el('s-contact-photo');
      photo.append(...row.querySelectorAll(':scope > div > *'));
      return photo;
    }
    return buildCard(row);
  });
  const half = Math.ceil(items.length / 2);
  const cols = [items.slice(0, half), items.slice(half)].map((group) => {
    const col = el('s-contact-col');
    col.append(...group);
    return col;
  });
  block.replaceChildren(...cols);
}
