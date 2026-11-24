/**
 * vhero — video hero: a linked video poster beside the page title, copy and CTAs.
 * Decode tier: template-slotted (poster / copy).
 *
 * Authoring: cell 1 = poster image linked to the video embed URL; cell 2 = h1, paragraphs,
 * CTAs (bold link = primary; italic link = the phone-only secondary CTA).
 * Behaviour: the poster opens the embed in a modal dialog.
 */
export default function decorate(block) {
  const media = document.createElement('div');
  media.className = 'vhero-media';
  const copy = document.createElement('div');
  copy.className = 'vhero-copy';
  block.querySelectorAll(':scope > div > div > *').forEach((el) => {
    if (el.querySelector('picture, img')) media.append(el);
    else copy.append(el);
  });
  const link = media.querySelector('a');
  if (link) {
    link.classList.add('vhero-play');
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const dlg = document.createElement('dialog');
      dlg.className = 'vhero-dialog';
      const frame = document.createElement('iframe');
      frame.src = `${link.href}${link.href.includes('?') ? '&' : '?'}autoPlay=true`;
      frame.title = link.querySelector('img')?.alt || 'Video';
      frame.allow = 'autoplay; fullscreen';
      const close = document.createElement('button');
      close.type = 'button';
      close.className = 'vhero-close';
      close.setAttribute('aria-label', 'Close');
      close.textContent = '×';
      close.addEventListener('click', () => dlg.close());
      dlg.addEventListener('close', () => dlg.remove());
      dlg.append(close, frame);
      document.body.append(dlg);
      dlg.showModal();
    });
  }
  block.replaceChildren(media, copy);
}
