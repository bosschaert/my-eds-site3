/**
 * logolist — the source's brand logo strip (.logolist-elements): logos in
 * a 2 / 4 / 6-up grid of 2:1 tiles, greyscale at half opacity until hover.
 * Each tile links to the brand's own site.
 *
 * Decode tier: reconstructive (repeat group; stardust/eds-schema/de.json,
 * section 4). Authoring: one row per logo — <picture> | link. The link's
 * text names the brand; it becomes the tile's title and stays in the tile
 * as screen-reader text (EW6: the authored anchor is unwrapped after its
 * href is read, the paragraph moves into the tile link).
 * Flat single-cell content is segmented on <picture>: each picture opens a
 * tile, the next link closes it. An optional heading row (h1–h3) becomes
 * the module header above the logos (program archetype).
 *
 * @variants block class: quarter / third (default 6-up) — the source's
 *   col-md-3 / col-md-4 rows from 992px (4-up / 3-up); look in logolist.css
 */

function collect(block) {
  const out = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    [...cell.children].forEach((kid) => {
      const pic = kid.matches('picture, img') ? kid : kid.querySelector('picture, img');
      const link = kid.querySelector('a[href]');
      if (pic) out.push({ pic: pic.closest('picture') || pic });
      if (link) out.push({ link, par: kid.matches('p') ? kid : link });
    });
  });
  return out;
}

export default function decorate(block) {
  // optional section heading (program pages): an h1–h3 cell becomes the
  // module header above the logo row; blocks without one are unchanged
  const head = block.querySelector('h1, h2, h3');
  const tiles = [];
  collect(block).forEach((item) => {
    if (item.pic) {
      tiles.push({ pic: item.pic });
    } else if (tiles.length && !tiles[tiles.length - 1].link) {
      Object.assign(tiles[tiles.length - 1], item);
    } else {
      tiles.push(item);
    }
  });

  const container = document.createElement('div');
  container.className = 'logolist-container';
  if (head) {
    const header = document.createElement('div');
    header.className = 'module-header';
    header.append(head);
    container.append(header);
  }
  const content = document.createElement('div');
  content.className = 'module-content';
  const row = document.createElement('div');
  row.className = 'logolist-elements';

  tiles.forEach(({ pic, link, par }) => {
    const col = document.createElement('div');
    col.className = 'logolist-element';
    const a = document.createElement('a');
    a.className = 'logolist-link';
    if (link) {
      a.href = link.getAttribute('href');
      a.title = link.title || link.textContent;
    }
    const logo = document.createElement('span');
    logo.className = 'logolist-logo';
    if (pic) logo.append(pic);
    a.append(logo);
    if (par) {
      const label = document.createElement('span');
      label.className = 'logolist-label';
      label.append(par);
      link.replaceWith(...link.childNodes);
      a.append(label);
    }
    col.append(a);
    row.append(col);
  });

  content.append(row);
  container.append(content);
  block.replaceChildren(container);
}
