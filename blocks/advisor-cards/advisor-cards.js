/**
 * Advisor cards — the source's `.customer` cards (cream card: experience line top right,
 * round portrait beside the name, then the message), reconstructive: one card per row.
 *
 * Authored: one row per advisor — cell 1 the experience line, cell 2 the portrait image,
 * cell 3 the name (a `<br>` between title and name), cell 4 the message (any default
 * content). Cells are classified by content: the image cell → `.advisor-cards-icon`, the
 * first text cell → `.advisor-cards-info`, the next → `.advisor-cards-name`, the rest →
 * `.advisor-cards-body`. Nodes MOVE; nothing is copied.
 */
function el(cls) {
  const node = document.createElement('div');
  node.className = cls;
  return node;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .advisor-cards-list')) return;
  const list = el('advisor-cards-list');
  [...block.children].forEach((row) => {
    const card = el('advisor-cards-item');
    const info = el('advisor-cards-info');
    const head = el('advisor-cards-head');
    const icon = el('advisor-cards-icon');
    const name = el('advisor-cards-name');
    const body = el('advisor-cards-body');
    let textCells = 0;
    [...row.children].forEach((cell) => {
      const isImage = cell.querySelector('picture, img') && !cell.textContent.trim();
      let target = body;
      if (isImage && !icon.childNodes.length) target = icon;
      else if (!isImage && textCells === 0) target = info;
      else if (!isImage && textCells === 1) target = name;
      if (!isImage) textCells += 1;
      target.append(...cell.childNodes);
    });
    if (info.childNodes.length) card.append(info);
    head.append(icon, name);
    card.append(head);
    if (body.childNodes.length) card.append(body);
    list.append(card);
    row.remove();
  });
  block.append(list);
}
