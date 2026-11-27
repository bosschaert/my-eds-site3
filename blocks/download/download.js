/**
 * download — the source's download module (.module-content.download-elements
 * > a.download-element): a full-width accent tile linking a document, with a
 * file icon, an uppercase title, the file description and a white
 * "download" button pill, right-aligned.
 *
 * Decode tier: reconstructive (repeat group: one tile per row).
 * Authoring (classified by content, never by index), per row:
 *   - a row holding only an h1–h6  the module header (optional; static siblings)
 *   - <p> with the link   the title; its href (and title attribute) make the tile link
 *   - next <p>            the file description (name, size)
 *   - last <p>            the button label (when the row has three paragraphs)
 * EW6: the authored anchor is read, then unwrapped; its paragraph moves into
 * the tile link. The file and arrow icons are decorative glyphs (CSS).
 */

function tile(row) {
  const pars = [...row.querySelectorAll('p')];
  const titlePar = pars.find((p) => p.querySelector('a[href]'));
  if (!titlePar) return null;
  const link = titlePar.querySelector('a[href]');
  const rest = pars.filter((p) => p !== titlePar);
  const button = rest.length > 1 ? rest.pop() : null;

  const a = document.createElement('a');
  a.className = 'download-element';
  a.href = link.getAttribute('href');
  if (link.title) a.title = link.title;
  a.target = '_blank';
  a.rel = 'noopener';
  link.replaceWith(...link.childNodes);

  const icon = document.createElement('span');
  icon.className = 'download-element-icon';
  const glyph = document.createElement('span');
  glyph.className = 'download-element-glyph';
  glyph.setAttribute('aria-hidden', 'true');
  icon.append(glyph);

  const text = document.createElement('div');
  text.className = 'download-element-text';
  const title = document.createElement('div');
  title.className = 'download-element-text-title';
  title.append(titlePar);
  text.append(title);
  if (rest.length) {
    const ext = document.createElement('div');
    ext.className = 'download-element-text-extension';
    ext.append(...rest);
    text.append(ext);
  }

  a.append(icon, text);
  if (button) {
    const wrap = document.createElement('div');
    wrap.className = 'download-element-button';
    const btn = document.createElement('span');
    btn.className = 'download-element-btn';
    const arrow = document.createElement('span');
    arrow.className = 'download-element-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    btn.append(arrow, button);
    wrap.append(btn);
    a.append(wrap);
  }
  return a;
}

export default function decorate(block) {
  const container = document.createElement('div');
  container.className = 'download-container';
  const content = document.createElement('div');
  content.className = 'download-elements';
  [...block.children].forEach((row) => {
    // static siblings: an optional heading-only row is the module header
    // (source .module-header > h1 above .module-content.download-elements)
    const cells = [...row.children];
    const only = cells.length === 1 && cells[0].children.length === 1
      ? cells[0].firstElementChild : null;
    if (only && only.matches('h1, h2, h3, h4, h5, h6')) {
      const header = document.createElement('div');
      header.className = 'module-header';
      header.append(only);
      container.append(header);
      return;
    }
    const a = tile(row);
    if (a) content.append(a);
  });
  container.append(content);
  block.replaceChildren(container);
}
