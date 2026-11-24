/**
 * s-qa — "Quick actions" card: icon title + grid of blue pill links.
 *
 * Schema: stardust/eds-schema/help.json (prototype section.s-card--qa).
 * Decode tier: template-slotted head (heading) + reconstructive pill list: every
 * paragraph holding a link becomes one pill (the <p> moves, EW3).
 * Links leaving www.dat.com open in a new tab, like live.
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

export default function decorate(block) {
  if (block.querySelector('.s-qa-grid')) return;
  const head = el('s-qa-head');
  const icon = el('s-qa-icon', 'span');
  icon.setAttribute('aria-hidden', 'true');
  const grid = el('s-qa-grid');
  const rest = [];
  block.querySelectorAll(':scope > div > div > *').forEach((node) => {
    if (/^H[1-6]$/.test(node.tagName) && !head.querySelector('h1, h2, h3, h4, h5, h6')) {
      head.append(icon, node);
    } else if (node.querySelector('a')) {
      node.classList.add('s-qa-pill');
      const a = node.querySelector('a');
      if (external(a)) {
        a.target = '_blank';
        a.rel = 'noopener';
      }
      grid.append(node);
    } else {
      rest.push(node);
    }
  });
  block.replaceChildren(head, grid, ...rest);
}
