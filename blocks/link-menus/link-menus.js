/**
 * Link menus — the home's service link panels (`.top-service`), reconstructive.
 *
 * Authored: one row per panel — cell 1 the icon image, cell 2 the panel title `<p>` and a
 * link list. Variant `shortcuts`: one cell holding a single link list, rendered as the
 * full-bleed tile band (`.top-otherservice`). Nodes MOVE into
 * `.top-service-content__title` (icon in `.top-service-content__titile-icon`) and
 * `.top-service-content-list`; the authored `<ul>` is kept as is.
 */
function el(cls, tag = 'div') {
  const node = document.createElement(tag);
  node.className = cls;
  return node;
}

function isMedia(node) {
  return node.matches('picture, img') || !!node.querySelector('picture, img');
}

function shortcuts(block, rows) {
  const band = el('top-otherservice top-otherservice-fullwidth');
  const inner = el('top-otherservice__inner');
  const body = el('top-otherservice__body');
  rows.forEach((row) => {
    [...row.children].forEach((cell) => body.append(...cell.children));
    row.remove();
  });
  inner.append(body);
  band.append(inner);
  block.append(band);
}

function panel(row) {
  const content = el('top-service-content');
  const title = el('top-service-content__title');
  const icon = el('top-service-content__titile-icon', 'span');
  const list = el('top-service-content-list');
  [...row.children].forEach((cell) => {
    [...cell.children].forEach((node) => {
      if (isMedia(node) && !node.matches('ul, ol')) icon.append(node);
      else if (node.matches('ul, ol') || list.children.length) list.append(node);
      else title.append(node);
    });
  });
  // text first, icon after (absolutely placed): the title text leads the reading order
  title.append(icon);
  content.append(title, list);
  return content;
}

export default function decorate(block) {
  if (block.querySelector(':scope > :is(.top-service, .top-otherservice)')) return;
  const rows = [...block.children];
  if (block.classList.contains('shortcuts')) {
    shortcuts(block, rows);
    return;
  }
  const service = el('top-service');
  const inner = el('top-service__inner');
  rows.forEach((row) => {
    inner.append(panel(row));
    row.remove();
  });
  service.append(inner);
  block.append(service);
}
