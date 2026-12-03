/**
 * FAQ tabs — the source's `.faq` panel whose questions sit in a `.section__tab`
 * (tab list + one body per tab), reconstructive.
 *
 * Authored: row 1 one cell, the panel title. Every further row is one tab — cell 1 the
 * tab label, cell 2 the questions (a list of links; any other content is kept, in
 * order). Title nodes MOVE into `.faq-tabs-title`, label nodes into a
 * `div[role=tab]` (never a `<button>` host for authored text), question nodes into
 * the matching `.faq-tabs-body`. The first tab is open; clicking a label switches.
 */
function el(tag, cls) {
  const node = document.createElement(tag);
  node.className = cls;
  return node;
}

function select(tabs, bodies, index) {
  tabs.forEach((tab, i) => {
    const on = i === index;
    tab.classList.toggle('is-active', on);
    tab.querySelector('[role="tab"]').setAttribute('aria-selected', String(on));
    bodies[i].classList.toggle('is-show', on);
  });
}

export default function decorate(block) {
  if (block.querySelector(':scope > .faq-tabs-inner')) return;
  const rows = [...block.children];
  const inner = el('div', 'faq-tabs-inner');
  const title = el('div', 'faq-tabs-title');
  const list = el('div', 'faq-tabs-list');
  list.setAttribute('role', 'tablist');
  const content = el('div', 'faq-tabs-content');
  const tabs = [];
  const bodies = [];
  rows.forEach((row, r) => {
    const cells = [...row.children];
    if (r === 0 && cells.length === 1) {
      title.append(...cells[0].childNodes);
    } else {
      const [labelCell, ...rest] = cells;
      const item = el('div', 'faq-tabs-item');
      const label = el('div', 'faq-tabs-label');
      label.setAttribute('role', 'tab');
      label.setAttribute('tabindex', '0');
      if (labelCell) label.append(...labelCell.childNodes);
      item.append(label);
      list.append(item);
      const body = el('div', 'faq-tabs-body');
      body.setAttribute('role', 'tabpanel');
      rest.forEach((cell) => body.append(...cell.childNodes));
      content.append(body);
      tabs.push(item);
      bodies.push(body);
    }
    row.remove();
  });
  tabs.forEach((item, i) => {
    const label = item.querySelector('[role="tab"]');
    label.addEventListener('click', () => select(tabs, bodies, i));
    label.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      select(tabs, bodies, i);
    });
  });
  if (tabs.length) select(tabs, bodies, 0);
  const box = el('div', 'faq-tabs-box');
  box.append(list, content);
  inner.append(title, box);
  block.append(inner);
}
