/**
 * Promo banners — the home's linked banner row (`.top-cp-info`), reconstructive.
 *
 * Authored: one row per banner — a `<p>` holding the linked banner image (its alt text is
 * the banner's message). Each `<p>` MOVES into its own `.top-cp-info__item`.
 */
function el(cls) {
  const node = document.createElement('div');
  node.className = cls;
  return node;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .top-cp-info')) return;
  const rows = [...block.children];
  const info = el('top-cp-info');
  const inner = el('top-cp-info__inner');
  rows.forEach((row) => {
    [...row.children].forEach((cell) => {
      [...cell.children].forEach((node) => {
        const item = el('top-cp-info__item');
        item.append(node);
        inner.append(item);
      });
    });
    row.remove();
  });
  info.append(inner);
  block.append(info);
}
