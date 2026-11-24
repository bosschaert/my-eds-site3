/**
 * about — heritage photo banner with a translucent title box over a slate statement band.
 * Schema: stardust/eds-schema/index.json § about. Decode tier: template-slotted.
 *
 * Authoring: a row of banner images (first = 768px and up, second = phones; one image serves
 * both), the title (h2), the statement paragraph(s). Rows are classified by content.
 * Without a statement the slate band keeps the source's empty-band height (class no-statement).
 */

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

export default function decorate(block) {
  const media = [...block.querySelectorAll('picture, img')]
    .filter((m) => !(m.tagName === 'IMG' && m.closest('picture')));
  const heading = block.querySelector('h1, h2, h3, h4, h5, h6');
  const paras = [...block.querySelectorAll(':scope > div > div > p, :scope > div > div > ul')]
    .filter((p) => !p.querySelector('picture, img'));

  const hero = document.createElement('div');
  hero.className = 'about-hero';
  media.forEach((m, i) => {
    let cls = 'about-media';
    if (media.length > 1) cls += i === 0 ? ' about-media-desk' : ' about-media-mob';
    hero.append(wrapNode(m.closest('p') || m, cls));
  });
  const box = document.createElement('div');
  box.className = 'about-box';
  if (heading) box.append(wrapNode(heading, 'about-title'));
  hero.append(box);

  const body = document.createElement('div');
  body.className = 'about-body';
  const textBox = document.createElement('div');
  textBox.className = 'about-text';
  textBox.append(...paras);
  body.append(textBox);
  // a sibling without the statement (source /web → /home-1) keeps the source's empty slate band
  block.classList.toggle('no-statement', !paras.length);
  block.replaceChildren(hero, body);
}
