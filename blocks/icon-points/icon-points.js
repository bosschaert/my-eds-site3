/**
 * Icon points — the source's lead line of icon + phrase pairs (`.section__text` with
 * `.section__text-icon` spans; one centred line on PC, one line per pair below 768px),
 * reconstructive: one item per row.
 *
 * Authored: one row per point — cell 1 the icon image, cell 2 the phrase. Nodes MOVE into
 * `.icon-points-icon` / `.icon-points-text` inside `.icon-points-item`.
 */
function el(cls) {
  const node = document.createElement('div');
  node.className = cls;
  return node;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .icon-points-item')) return;
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const item = el('icon-points-item');
    const icon = el('icon-points-icon');
    const text = el('icon-points-text');
    cells.forEach((cell) => {
      const target = !icon.childNodes.length && cell.querySelector('img')
        && !cell.textContent.trim() ? icon : text;
      target.append(...cell.childNodes);
    });
    if (icon.childNodes.length) item.append(icon);
    item.append(text);
    row.replaceWith(item);
  });
}
