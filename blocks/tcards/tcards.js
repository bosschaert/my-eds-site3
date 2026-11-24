/**
 * tcards — three image cards (dark title + CTA bar over a photo).
 * Schema: stardust/eds-schema/fleet-compliance.json § tcards. Decode tier: reconstructive.
 *
 * Authoring: one row per card — heading (h3), CTA paragraph (bold link), image.
 * A flattened single cell is segmented on the heading tag.
 */
function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

function collectNodes(block) {
  const out = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    const kids = [...cell.children];
    if (kids.length) out.push(...kids);
    else if (cell.textContent.trim()) {
      // harness-only fallback: wrap the existing text nodes (never copies text)
      const p = document.createElement('p');
      p.append(...cell.childNodes);
      out.push(p);
    }
  });
  return out;
}

const isMedia = (el) => el.matches('picture, img') || !!el.querySelector('picture, img');
const isHeading = (el) => /^H[1-6]$/.test(el.tagName);

export default function decorate(block) {
  const nodes = collectNodes(block);
  const groups = [];
  let pending = [];
  nodes.forEach((el) => {
    if (isHeading(el)) {
      groups.push({
        title: el, ctas: [], media: [], rest: pending,
      });
      pending = [];
    } else if (groups.length) {
      const g = groups[groups.length - 1];
      if (isMedia(el)) g.media.push(el);
      else if (el.querySelector('a')) g.ctas.push(el);
      else g.rest.push(el);
    } else pending.push(el);
  });

  const grid = document.createElement('div');
  grid.className = 'tcards-grid';
  groups.forEach((g) => {
    const card = document.createElement('div');
    card.className = 'tcard';
    card.append(wrapNode(g.title, 'tcard-title'));
    const cta = document.createElement('div');
    cta.className = 'tcard-cta';
    cta.append(...g.rest, ...g.ctas);
    card.append(cta);
    if (g.media.length) {
      const media = document.createElement('div');
      media.className = 'tcard-img';
      media.append(...g.media);
      card.append(media);
    }
    grid.append(card);
  });
  if (pending.length) grid.prepend(...pending);
  block.replaceChildren(grid);
}
