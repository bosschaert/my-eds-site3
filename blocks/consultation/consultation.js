/**
 * Consultation — the source's "other consultation channels" panel (`.consultation
 * .consultation-style`: cream panel, heading beside an illustration, a sub-heading, then
 * white channel boxes) and the as-of date under it. Reconstructive.
 *
 * Authored rows, classified by content (never by index):
 * - a row with a text cell and an image-only cell → panel title + illustration;
 * - a one-cell text row before the first channel box → the sub-heading
 *   (`.consultation-subtitle`); a one-cell text row after it → the as-of date line
 *   under the panel (`.consultation-date`);
 * - a two-cell row whose first cell is an icon + label → a channel box: cell 1 the box
 *   title, cell 2 the body. In the body a `tel:`-only paragraph and the paragraph after it
 *   go into the cream number plate (`.consultation-tel`); a linked-image paragraph and the
 *   note list after it form the phone-only LINE button (`.consultation-line-sp`); an
 *   image-only paragraph (QR) and the paragraphs after it up to the next list form the
 *   PC-only QR group (`.consultation-line-pc`), whose final list follows it, PC only.
 * Nodes MOVE into these wrappers; nothing is copied.
 */
function el(cls) {
  const node = document.createElement('div');
  node.className = cls;
  return node;
}

const isImageOnly = (node) => !!node?.querySelector?.('picture, img') && !node.textContent.trim();
const isList = (node) => node && (/^(UL|OL)$/.test(node.tagName) || node.classList?.contains('notes'));

function buildBody(cell) {
  const body = el('consultation-box-body');
  const nodes = [...cell.children];
  let i = 0;
  while (i < nodes.length) {
    const node = nodes[i];
    const link = node.tagName === 'P' && node.querySelector(':scope > a:only-child');
    if (link && /^tel:/.test(link.getAttribute('href') || '') && node.textContent.trim() === link.textContent.trim()) {
      const tel = el('consultation-tel');
      tel.append(node);
      if (nodes[i + 1]?.tagName === 'P') {
        tel.append(nodes[i + 1]);
        i += 1;
      }
      body.append(tel);
    } else if (link && isImageOnly(node)) {
      const sp = el('consultation-line-sp');
      sp.append(node);
      if (isList(nodes[i + 1])) {
        sp.append(nodes[i + 1]);
        i += 1;
      }
      body.append(sp);
    } else if (node.tagName === 'P' && isImageOnly(node)) {
      const pc = el('consultation-line-pc');
      const flex = el('consultation-line-flex');
      const qr = el('consultation-line-qr');
      const info = el('consultation-line-info');
      qr.append(node);
      while (nodes[i + 1] && !isList(nodes[i + 1])) {
        info.append(nodes[i + 1]);
        i += 1;
      }
      flex.append(qr, info);
      pc.append(flex);
      if (isList(nodes[i + 1])) {
        pc.append(nodes[i + 1]);
        i += 1;
      }
      body.append(pc);
    } else {
      body.append(node);
    }
    i += 1;
  }
  return body;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .consultation-panel')) return;
  const panel = el('consultation-panel');
  const inner = el('consultation-inner');
  const title = el('consultation-title');
  const image = el('consultation-image');
  const container = el('consultation-container');
  const content = el('consultation-content');
  const subtitle = el('consultation-subtitle');
  const boxes = el('consultation-box-wrap');
  const date = el('consultation-date');

  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const imageCell = cells.find((c) => isImageOnly(c));
    const textCells = cells.filter((c) => c !== imageCell);
    if (imageCell && textCells.length && !title.childNodes.length) {
      title.append(...textCells[0].childNodes);
      image.append(...imageCell.childNodes);
    } else if (cells.length >= 2) {
      const box = el('consultation-box');
      const head = el('consultation-box-title');
      head.append(...cells[0].childNodes);
      box.append(head);
      cells.slice(1).forEach((c) => box.append(buildBody(c)));
      boxes.append(box);
    } else if (cells.length === 1) {
      const target = boxes.children.length ? date : subtitle;
      target.append(...cells[0].childNodes);
    }
    row.remove();
  });

  if (subtitle.childNodes.length) content.append(subtitle);
  content.append(boxes);
  container.append(content);
  inner.append(title, container);
  if (image.childNodes.length) inner.append(image);
  panel.append(inner);
  block.append(panel);
  if (date.childNodes.length) block.append(date);
}
