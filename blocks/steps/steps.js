/**
 * Steps — the source's `.step-block` (numbered step cards joined by arrows),
 * reconstructive: one card per row.
 *
 * Authored: one row per step — cell 1 the step label (`ステップ` with the number in
 * bold), cell 2 the lead text, cell 3 the illustration (caption paragraph + image; any
 * content is kept, in order). Nodes MOVE into `.steps-label`, `.steps-lead` and
 * `.steps-image`. Variant `two-column` (`.step-block__column-2`): two cards per line
 * from 768px, the arrow turned sideways. Variant `cards` (dial4): cell 3 is a full-width
 * illustration followed by a bullet list.
 */
function el(cls) {
  const node = document.createElement('div');
  node.className = cls;
  return node;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .steps-inner')) return;
  const inner = el('steps-inner');
  [...block.children].forEach((row) => {
    const [labelCell, leadCell, ...rest] = [...row.children];
    const item = el('steps-item');
    const head = el('steps-head');
    const label = el('steps-label');
    const lead = el('steps-lead');
    if (labelCell) label.append(...labelCell.childNodes);
    if (leadCell) lead.append(...leadCell.childNodes);
    head.append(label, lead);
    item.append(head);
    if (rest.length) {
      const info = el('steps-info');
      const image = el('steps-image');
      rest.forEach((cell) => image.append(...cell.childNodes));
      info.append(image);
      item.append(info);
    }
    inner.append(item);
    row.remove();
  });
  block.append(inner);
}
