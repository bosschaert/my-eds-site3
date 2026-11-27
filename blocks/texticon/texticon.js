/**
 * texticon — the source's text-icon tiles (.module.p-y-0 > .container >
 * .module-header > .module-content > .row.texticon-elements): a section
 * heading above a row of 3-up tiles (col-sm-4), each an illustration in a
 * .circle box, an h4 title and a short text.
 *
 * Decode tier: reconstructive (repeat group; stardust/eds-schema/
 * de-autoversicherung.json, section 2). Authoring: an optional heading row
 * (h1/h2 → module header), then one row per tile: <picture> | h3–h6 + p.
 * Classified by content, never by index: a picture opens a tile, a heading
 * opens one when the current tile already has a title or text; every other
 * element is the tile's text (leftovers pass — nothing is dropped).
 */

const HEAD = 'h1, h2';
const TITLE = 'h3, h4, h5, h6';

function collect(block) {
  const out = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    out.push(...cell.children);
  });
  return out;
}

function pictureOf(node) {
  if (node.matches('picture')) return node;
  if (node.matches('img')) return node;
  const pic = node.querySelector('picture') || node.querySelector('img');
  // a paragraph that only wraps the picture: move the picture itself
  if (pic && node.matches('p') && !node.textContent.trim()) return pic.closest('picture') || pic;
  return null;
}

export default function decorate(block) {
  const nodes = collect(block);
  let head = null;
  const tiles = [];
  let cur = null;
  const open = () => {
    cur = { pic: null, title: null, body: [] };
    tiles.push(cur);
  };

  nodes.forEach((node) => {
    if (!head && !tiles.length && node.matches(HEAD)) {
      head = node;
      return;
    }
    const pic = pictureOf(node);
    if (pic) {
      if (!cur || cur.pic || cur.title || cur.body.length) open();
      cur.pic = pic;
    } else if (node.matches(TITLE)) {
      if (!cur || cur.title || cur.body.length) open();
      cur.title = node;
    } else {
      if (!cur) open();
      cur.body.push(node);
    }
  });

  const container = document.createElement('div');
  container.className = 'texticon-container';
  if (head) {
    const header = document.createElement('div');
    header.className = 'module-header';
    header.append(head);
    container.append(header);
  }

  const content = document.createElement('div');
  content.className = 'module-content';
  const row = document.createElement('div');
  row.className = 'texticon-elements';
  tiles.forEach(({ pic, title, body }) => {
    const col = document.createElement('div');
    col.className = 'texticon-col';
    const el = document.createElement('div');
    el.className = 'texticon-element';
    if (pic) {
      const circle = document.createElement('div');
      circle.className = 'texticon-circle';
      circle.append(pic);
      el.append(circle);
    }
    if (title) {
      const t = document.createElement('div');
      t.className = 'texticon-title';
      t.append(title);
      el.append(t);
    }
    if (body.length) {
      const text = document.createElement('div');
      text.className = 'texticon-text';
      text.append(...body);
      el.append(text);
    }
    col.append(el);
    row.append(col);
  });
  content.append(row);
  container.append(content);
  block.replaceChildren(container);
}
