/**
 * phero — photo hero: dark-veiled background photo, h1 + lede, scroll-down glyph.
 * Schema: stardust/eds-schema/fleet-compliance.json § phero. Decode tier: template-slotted.
 *
 * Authoring (one block, any row/cell split — classified by content):
 *   - h1 (the page's only h1) and one lede paragraph
 *   - picture 1 = desktop background, picture 2 (optional) = phone background
 */
function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

export default function decorate(block) {
  const heading = block.querySelector('h1, h2, h3');
  const pics = [...block.querySelectorAll('picture, img')]
    .filter((el) => !(el.tagName === 'IMG' && el.closest('picture')));
  const texts = [...block.querySelectorAll('p')]
    .filter((p) => !p.querySelector('picture, img') && p.textContent.trim());

  const media = document.createElement('div');
  media.className = 'phero-media';
  pics.forEach((pic, i) => {
    const holder = pic.closest('p') && pic.closest('p').children.length === 1 ? pic.closest('p') : pic;
    media.append(wrapNode(holder, i === 0 ? 'phero-desk' : 'phero-mob'));
  });
  if (pics.length === 1) media.classList.add('single');

  const inner = document.createElement('div');
  inner.className = 'phero-inner';
  const copy = document.createElement('div');
  copy.className = 'phero-copy';
  if (heading) copy.append(wrapNode(heading, 'phero-title'));
  texts.forEach((p) => copy.append(wrapNode(p, 'phero-text')));
  inner.append(copy);

  const down = document.createElement('span');
  down.className = 'phero-down';
  down.setAttribute('aria-hidden', 'true');

  block.replaceChildren(media, inner, down);
}
