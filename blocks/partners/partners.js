/**
 * partners — association logo strip. Schema: stardust/eds-schema/index.json § partners.
 * Decode tier: reconstructive (logo group). Authoring: one image per cell (or per paragraph).
 */

export default function decorate(block) {
  const ul = document.createElement('ul');
  ul.className = 'partners-row';
  const media = [...block.querySelectorAll('picture, img')]
    .filter((m) => !(m.tagName === 'IMG' && m.closest('picture')));
  media.forEach((m, i) => {
    const li = document.createElement('li');
    li.className = `partners-logo partners-logo-${i + 1}`;
    const host = m.closest('p') || m;
    li.append(host);
    ul.append(li);
  });
  block.replaceChildren(ul);
}
