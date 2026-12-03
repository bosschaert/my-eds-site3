/**
 * Info box — the source's pale-blue `.section__box` (box head title + body), template-slotted.
 *
 * Authored: one row — cell 1 the box title, cell 2 the body (any default content, a
 * button paragraph included). A one-cell row is body only. Title nodes MOVE into
 * `.info-box-head`, body nodes into `.info-box-body`.
 * Variant `supplement` (section__box-supplement): grey box; a `<br>` in the title breaks
 * the line below 768px only. Variant `attention` (important__box-attention): grey box,
 * red title after the attention mark, red-bulleted body list, red links.
 */
export default function decorate(block) {
  if (block.querySelector(':scope > .info-box-body')) return;
  const head = document.createElement('div');
  head.className = 'info-box-head';
  const body = document.createElement('div');
  body.className = 'info-box-body';
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    if (cells.length > 1 && !head.childNodes.length) {
      head.append(...cells.shift().childNodes);
    }
    cells.forEach((cell) => body.append(...cell.childNodes));
    row.remove();
  });
  if (head.childNodes.length) block.append(head);
  block.append(body);
}
