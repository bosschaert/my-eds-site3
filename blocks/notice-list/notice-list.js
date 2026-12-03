/**
 * Notice list — the home's "important notices" box (`.important`), reconstructive.
 *
 * Authored: row 1 the box title `<p>`; every further row one notice — a `<p>` holding the
 * link, its update date in `<em>` inside the link. Title nodes MOVE into
 * `.important__box-title`, each notice `<p>` into its own `.important-topics__item`.
 */
function el(cls) {
  const node = document.createElement('div');
  node.className = cls;
  return node;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .important')) return;
  const rows = [...block.children];
  const box = el('important');
  const outer = el('important__box');
  const inner = el('important__box-inner');
  const head = el('important__box-head');
  const title = el('important__box-title');
  const body = el('important__box-body');
  const topics = el('important-topics');
  rows.forEach((row) => {
    [...row.children].forEach((cell) => {
      [...cell.children].forEach((node) => {
        if (node.querySelector('a[href]')) {
          const item = el('important-topics__item');
          item.append(node);
          topics.append(item);
        } else if (!topics.children.length) {
          title.append(node);
        } else {
          topics.lastElementChild.append(node);
        }
      });
    });
    row.remove();
  });
  head.append(title);
  body.append(topics);
  inner.append(head, body);
  outer.append(inner);
  box.append(outer);
  block.append(box);
}
