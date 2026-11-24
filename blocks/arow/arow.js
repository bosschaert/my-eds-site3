/**
 * arow — alternating photo row: centred title band, then a check-list column beside a photo.
 * Schema: stardust/eds-schema/fleet-compliance.json § arow (5 instances).
 * Decode tier: template-slotted (head / copy / media), reconstructive check-list items.
 *
 * Authoring (rows/cells may be split or flattened — classified by content, in order):
 *   - h3 + lede paragraph (the band)
 *   - h3 column title, optional intro paragraph
 *   - check list: either a plain list (one item per line) or h5 title + paragraph pairs
 *   - optional paragraph of linked badge images (app stores)
 *   - CTAs: bold link = primary, italic link = ghost
 *   - the photo (last image of the block)
 * @variants block classes: dark | media-left | corner, and the tuned instances
 *   app | auth | outgo | iq | connect (column widths, paddings, the spacer after the row)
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

const isCta = (el) => !!el.querySelector('a.button, strong > a, em > a');
const isMedia = (el) => el.matches('picture, img') || !!el.querySelector('picture, img');
const isLinkedMedia = (el) => isMedia(el) && !!el.querySelector('a picture, a img');

export default function decorate(block) {
  const nodes = collectNodes(block);
  const head = document.createElement('div');
  head.className = 'arow-head';
  const copy = document.createElement('div');
  copy.className = 'arow-copy';
  const media = document.createElement('div');
  media.className = 'arow-media';
  const list = document.createElement('div');
  list.className = 'arow-list';
  const btns = document.createElement('div');
  btns.className = 'arow-btns';
  let fitems = null;
  let item = null;
  let stage = 'head';
  let hasText = false;

  nodes.forEach((el) => {
    if (isLinkedMedia(el)) {
      copy.append(wrapNode(el, 'arow-apps'));
    } else if (isMedia(el)) {
      media.append(el);
    } else if (isCta(el)) {
      btns.append(el);
    } else if (/^H[1-4]$/.test(el.tagName)) {
      if (stage === 'head' && !head.children.length) {
        head.append(wrapNode(el, 'arow-heading'));
      } else {
        stage = 'copy';
        copy.append(wrapNode(el, 'arow-title'));
      }
    } else if (/^H[5-6]$/.test(el.tagName)) {
      stage = 'list';
      if (!fitems) {
        fitems = document.createElement('ul');
        list.append(fitems);
      }
      item = document.createElement('li');
      item.className = 'fitem';
      item.append(wrapNode(el, 'fitem-title'));
      fitems.append(item);
    } else if (el.tagName === 'UL' || el.tagName === 'OL') {
      stage = 'list';
      list.append(el);
    } else if (item) {
      item.append(wrapNode(el, 'fitem-text'));
    } else if (stage === 'head') {
      head.append(wrapNode(el, 'arow-lede'));
    } else {
      hasText = true;
      copy.append(wrapNode(el, 'arow-text'));
    }
  });

  if (list.children.length) {
    const apps = copy.querySelector('.arow-apps');
    if (apps) apps.before(list);
    else copy.append(list);
  }
  if (btns.children.length) copy.append(btns);
  if (!hasText) copy.classList.add('no-text');

  const grid = document.createElement('div');
  grid.className = 'arow-grid';
  grid.append(copy);
  if (media.children.length) grid.append(media);
  block.replaceChildren(head, grid);
}
