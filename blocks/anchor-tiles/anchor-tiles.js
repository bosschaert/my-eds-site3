/**
 * Anchor tiles — the source's in-page jump tiles (`.section__anchor-list` of
 * `.section__anchor-link` boxes with a down triangle; `--single`: one centred tile),
 * reconstructive: one tile per authored link.
 *
 * Authored: one cell per tile holding one `#hash` link paragraph (a `<br>` in the link
 * text breaks the line below 768px only). Each cell's nodes MOVE into
 * `.anchor-tiles-item`; one tile alone gets `.is-single`. The hash target is a section
 * id set through section metadata (`id`).
 */
export default function decorate(block) {
  if (block.querySelector(':scope > .anchor-tiles-list')) return;
  const list = document.createElement('div');
  list.className = 'anchor-tiles-list';
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => {
      const item = document.createElement('div');
      item.className = 'anchor-tiles-item';
      item.append(...cell.childNodes);
      list.append(item);
    });
    row.remove();
  });
  if (list.children.length === 1) list.classList.add('is-single');
  block.append(list);
}
