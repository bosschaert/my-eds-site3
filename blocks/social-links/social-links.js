/**
 * Social links — the home's official social-account band (`.top-social`), reconstructive.
 *
 * Authored: one row per account group — cell 1 the group label `<p>`, cell 2 the list of
 * linked icon images (alt = network name). Nodes MOVE into `.top-social-list__text` and
 * `.top-social-icon-list`; the authored `<ul>` is kept as is.
 */
function el(cls) {
  const node = document.createElement('div');
  node.className = cls;
  return node;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .top-social')) return;
  const rows = [...block.children];
  const social = el('top-social');
  const inner = el('top-social__inner');
  const list = el('top-social-list');
  rows.forEach((row) => {
    const item = el('top-social-list__item');
    const text = el('top-social-list__text');
    const icons = el('top-social-icon-list');
    [...row.children].forEach((cell) => {
      [...cell.children].forEach((node) => {
        if (node.matches('ul, ol') || node.querySelector('a[href]')) icons.append(node);
        else text.append(node);
      });
    });
    item.append(text, icons);
    list.append(item);
    row.remove();
  });
  inner.append(list);
  social.append(inner);
  block.append(social);
}
