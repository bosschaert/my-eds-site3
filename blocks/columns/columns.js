/**
 * columns — the source's bootstrap column modules (.text-columns /
 * .iconlist rows): an optional section heading above 2–4 floated columns
 * with vertical rules between them. A column holds any prose: a title
 * (h3/h4), an image, paragraphs, a CTA paragraph, and icon links — a
 * paragraph whose only content is one plain link renders as the source's
 * .iconlist-element (optional `:icon:` before the label).
 *
 * Decode tier: template-slotted rows (stardust/eds-schema/de.json,
 * sections 3 + 7). Authoring:
 *   - a row with ONE cell holding only an h1/h2 → the module header
 *   - every other row → one column row; one cell per column (2, 3 or 4)
 */

function isHeaderRow(row) {
  const cells = [...row.children];
  if (cells.length !== 1) return false;
  const kids = [...cells[0].children];
  return kids.length > 0 && kids.every((k) => k.matches('h1, h2'));
}

function isIconLink(p) {
  if (!p.matches('p') || p.classList.contains('button-wrapper')) return false;
  const links = p.querySelectorAll('a');
  if (links.length !== 1) return false;
  return p.textContent.trim() === links[0].textContent.trim();
}

function buildColumn(cell, span) {
  const col = document.createElement('div');
  col.className = `columns-col col-${span}`;
  const content = document.createElement('div');
  content.className = 'text-content';
  // HARNESS-ONLY fallback: DA always wraps cell text in <p>; a bare text
  // cell (off-pipeline content) is moved, never copied, into one.
  if (!cell.children.length && cell.textContent.trim()) {
    const p = document.createElement('p');
    p.append(...cell.childNodes);
    cell.append(p);
  }
  [...cell.children].forEach((node) => {
    if (isIconLink(node)) {
      const list = document.createElement('div');
      list.className = 'iconlist-elements';
      list.append(node);
      content.append(list);
    } else {
      content.append(node);
    }
  });
  col.append(content);
  return col;
}

export default function decorate(block) {
  const container = document.createElement('div');
  container.className = 'columns-container';
  [...block.children].forEach((row) => {
    if (isHeaderRow(row)) {
      const header = document.createElement('div');
      header.className = 'module-header';
      header.append(...row.firstElementChild.children);
      container.append(header);
      return;
    }
    const cells = [...row.children].filter((c) => c.children.length || c.textContent.trim());
    if (!cells.length) return;
    const span = Math.max(3, Math.floor(12 / cells.length));
    const grid = document.createElement('div');
    grid.className = 'columns-row';
    cells.forEach((cell) => grid.append(buildColumn(cell, span)));
    // the source's .iconlist module: every column carries an icon-list box,
    // which keeps the last paragraph's bottom margin inside the column
    if (grid.querySelector('.iconlist-elements')) grid.classList.add('columns-iconlist');
    container.append(grid);
  });
  block.replaceChildren(container);
}
