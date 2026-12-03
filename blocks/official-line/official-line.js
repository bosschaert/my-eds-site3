/**
 * Official line — the source's `.official-line` LINE promo (gradient panel: title, lead,
 * mascot image; a white "add friend" box with QR code, ID line and app button),
 * template-slotted.
 *
 * Authored rows (any may be omitted):
 *   1. cell 1 the title paragraph then the lead text; cell 2 the mascot image
 *   2. the add-friend box title
 *   3. cell 1 the QR code image; cell 2 the how-to text (both PC only)
 *   4. cell 1 the ID label ("LINE ID"); cell 2 the ID (PC only)
 *   5. the add-friend button (a linked image; phone only)
 * Nodes MOVE into the matching empty slots; the source's two copies of the mascot (one
 * per breakpoint) are one authored image placed by CSS.
 */
function el(cls, tag = 'div') {
  const node = document.createElement(tag);
  node.className = cls;
  return node;
}

function fill(slot, cell) {
  if (cell) slot.append(...cell.childNodes);
  return slot;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .official-line-inner')) return;
  const rows = [...block.children].map((row) => [...row.children]);
  const [intro = [], head = [], qr = [], id = [], button = []] = rows;

  const inner = el('official-line-inner');
  const main = el('official-line-main');
  const desc = el('official-line-desc');
  const title = el('official-line-desc-title');
  const descInner = el('official-line-desc-inner');
  const text = el('official-line-desc-text');
  const image = el('official-line-image');
  if (intro[0]) {
    const lead = intro[0].firstElementChild;
    if (lead) title.append(lead);
  }
  fill(text, intro[0]);
  fill(image, intro[1]);
  descInner.append(text, image);
  desc.append(title, descInner);
  main.append(desc);

  const info = el('official-line-info');
  const infoHead = fill(el('official-line-info-head'), head[0]);
  const content = el('official-line-info-content');
  const qrSlot = fill(el('official-line-info-qr'), qr[0]);
  const how = fill(el('official-line-info-desc'), qr[1]);
  const line = el('official-line-info-line');
  line.append(fill(el('official-line-info-label'), id[0]), fill(el('official-line-info-id'), id[1]));
  how.append(line);
  const btn = fill(el('official-line-info-btn'), button[0]);
  content.append(qrSlot, how, btn);
  info.append(infoHead, content);

  inner.append(main, info);
  [...block.children].forEach((row) => row.remove());
  block.append(inner);
}
