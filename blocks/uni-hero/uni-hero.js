/**
 * uni-hero — DAT University dark hero: the University logo beside the intro (h1 + paragraphs).
 * Schema: stardust/eds-schema/university.json § uni-hero.
 * Decode tier: template-slotted. Nodes are classified by content, never by row/cell index:
 *   - logo slot: picture/img nodes (the first authored image)
 *   - content slot: every other node (h1 + intro paragraphs), in authored order
 * Authored nodes are moved (EW1); decorate() is re-entrant (EW9).
 */

// HARNESS-ONLY fallback: aem.js wraps a cell that starts with a bare <picture> plus siblings
// into one <p>; expand that wrapper back into its children (moved, never copied).
function cellChildren(cell) {
  const kids = [...cell.children];
  if (kids.length === 1 && kids[0].tagName === 'P'
    && kids[0].firstElementChild?.tagName === 'PICTURE'
    && kids[0].querySelector(':scope > :is(h1, h2, h3, h4, h5, h6, p, ul, ol)')) {
    const wrapper = kids[0];
    const pic = document.createElement('p');
    pic.append(wrapper.firstElementChild);
    wrapper.before(pic);
    const rest = [...wrapper.children];
    wrapper.replaceWith(...rest);
    return [pic, ...rest];
  }
  return kids;
}

const isMedia = (el) => el.matches('picture, img') || !!el.querySelector('picture, img');

export default function decorate(block) {
  if (block.querySelector(':scope > .uni-hero-logo, :scope > .uni-hero-content')) return;
  const logo = document.createElement('div');
  logo.className = 'uni-hero-logo';
  const content = document.createElement('div');
  content.className = 'uni-hero-content';
  const nodes = [];
  block.querySelectorAll(':scope > div').forEach((row) => {
    row.querySelectorAll(':scope > div').forEach((cell) => nodes.push(...cellChildren(cell)));
  });
  nodes.forEach((el) => {
    if (isMedia(el) && !logo.children.length && !el.querySelector('h1, h2, h3')) logo.append(el);
    else content.append(el);
  });
  block.replaceChildren(...(logo.children.length ? [logo] : []), content);
}
