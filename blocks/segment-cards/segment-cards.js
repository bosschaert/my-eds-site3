/**
 * Segment cards — a `.top-accountservice` panel: a title over icon cards, reconstructive.
 *
 * Authored: row 1 the panel title `<p>`; every further row one card — cell 1 the icon image,
 * cell 2 the card title `<p>`, description `<p>`s and the link `<p>`. Two or more cards
 * take the source's two-column pattern B. Nodes MOVE into `.top-accountservice__title`,
 * `.top-accountservice__content-icon`, `.top-accountservice__content-title` and
 * `.top-accountservice__content-desc`.
 * The first instance on the page also carries the home's scroll-driven blue-link
 * background (`.top-bg`, source /top/js/script.js): shown once it passes the viewport top.
 */
function el(cls) {
  const node = document.createElement('div');
  node.className = cls;
  return node;
}

function isMedia(node) {
  return node.matches('picture, img') || !!node.querySelector('picture, img');
}

function buildCard(row, multi) {
  const content = el('top-accountservice__content');
  const inner = el('top-accountservice__content-inner');
  const head = el('top-accountservice__content-head');
  const icon = el('top-accountservice__content-icon');
  const info = el(multi ? 'top-accountservice__content-head-info' : 'top-accountservice__content-info');
  const title = el('top-accountservice__content-title');
  const desc = el('top-accountservice__content-desc');
  [...row.children].forEach((cell) => {
    [...cell.children].forEach((node) => {
      if (isMedia(node)) icon.append(node);
      else if (!title.children.length && !node.querySelector('a[href]')) title.append(node);
      else desc.append(node);
    });
  });
  info.append(title);
  head.append(icon, info);
  inner.append(head, desc);
  content.append(inner);
  return content;
}

function blueLinkBackground(block) {
  const bg = el('top-bg');
  bg.append(el('top-rect3'), el('top-rect4'));
  const onScroll = () => {
    const rect1 = document.querySelector('.top-rect1');
    if (block.getBoundingClientRect().top < 0) {
      bg.classList.add('is-show');
      bg.classList.remove('hide-immd');
      if (rect1) rect1.classList.remove('is-show');
    } else {
      if (bg.classList.contains('is-show')) bg.classList.add('hide-immd');
      bg.classList.remove('is-show');
      if (rect1) rect1.classList.add('is-show');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  return bg;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .top-accountservice')) return;
  const rows = [...block.children];
  const headRow = rows[0] && !isMedia(rows[0]) && rows[0].children.length === 1 ? rows[0] : null;
  const cardRows = rows.filter((r) => r !== headRow);
  const multi = cardRows.length > 1;
  const box = el('top-accountservice');
  const inner = el(multi
    ? 'top-accountservice__inner top-accountservice__pattern-B top-accountservice__pattern-B-1'
    : 'top-accountservice__inner');
  const head = el('top-accountservice__head');
  const title = el('top-accountservice__title');
  const body = el(multi
    ? 'top-accountservice__body top-accountservice__body-column top-accountservice__body-column-2'
    : 'top-accountservice__body');
  if (headRow) [...headRow.children].forEach((cell) => title.append(...cell.children));
  cardRows.forEach((row) => body.append(buildCard(row, multi)));
  rows.forEach((row) => row.remove());
  head.append(title);
  inner.append(head, body);
  box.append(inner);
  const first = !document.querySelector('.segment-cards .top-bg');
  if (first) block.append(blueLinkBackground(block));
  block.append(box);
}
