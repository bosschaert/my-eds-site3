/**
 * s-links — "Helpful links" card: icon title + row of items (chevron text link + blurb).
 *
 * Schema: stardust/eds-schema/help.json (prototype section.s-card--links,
 * repeat group DIV.s-links__item).
 * Decode tier: template-slotted head + reconstructive items: a paragraph holding only a
 * link opens an item, the following nodes are its text (all nodes MOVE, EW1/EW3).
 * Links leaving www.dat.com (and PDFs) open in a new tab, like live.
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

const isLinkPara = (p) => p.tagName === 'P' && p.querySelector('a')
  && p.textContent.trim() === p.querySelector('a').textContent.trim();

export default function decorate(block) {
  if (block.querySelector('.s-links-list')) return;
  const head = el('s-links-head');
  const icon = el('s-links-icon', 'span');
  icon.setAttribute('aria-hidden', 'true');
  const list = el('s-links-list');
  let item = null;
  block.querySelectorAll(':scope > div > div > *').forEach((node) => {
    if (/^H[1-6]$/.test(node.tagName) && !head.childElementCount) {
      head.append(icon, node);
    } else if (isLinkPara(node)) {
      item = el('s-links-item');
      node.classList.add('s-links-link');
      const a = node.querySelector('a');
      if (external(a)) {
        a.target = '_blank';
        a.rel = 'noopener';
      }
      const chevron = el('s-links-chevron', 'span');
      chevron.setAttribute('aria-hidden', 'true');
      a.append(chevron);
      item.append(node);
      list.append(item);
    } else if (item) {
      item.append(node);
    } else {
      head.append(node);
    }
  });
  block.replaceChildren(head, list);
}
