/**
 * SP content — the source's phone-only copies (`.sp-only` headings, text and note
 * lists that replace a PC-only table below 768px), template-slotted.
 *
 * Authored: one cell (any default content). The cell's nodes MOVE into
 * `.sp-content-body.prose`, which takes the shared authored-content styles. The block
 * shows below 768px only (variant `pc` inverts it).
 */
export default function decorate(block) {
  if (block.querySelector(':scope > .sp-content-body')) return;
  const body = document.createElement('div');
  body.className = 'sp-content-body prose';
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => body.append(...cell.childNodes));
    row.remove();
  });
  block.append(body);
}
