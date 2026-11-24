/**
 * frow — feature row: centred title band, then a video beside a check-list column + CTAs.
 * Schema: stardust/eds-schema/fleet-compliance.json § frow. Decode tier: template-slotted
 * (head / media / copy), reconstructive for the check-list items (h5 + text pairs).
 *
 * Authoring (rows/cells may be split or flattened — classified by content, in order):
 *   - h2 + lede paragraph (the band)
 *   - a paragraph holding only a link to the video embed URL (Wistia / YouTube / Vimeo);
 *     its link text becomes the player title
 *   - h2 (column title) + intro paragraph
 *   - per feature: h5 title + paragraph
 *   - CTAs: bold link = primary, italic link = ghost
 * @variants block class: corner (blue corner triangle, bottom right)
 * @ew-exempt <p> video embed link — rendered as the player iframe (text = iframe title)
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

const VIDEO = /(wistia\.(net|com)|youtube\.com|youtu\.be|vimeo\.com)/;
const isCta = (el) => !!el.querySelector('a.button, strong > a, em > a');
const videoLink = (el) => {
  const a = el.matches('a') ? el : el.querySelector('a');
  return a && VIDEO.test(a.href) && el.textContent.trim() === a.textContent.trim() ? a : null;
};

export default function decorate(block) {
  const nodes = collectNodes(block);
  const head = document.createElement('div');
  head.className = 'frow-head';
  const media = document.createElement('div');
  media.className = 'frow-media';
  const copy = document.createElement('div');
  copy.className = 'frow-copy';
  const title = document.createElement('div');
  title.className = 'frow-title';
  const list = document.createElement('ul');
  list.className = 'flist';
  const btns = document.createElement('div');
  btns.className = 'frow-btns';

  let stage = 'head';
  let item = null;
  nodes.forEach((el) => {
    const vid = videoLink(el);
    if (vid) {
      const frame = document.createElement('iframe');
      frame.className = 'frow-video';
      frame.src = vid.href;
      frame.title = vid.textContent.trim() || 'Video';
      frame.loading = 'lazy';
      frame.setAttribute('allow', 'fullscreen');
      frame.setAttribute('allowfullscreen', '');
      media.append(frame);
      el.remove();
      stage = 'copy';
    } else if (isCta(el)) {
      btns.append(el);
    } else if (/^H[1-4]$/.test(el.tagName)) {
      if (stage === 'head' && !head.querySelector('h1, h2, h3, h4')) {
        head.append(wrapNode(el, 'frow-heading'));
      } else {
        stage = 'copy';
        title.append(el);
      }
    } else if (/^H[5-6]$/.test(el.tagName)) {
      item = document.createElement('li');
      item.className = 'fitem';
      const body = document.createElement('div');
      body.className = 'fitem-body';
      body.append(wrapNode(el, 'fitem-title'));
      item.append(body);
      list.append(item);
    } else if (item) {
      item.querySelector('.fitem-body').append(wrapNode(el, 'fitem-text'));
    } else if (stage === 'head') {
      head.append(wrapNode(el, 'frow-lede'));
    } else {
      title.append(wrapNode(el, 'frow-intro'));
    }
  });

  const grid = document.createElement('div');
  grid.className = 'frow-grid';
  if (media.children.length) grid.append(media);
  if (title.children.length) copy.append(title);
  if (list.children.length) copy.append(list);
  if (btns.children.length) copy.append(btns);
  grid.append(copy);
  block.replaceChildren(head, grid);
}
