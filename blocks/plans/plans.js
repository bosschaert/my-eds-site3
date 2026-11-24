/**
 * plans — load board plans & pricing: audience tabs, each with plan cards (phones),
 * a plan comparison table (feature rows with tooltip + detail dialog) or a contact panel.
 * Decode tier: reconstructive (rows keyed by their first cell).
 *
 * Authoring — first row: section heading (h4), helper headings (h3), linked video logo.
 * Then rows keyed by the first cell text:
 *   Tab     | label                      — starts a tab panel
 *   Card    | plan card (h6 ribbon, h2, recommendation, price, CTA) — phone carousel
 *   Compare | compare heading (h4)       — phone heading above the table
 *   Table   | table heading (h4), optional linked video image
 *   Plan    | name | price paragraphs | CTA | optional ribbon
 *   Feature | name | tooltip text | detail image | one cell per plan (✓, text or empty)
 *   Shipper | heading, CTA, list         — contact panel instead of a table
 * @ew-exempt <p> feature tooltip text — also rendered in the detail dialog (same node)
 */
function el(tag, className, ...kids) {
  const n = document.createElement(tag);
  if (className) n.className = className;
  n.append(...kids.filter(Boolean));
  return n;
}

const cellNodes = (cell) => (cell ? [...cell.childNodes] : []);

function openDialog(img, text, title) {
  const dlg = el('dialog', 'plans-dialog');
  const close = el('button', 'plans-dialog-close', '×');
  close.type = 'button';
  close.setAttribute('aria-label', 'Close');
  const media = el('div', 'plans-dialog-media');
  if (img) media.append(img.cloneNode(true));
  const body = el('div', 'plans-dialog-body', el('p', 'plans-dialog-title', title), el('p', '', text));
  dlg.append(close, media, body);
  close.addEventListener('click', () => dlg.close());
  dlg.addEventListener('close', () => dlg.remove());
  document.body.append(dlg);
  dlg.showModal();
}

function buildTable(spec) {
  const table = el('table', 'plans-table');
  const thead = el('thead');
  const n = spec.plans.length;
  const corner = el('th', 'plans-corner', ...spec.headNodes);
  corner.rowSpan = 2; // the source's video corner spans the name + price rows
  const names = el('tr', 'plans-names', corner);
  const prices = el('tr', 'plans-prices');
  const ctas = el('tr', 'plans-ctas', el('td'));
  const ribbons = el('tr', 'plans-ribbons', el('td', 'plans-table-title', ...spec.titleNodes));
  spec.plans.forEach((p) => {
    names.append(el('th', `plans-name${p.ribbon ? ' is-popular' : ''}`, ...p.name));
    prices.append(el('td', 'plans-price', ...p.price));
    ctas.append(el('td', 'plans-cta', ...p.cta));
    ribbons.append(el('td', 'plans-ribbon', p.ribbon ? el('span', '', p.ribbon) : null));
  });
  thead.append(names, prices, ctas, ribbons);
  const tbody = el('tbody');
  spec.features.forEach((f) => {
    const name = el('th', 'plans-feature', ...f.name);
    if (f.tip || f.img) {
      const info = el('button', 'plans-info', 'i');
      info.type = 'button';
      info.setAttribute('aria-label', `About ${f.label}`);
      if (f.tip) name.append(el('span', 'plans-tip', ...f.tip));
      info.addEventListener('click', () => openDialog(f.img, f.tipText, f.label));
      name.append(info);
    }
    if (f.img) name.append(el('span', 'plans-detail', f.img));
    const tr = el('tr', '', name);
    for (let i = 0; i < n; i += 1) {
      const v = f.vals[i];
      const td = el('td', 'plans-val', ...cellNodes(v));
      if (v && v.textContent.trim() === '✓') td.classList.add('is-check');
      td.dataset.plan = i;
      tr.append(td);
    }
    tbody.append(tr);
  });
  table.append(thead, tbody);
  return el('div', 'plans-scroll', table);
}

