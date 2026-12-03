/**
 * Video modal — the source's J-Stream movie (`.section__column--1 > .section__movie`:
 * a 16:9 thumbnail with a play button that opens the player in a zooming overlay) plus
 * its centred caption, template-slotted.
 *
 * Authored: row 1 the thumbnail image (optionally linked to the video page); row 2 the
 * caption. The thumbnail nodes MOVE into `.video-modal-player`, the caption nodes into
 * `.video-modal-caption`. The play button and the dialog are presentational: the dialog
 * shows a clone of the thumbnail (instrumentation stripped). The J-Stream stream itself is
 * third-party playback and is not embedded.
 */
const INSTRUMENTATION = /^data-(aue|richtext|prose-index|image-index)/;

function stripInstrumentation(root) {
  [root, ...root.querySelectorAll('*')].forEach((node) => {
    [...node.attributes]
      .filter(({ name }) => INSTRUMENTATION.test(name))
      .forEach(({ name }) => node.removeAttribute(name));
  });
  return root;
}

function el(tag, cls) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  return node;
}

function buildDialog(player) {
  const dialog = el('dialog', 'video-modal-dialog');
  dialog.setAttribute('aria-label', '動画');
  const content = el('div', 'video-modal-content');
  const close = el('button', 'video-modal-close');
  close.type = 'button';
  close.setAttribute('aria-label', '閉じる');
  content.append(close);
  const img = player.querySelector('img');
  if (img) {
    const copy = stripInstrumentation(img.cloneNode(true));
    copy.alt = '';
    copy.loading = 'lazy';
    content.append(copy);
  }
  dialog.append(content);
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog || e.target.closest('.video-modal-close')) dialog.close();
  });
  return dialog;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .video-modal-frame')) return;
  const frame = el('div', 'video-modal-frame');
  const movie = el('div', 'video-modal-movie');
  const player = el('div', 'video-modal-player');
  const caption = el('div', 'video-modal-caption');

  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => {
      const hasMedia = cell.querySelector('picture, img');
      const target = hasMedia && !player.childNodes.length ? player : caption;
      target.append(...cell.childNodes);
    });
    row.remove();
  });

  const play = el('button', 'video-modal-play');
  play.type = 'button';
  play.setAttribute('aria-label', '再生');
  player.append(play);
  movie.append(player);
  frame.append(movie);
  block.append(frame);
  if (caption.childNodes.length) block.append(caption);

  let dialog;
  player.addEventListener('click', (e) => {
    if (e.target.closest('a')) e.preventDefault();
    if (!dialog) {
      dialog = buildDialog(player);
      block.append(dialog);
    }
    if (!dialog.open) dialog.showModal();
  });
}
