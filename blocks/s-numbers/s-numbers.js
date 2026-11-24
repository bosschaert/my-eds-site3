/**
 * s-numbers — "Helpful numbers" card: title + row of contact columns (department head,
 * named person, phone / email rows, opening day + hours, postal address).
 *
 * Schema: stardust/eds-schema/help.json (prototype section.s-card--numbers,
 * repeat group DIV.s-num).
 * Decode tier: template-slotted head + reconstructive columns (one authored row = one
 * column), every node classified by content and MOVED (EW1):
 *   - the heading of the title row = card title; a heading inside a column = person
 *     (emphasis = the role, painted gray);
 *   - a paragraph holding only a tel:/mailto: link = contact row (icon by scheme);
 *   - the first plain paragraph = department head;
 *   - a plain paragraph with emphasis = hours (head style, emphasis = time zone);
 *   - a plain paragraph followed by an hours paragraph = day label; any other = address.
 */

function el(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

const linkOf = (p) => (p.tagName === 'P' && p.querySelector('a')
  && p.textContent.trim() === p.querySelector('a').textContent.trim()
  ? p.querySelector('a') : null);

const isHeading = (n) => /^H[1-6]$/.test(n.tagName);
const isHours = (n) => n && n.tagName === 'P' && !n.querySelector('a') && n.querySelector('em');

function classify(node, first) {
  const a = linkOf(node);
  if (isHeading(node)) return 's-numbers-person';
  if (a && /^(tel|mailto):$/.test(a.protocol)) {
    const icon = el(`s-numbers-icon ${a.protocol === 'tel:' ? 'is-phone' : 'is-mail'}`, 'span');
    icon.setAttribute('aria-hidden', 'true');
    node.prepend(icon);
    return 's-numbers-row';
  }
  if (node.tagName !== 'P' || a) return 's-numbers-other';
  if (first || isHours(node)) return 's-numbers-head';
  if (isHours(node.nextElementSibling)) return 's-numbers-day';
  return 's-numbers-addr';
}

export default function decorate(block) {
  if (block.querySelector('.s-numbers-list')) return;
  const head = el('s-numbers-title');
  const list = el('s-numbers-list');
  [...block.children].forEach((row) => {
    const nodes = [...row.querySelectorAll(':scope > div > *')];
    if (!list.childElementCount && nodes.length && nodes.every(isHeading)) {
      head.append(...nodes);
      return;
    }
    const col = el('s-numbers-col');
    let first = true;
    nodes.forEach((node) => {
      const kind = classify(node, first && node.tagName === 'P' && !linkOf(node));
      if (kind === 's-numbers-head') first = false;
      node.classList.add(kind);
    });
    col.append(...nodes);
    list.append(col);
  });
  block.replaceChildren(head, list);
}
