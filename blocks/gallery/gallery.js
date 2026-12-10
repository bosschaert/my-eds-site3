/**
 * Gallery — template-slotted two-column grid (source figure.fields-gallery /
 * figure.video-gallery). Every authored cell is one grid item. A cell holding a
 * link to an .mp4 is decorated into the source's <video> (controls, playsinline,
 * preload=metadata, 362x308); a link-free label paragraph (else the link label)
 * becomes the accessible name
 * and every authored node of the cell is MOVED inside the video as its fallback.
 * @ew-exempt video-fallback the link label (aria-label) and the "does not support
 *   embedded video" fallback live inside <video>, which browsers never paint.
 * @param {Element} block The block element
 */

function liftPictures(cell) {
  cell.querySelectorAll('p').forEach((p) => {
    const picture = p.querySelector('picture, img');
    if (picture && !p.textContent.trim()) {
      const media = picture.closest('picture') || picture;
      p.before(media);
      if (!p.children.length) p.remove();
    }
  });
}

function decorateVideo(cell) {
  if (cell.querySelector('video')) return;
  const link = [...cell.querySelectorAll('a[href]')]
    .find((a) => /\.(mp4|webm|mov)$/i.test(a.getAttribute('href').split(/[?#]/)[0]));
  if (!link) return;
  const labelP = [...cell.querySelectorAll('p')].find((p) => !p.querySelector('a'));
  const label = labelP ? labelP.textContent.trim() : link.textContent.trim();
  const href = link.getAttribute('href');
  const video = document.createElement('video');
  video.controls = true;
  video.playsInline = true;
  video.setAttribute('playsinline', '');
  video.preload = 'metadata';
  video.setAttribute('width', '362');
  video.setAttribute('height', '308');
  video.setAttribute('aria-label', label);
  const source = document.createElement('source');
  source.src = href;
  source.type = /\.webm/i.test(href) ? 'video/webm' : 'video/mp4';
  video.append(source);
  cell.prepend(video);
  [...cell.childNodes].filter((node) => node !== video).forEach((node) => video.append(node));
}

export default function decorate(block) {
  [...block.children].forEach((row) => {
    row.classList.add('gallery-row');
    [...row.children].forEach((cell) => {
      cell.classList.add('gallery-item');
      liftPictures(cell);
      decorateVideo(cell);
    });
  });
}