function buildCards(cards) {
  if (!cards.length) return null;
  const track = el('div', 'plans-cards-track', ...cards.map((c) => el('div', 'plans-card', ...c)));
  const prev = el('button', 'plans-prev');
  const next = el('button', 'plans-next');
  prev.type = 'button';
  next.type = 'button';
  prev.setAttribute('aria-label', 'Previous plan');
  next.setAttribute('aria-label', 'Next plan');
  const wrap = el('div', 'plans-cards', prev, el('div', 'plans-cards-view', track), next);
  const pop = cards.findIndex((c) => c.some((n) => n.tagName === 'H6' && n.textContent.trim()));
  let index = pop > -1 ? pop : 0;
  const show = () => {
    track.style.transform = `translateX(-${index * 100}%)`;
  };
  show();
  prev.addEventListener('click', () => {
    index = (index + cards.length - 1) % cards.length;
    show();
  });
  next.addEventListener('click', () => {
    index = (index + 1) % cards.length;
    show();
  });
  return wrap;
}

export default function decorate(block) {
  const rows = [...block.children];
  const head = el('div', 'plans-head');
  const tabs = [];
  let tab = null;
  rows.forEach((row) => {
    const cells = [...row.children];
    const key = cells.length > 1 ? cells[0].textContent.trim().toLowerCase() : '';
    const c = cells.slice(1);
    if (!key) {
      head.append(...cellNodes(cells[0]));
      return;
    }
    if (key === 'tab') {
      tab = {
        label: c[0].textContent.trim(),
        labelNodes: cellNodes(c[0]),
        cards: [],
        compare: [],
        table: null,
        shipper: null,
      };
      tabs.push(tab);
      return;
    }
    if (!tab) return;
    if (key === 'card') tab.cards.push(cellNodes(c[0]).filter((n) => n.nodeType === 1));
    else if (key === 'compare') tab.compare = cellNodes(c[0]);
    else if (key === 'shipper') tab.shipper = cellNodes(c[0]);
    else if (key === 'table') {
      const nodes = cellNodes(c[0]).filter((n) => n.nodeType === 1);
      tab.table = {
        titleNodes: nodes.filter((n) => !n.querySelector('img')),
        headNodes: nodes.filter((n) => n.querySelector('img')),
        plans: [],
        features: [],
      };
    } else if (key === 'plan' && tab.table) {
      tab.table.plans.push({
        name: cellNodes(c[0]),
        price: cellNodes(c[1]),
        cta: cellNodes(c[2]),
        ribbon: c[3] ? c[3].textContent.trim() : '',
      });
    } else if (key === 'feature' && tab.table) {
      const img = c[2] ? c[2].querySelector('picture, img') : null;
      tab.table.features.push({
        name: cellNodes(c[0]),
        label: c[0].textContent.trim(),
        tip: c[1] && c[1].textContent.trim() ? cellNodes(c[1]) : null,
        tipText: c[1] ? c[1].textContent.trim() : '',
        img,
        vals: c.slice(3),
      });
    }
  });

  const bar = el('div', 'plans-tabs');
  bar.setAttribute('role', 'tablist');
  const panels = el('div', 'plans-panels');
  const main = block.closest('main');
  const select = (i) => {
    [...bar.children].forEach((b, j) => {
      b.setAttribute('aria-selected', String(i === j));
      panels.children[j].hidden = i !== j;
    });
    if (main) main.dataset.planTab = tabs[i].label.toLowerCase();
  };
  tabs.forEach((t, i) => {
    const id = `${t.label.toLowerCase()}-tab`;
    const btn = el('button', 'plans-tab', ...t.labelNodes);
    btn.type = 'button';
    btn.id = id;
    btn.setAttribute('role', 'tab');
    btn.addEventListener('click', () => select(i));
    bar.append(btn);
    const panel = el('div', `plans-panel plans-panel--${t.label.toLowerCase()}`);
    panel.setAttribute('role', 'tabpanel');
    if (t.shipper) {
      panel.append(el('div', 'plans-shipper', ...t.shipper));
    } else {
      panel.append(buildCards(t.cards) || '');
      if (t.compare.length) panel.append(el('div', 'plans-compare', ...t.compare));
      if (t.table) panel.append(buildTable(t.table));
    }
    panels.append(panel);
  });
  block.replaceChildren(head, el('div', 'plans-body', bar, panels));
  if (tabs.length) select(0);
  window.addEventListener('hashchange', () => {
    const i = tabs.findIndex((t) => `#${t.label.toLowerCase()}-tab` === window.location.hash);
    if (i > -1) select(i);
  });
}
