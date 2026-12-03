/**
 * Table — the source's `table.section__table.section__table-C-1` (head cell + data
 * cells per row; stacked below 768px), reconstructive.
 *
 * Authored: one row per table row; cell 1 is the row head (`th`), the other cells data
 * (`td`). Variant `head-row`: the first row is a column-head row (all `th`). Variant
 * `pc-only` / `sp-only`: the source's breakpoint copies. Cell nodes MOVE into the
 * table cells; an image paragraph without text is wrapped in `.table-image` (centred,
 * actual size), an image beside text stays an inline icon.
 */
export default function decorate(block) {
  if (block.querySelector(':scope > table')) return;
  const table = document.createElement('table');
  const tbody = document.createElement('tbody');
  const header = block.classList.contains('head-row');
  [...block.children].forEach((row, r) => {
    const tr = document.createElement('tr');
    [...row.children].forEach((cell, c) => {
      const head = c === 0 || (header && r === 0);
      const td = document.createElement(head ? 'th' : 'td');
      if (header && r === 0) td.className = 'table-head-strong';
      td.append(...cell.childNodes);
      td.querySelectorAll(':scope > p').forEach((p) => {
        if (!p.querySelector('img') || p.textContent.trim()) return;
        const wrap = document.createElement('div');
        wrap.className = 'table-image';
        p.before(wrap);
        wrap.append(p);
      });
      tr.append(td);
    });
    tbody.append(tr);
    row.remove();
  });
  table.append(tbody);
  block.append(table);
}
