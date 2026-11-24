/**
 * lbrow — load-boards / mobile-app feature row: copy column beside a photo column
 * (optional device screen over the photo).
 * Decode tier: template-slotted (title, intro, item list, price, buttons, app badges)
 * + reconstructive (one list item per authored h5 + its paragraphs).
 *
 * Authoring: one copy row — heading, optional intro paragraph, then per item an h5 and
 * its text (or a plain bulleted list), optional h6 price, button links, app-badge links;
 * one media row (one or more cells) — first image = column photo, second = device screen.
 * Variant `unlock`: a first row with a heading + paragraph becomes the centred head.
 * Variants `media-left`, `dark`, `carrier`, `broker`, `shipper`, `app`, `single` are
 * layout/colour only (CSS).
 */
function div(className, ...kids) {
  const n = document.createElement('div');
  n.className = className;
  n.append(...kids);
  return n;
}

const isMediaCell = (cell) => cell.querySelector('img')
  && !cell.querySelector('h1, h2, h3, h4, h5, h6, ul, ol')
  && ![...cell.querySelectorAll('p')].some((p) => p.querySelector('a') && p.textContent.trim());

const isButtonPara = (el) => el.tagName === 'P' && el.querySelector('a')
  && !el.querySelector('img') && el.textContent.trim() === el.querySelector('a').textContent.trim();

const isBadgePara = (el) => el.tagName === 'P' && el.querySelector('a img');

function buildCopy(cell) {
  const copy = div('lbrow-copy');
  let list = null;
  let item = null;
  let btns = null;
  [...cell.children].forEach((el) => {
    const tag = el.tagName;
    if (/^H[1-4]$/.test(tag)) {
      copy.append(div('lbrow-title', el));
      item = null;
    } else if (tag === 'H5') {
      if (!list) {
        list = document.createElement('ul');
        list.className = 'lbrow-list';
        copy.append(list);
      }
      item = document.createElement('li');
      item.className = 'lbrow-item';
      item.append(el);
      list.append(item);
    } else if (tag === 'UL' || tag === 'OL') {
      el.classList.add('lbrow-list');
      [...el.children].forEach((li) => li.classList.add('lbrow-item', 'lbrow-item-plain'));
      copy.append(el);
      list = el;
      item = null;
    } else if (tag === 'H6') {
      copy.append(div('lbrow-price', el));
      item = null;
    } else if (isBadgePara(el)) {
      copy.append(div('lbrow-apps', el));
      item = null;
    } else if (isButtonPara(el)) {
      if (!btns) {
        btns = div('lbrow-btns');
        copy.append(btns);
      }
      btns.append(el);
      item = null;
    } else if (item) {
      item.append(el);
    } else if (!list) {
      el.classList.add('lbrow-intro');
      copy.append(el);
    } else {
      copy.append(el);
    }
  });
  return copy;
}

function buildMedia(cells) {
  const media = div('lbrow-media');
  const parts = cells.flatMap((cell) => [...cell.children])
    .filter((el) => el.querySelector('img') || el.tagName === 'PICTURE');
  parts.forEach((el, i) => media.append(div(i === 0 ? 'lbrow-photo' : 'lbrow-device', el)));
  return media;
}

export default function decorate(block) {
  const rows = [...block.children].map((row) => [...row.children]);
  const mediaRow = rows.find((cells) => cells.length && cells.every(isMediaCell));
  const textCells = rows.filter((cells) => cells !== mediaRow).map((cells) => cells[0]);
  let head = null;
  if (block.classList.contains('unlock') && textCells.length > 1) {
    head = div('lbrow-head', ...textCells.shift().children);
  }
  const grid = div('lbrow-grid');
  textCells.filter(Boolean).forEach((cell) => grid.append(buildCopy(cell)));
  if (mediaRow) grid.append(buildMedia(mediaRow));
  block.replaceChildren(...(head ? [head, grid] : [grid]));
}
