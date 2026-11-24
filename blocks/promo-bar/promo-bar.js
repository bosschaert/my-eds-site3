/**
 * promo-bar — gradient strip with one underlined offer link.
 * Schema: stardust/eds-schema/index.json § promo-bar. Decode tier: template-slotted.
 *
 * Authoring rows:
 *   1. link paragraph shown from 768px up (desktop offer URL)
 *   2. optional link paragraph shown below 768px (the source links a different URL on phones);
 *      with one row the link shows at every width
 */

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

export default function decorate(block) {
  const links = [...block.querySelectorAll('a')];
  const inner = document.createElement('div');
  inner.className = 'promo-bar-inner';
  links.forEach((a, i) => {
    let cls = 'promo-bar-item';
    if (links.length > 1) cls += i === 0 ? ' promo-bar-desk' : ' promo-bar-mob';
    inner.append(wrapNode(a.closest('p') || a, cls));
  });
  block.replaceChildren(inner);
}
