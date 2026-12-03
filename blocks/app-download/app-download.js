/**
 * App download — the home's `.top-app-appeal` panel, template-slotted.
 *
 * Authored rows (classified by content, not position):
 *   [title + text `<p>`s | phone image]        → `.top-app-appeal__info` / `__phone`
 *   [one text `<p>`]                             → the SP-only download heading
 *   [store label | linked badge image | QR image] (one row per store) → `__download-block`
 *   [note list]                                  → the notes under the download box
 * Nodes MOVE into the slots; nothing is rebuilt from text.
 */
function el(cls) {
  const node = document.createElement('div');
  node.className = cls;
  return node;
}

function isMedia(node) {
  return node.matches('picture, img') || !!node.querySelector('picture, img');
}

function storeBlock(cells, index) {
  const blockEl = el(`top-app-appeal__download-block ${index ? 'android-only' : 'ios-only'}`);
  const title = el('top-app-appeal__download-title pc-only');
  const inner = el('top-app-appeal__download-inner');
  const link = el('top-app-appeal__download-link');
  const qr = el('top-app-appeal__download-qrcode');
  cells.forEach((cell) => {
    [...cell.children].forEach((node) => {
      if (node.querySelector('a[href]')) link.append(node);
      else if (isMedia(node)) qr.append(node);
      else title.append(node);
    });
  });
  inner.append(link, qr);
  blockEl.append(title, inner);
  return blockEl;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .top-app-appeal')) return;
  const rows = [...block.children];
  const appeal = el('top-app-appeal');
  const wrapper = el('top-app-appeal__wrapper');
  const container = el('top-app-appeal__container');
  const content = el('top-app-appeal__content');
  const info = el('top-app-appeal__info');
  const infoTitle = el('top-app-appeal__info-title');
  const infoText = el('top-app-appeal__info-text');
  const phone = el('top-app-appeal__phone');
  const dlContainer = el('top-app-appeal__download-container');
  const download = el('top-app-appeal__download');
  const spTitle = el('top-app-appeal__download-title sp-only');
  const wrap = el('top-app-appeal__download-wrap');
  const notes = [];
  let stores = 0;
  rows.forEach((row) => {
    const cells = [...row.children];
    if (cells.length >= 3) {
      wrap.append(storeBlock(cells, stores));
      stores += 1;
    } else if (cells.length === 2 && !infoTitle.children.length) {
      cells.forEach((cell) => {
        [...cell.children].forEach((node) => {
          if (isMedia(node)) phone.append(node);
          else if (!infoTitle.children.length) infoTitle.append(node);
          else infoText.append(node);
        });
      });
    } else {
      cells.forEach((cell) => {
        [...cell.children].forEach((node) => {
          if (node.matches('ul, ol, .notes')) notes.push(node);
          else if (!spTitle.children.length) spTitle.append(node);
          else notes.push(node);
        });
      });
    }
    row.remove();
  });
  info.append(infoTitle, infoText);
  content.append(info, phone);
  download.append(spTitle, wrap);
  dlContainer.append(download);
  if (notes.length) {
    const noteBox = el('top-app-appeal__notes');
    noteBox.append(...notes);
    dlContainer.append(noteBox);
  }
  container.append(content, dlContainer);
  wrapper.append(container);
  appeal.append(wrapper);
  block.append(appeal);
}
