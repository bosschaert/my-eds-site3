/**
 * p-awards — program award badges: a centred title over a row of linked badge images,
 * laid over the bottom of the preceding dark band (the live section overlaps it).
 *
 * Decode tier: reconstructive (one badge per picture; the link authored beside a picture
 * wraps it).
 *
 * Authoring:
 *   - title row: a heading (h3)
 *   - one row per badge: picture | link (the review page the badge points to)
 *
 * @ew-exempt <p> badge link cell — config: the review URL the badge image links to (consumed
 * into the badge's href; the visible content is the authored picture and its alt).
 */

function el(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

const isHeading = (n) => /^H[1-6]$/.test(n.tagName);

export default function decorate(block) {
  if (block.querySelector(':scope > .p-awards-list')) return; // EW9: already decorated

  const title = el('p-awards-title');
  const list = el('p-awards-list');

  [...block.children].forEach((row) => {
    const pictures = [...row.querySelectorAll('picture')];
    if (!pictures.length) {
      [...row.querySelectorAll(':scope > div > *')].forEach((n) => {
        if (isHeading(n) || !title.children.length) title.append(n);
      });
      if (!title.children.length && row.textContent.trim()) {
        // HARNESS-ONLY fallback (EW5): wrap the existing text nodes
        const p = document.createElement('p');
        p.append(...row.querySelector(':scope > div').childNodes);
        title.append(p);
      }
      return;
    }
    const link = [...row.querySelectorAll('a[href]')].find((a) => !a.querySelector('picture'));
    pictures.forEach((pic) => {
      const badge = link ? el('p-awards-badge', 'a') : el('p-awards-badge');
      if (link) {
        badge.href = link.href;
        if (link.title) badge.title = link.title;
      }
      badge.append(pic);
      list.append(badge);
    });
  });

  block.replaceChildren(title, list);
}
