/**
 * List box — the source's bordered `section__list-box` around free content
 * (a bold lead, a bullet list), template-slotted.
 *
 * Authored: one cell (any default content). The cell's nodes MOVE into
 * `.list-box-body.prose`, which takes the shared authored-content styles.
 */
export default function decorate(block) {
  if (block.querySelector(':scope > .list-box-body')) return;
  const body = document.createElement('div');
  body.className = 'list-box-body prose';
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => body.append(...cell.childNodes));
    row.remove();
  });
  block.append(body);
}
