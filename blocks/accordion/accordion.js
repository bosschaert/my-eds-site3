/**
 * accordion — the source's generic "Topics" accordion
 * (.module.p-y-0 > .container > .module-header + .module-content > .row >
 * .col-xs-12 > .panel-group.panel-accordion-elements): a section heading over
 * a stack of panels; each panel is a grey heading link (question + chevron)
 * over a collapsible body.
 *
 * Decode tier: reconstructive (stardust/eds-schema/de-datenschutz.json,
 * section 3 — 4 × DIV.panel). Authoring, classified by content:
 *   - a row holding only an h1–h6 → the module header (optional)
 *   - every other row = one panel: the first text node-group (first cell, or
 *     the first <p>/heading when the row has one cell) is the question, the
 *     rest (p, ul, ol, CTA p, pictures) is the body, in authored order
 *
 * Interaction (replica motion record, bootstrap collapse with data-parent):
 * one panel open at a time; the body animates its height over .35s
 * (.collapsing) to .collapse.in; aria-expanded on the heading drives the
 * open colours and the chevron rotation in accordion.css.
 */

let uid = 0;

const TEXT = 'h1, h2, h3, h4, h5, h6, p, ul, ol, pre, blockquote, picture';

function cellsOf(row) {
  return [...row.children].filter((c) => c.tagName === 'DIV');
}

function nodesOf(cell) {
  return [...cell.children];
}

function isHeaderRow(row) {
  const nodes = cellsOf(row).flatMap(nodesOf);
  return nodes.length === 1 && nodes[0].matches('h1, h2, h3, h4, h5, h6');
}

/* split one authored row into question node + body nodes */
function splitRow(row) {
  const cells = cellsOf(row).filter((c) => c.textContent.trim() || c.querySelector('img'));
  if (cells.length >= 2) {
    const qNodes = nodesOf(cells[0]);
    const question = qNodes.find((n) => n.matches(TEXT)) || null;
    const body = [...qNodes.filter((n) => n !== question), ...cells.slice(1).flatMap(nodesOf)];
    return { question, body };
  }
  const nodes = cells.length ? nodesOf(cells[0]) : [];
  const question = nodes.find((n) => n.matches('h1, h2, h3, h4, h5, h6, p')) || null;
  return { question, body: nodes.filter((n) => n !== question) };
}

function settle(panel, open) {
  panel.classList.remove('collapsing');
  panel.classList.add('collapse');
  panel.classList.toggle('in', open);
  panel.style.height = '';
}

function toggle(heading, open) {
  const panel = heading.nextElementSibling;
  if (!panel || panel.classList.contains('collapsing')) return;
  if (panel.classList.contains('in') === open) return;
  heading.setAttribute('aria-expanded', String(open));
  heading.classList.toggle('collapsed', !open);
  if (open) {
    panel.classList.remove('collapse');
    panel.classList.add('collapsing');
    panel.style.height = '0px';
    panel.getBoundingClientRect();
    panel.style.height = `${panel.scrollHeight}px`;
  } else {
    panel.style.height = `${panel.getBoundingClientRect().height}px`;
    panel.getBoundingClientRect();
    panel.classList.add('collapsing');
    panel.classList.remove('collapse', 'in');
    panel.style.height = '0px';
  }
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    settle(panel, open);
    return;
  }
  const end = (e) => {
    if (e.target !== panel) return;
    panel.removeEventListener('transitionend', end);
    settle(panel, open);
  };
  panel.addEventListener('transitionend', end);
}

function buildPanel(row, idx, prefix) {
  const { question, body } = splitRow(row);
  const panel = document.createElement('div');
  panel.className = 'panel';

  const heading = document.createElement('a');
  heading.className = 'panel-heading collapsed';
  heading.id = `${prefix}-heading-${idx}`;
  heading.href = `#${prefix}-collapse-${idx}`;
  heading.setAttribute('aria-expanded', 'false');
  heading.setAttribute('aria-controls', `${prefix}-collapse-${idx}`);
  const title = document.createElement('span');
  title.className = 'panel-title';
  if (question) title.append(question);
  const chevron = document.createElement('span');
  chevron.className = 'accordion-icon';
  chevron.setAttribute('aria-hidden', 'true');
  title.append(' ', chevron);
  heading.append(title);

  const collapse = document.createElement('div');
  collapse.className = 'panel-collapse collapse';
  collapse.id = `${prefix}-collapse-${idx}`;
  collapse.setAttribute('role', 'region');
  collapse.setAttribute('aria-labelledby', heading.id);
  const panelBody = document.createElement('div');
  panelBody.className = 'panel-body';
  panelBody.append(...body);
  collapse.append(panelBody);

  panel.append(heading, collapse);
  return panel;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .accordion-container')) return;
  uid += 1;
  const prefix = `accordion-${uid}`;
  const rows = [...block.children];

  const container = document.createElement('div');
  container.className = 'accordion-container';
  const content = document.createElement('div');
  content.className = 'module-content';
  const grid = document.createElement('div');
  grid.className = 'accordion-row';
  const col = document.createElement('div');
  col.className = 'accordion-col';
  const group = document.createElement('div');
  group.className = 'panel-group';

  let header = null;
  let idx = 0;
  rows.forEach((row) => {
    if (!header && !idx && isHeaderRow(row)) {
      header = document.createElement('div');
      header.className = 'module-header';
      header.append(...cellsOf(row).flatMap(nodesOf));
      return;
    }
    if (!row.textContent.trim() && !row.querySelector('img')) return;
    idx += 1;
    group.append(buildPanel(row, idx, prefix));
  });

  col.append(group);
  grid.append(col);
  content.append(grid);
  if (header) container.append(header);
  container.append(content);
  block.replaceChildren(container);

  const heads = [...group.querySelectorAll(':scope > .panel > .panel-heading')];
  heads.forEach((h) => h.addEventListener('click', (e) => {
    e.preventDefault();
    const open = h.getAttribute('aria-expanded') !== 'true';
    if (open) heads.forEach((o) => { if (o !== h) toggle(o, false); });
    toggle(h, open);
  }));
}
