/**
 * contact-form — the source's Kontaktformular module (Umbraco Contour form
 * in #kontaktformular): a module header (h1) above a two-column field set,
 * a full-width field set (message + reCAPTCHA box) and the submit row.
 *
 * Submission is NOT connected (stardust/dynamic-features.md row 2, interim
 * tier): the form has no action/method, carries
 * data-submission="disconnected", and a submit attempt is cancelled and only
 * reveals the authored notice — nothing is sent, no data is captured. The
 * reCAPTCHA v2 widget (site key bound to www.vwfs.ch) is a same-size blank
 * placeholder (replica residual de-kontakt-recaptcha); wire the real widget
 * when the form gets a backend.
 *
 * Decode tier: reconstructive (repeat group of fields; stardust/eds-schema/
 * de-kontakt.json, section 3). Authoring — rows classified by content:
 *   - one cell holding only an h1/h2       → the module header
 *   - config | label [| options list]      → one field. Config words:
 *       type   text | email | tel | select | textarea
 *       name   the field name (second word)
 *       flags  required, left | right | full (column; default full)
 *   - recaptcha                            → the reCAPTCHA placeholder box
 *   - submit | label                       → the submit button
 *   - notice | paragraph(s)                → shown when a submit is cancelled
 * The label paragraph MOVES into the <label> (EW1); the required marker is
 * presentational.
 *
 * @ew-exempt config — first-cell field config words (type, name, flags)
 * @ew-exempt derived — select option lists render as <option>s and the submit
 *   label renders as the input[type=submit] value (form controls cannot host
 *   the editor, EW7)
 */

const TYPES = ['text', 'email', 'tel', 'select', 'textarea', 'recaptcha', 'submit', 'notice'];

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

// HARNESS-ONLY fallback: DA wraps cell text in <p>; a bare text cell is
// moved, never copied, into one.
function paragraphs(cell) {
  if (!cell) return [];
  if (!cell.children.length && cell.textContent.trim()) {
    const p = document.createElement('p');
    p.append(...cell.childNodes);
    cell.append(p);
  }
  return [...cell.children];
}

function parseConfig(cell) {
  const words = cell.textContent.trim().toLowerCase().split(/\s+/);
  const type = TYPES.includes(words[0]) ? words[0] : null;
  if (!type) return null;
  const flags = words.slice(1);
  const col = ['left', 'right'].find((w) => flags.includes(w)) || 'full';
  const name = flags.find((w) => !['required', 'left', 'right', 'full'].includes(w)) || type;
  return {
    type, name, col, required: flags.includes('required'),
  };
}

function buildControl(cfg, optionsCell, id) {
  const attrs = { id, name: cfg.name };
  if (cfg.required) attrs.required = '';
  if (cfg.type === 'select') {
    const select = el('select', '', attrs);
    select.append(el('option', '', { value: '' }));
    const items = optionsCell ? [...optionsCell.querySelectorAll('li')] : [];
    items.forEach((li) => {
      const option = el('option', '', { value: li.textContent.trim() });
      option.textContent = li.textContent.trim();
      select.append(option);
    });
    return select;
  }
  if (cfg.type === 'textarea') {
    return el('textarea', '', { ...attrs, rows: '2', cols: '20' });
  }
  return el('input', 'text', { ...attrs, type: cfg.type, value: '' });
}

function buildField(cfg, labelCell, optionsCell, blockId) {
  const id = `${blockId}-${cfg.name}`;
  const field = el('div', `umbraco-forms-field ${cfg.name} ${cfg.type}`);
  if (cfg.required) field.classList.add('mandatory');
  const label = el('label', 'field-label', { for: id });
  label.append(...paragraphs(labelCell));
  if (cfg.required) {
    const mark = el('span', 'contour-indicator', { 'aria-hidden': 'true' });
    mark.textContent = '*';
    label.append(' ', mark);
  }
  const wrap = document.createElement('div');
  wrap.append(buildControl(cfg, optionsCell, id));
  field.append(label, wrap);
  return field;
}

function buildRecaptcha() {
  const field = el('div', 'umbraco-forms-field recaptcha');
  const outer = document.createElement('div');
  const widget = el('div', 'g-recaptcha');
  const box = el('div', 'g-recaptcha-box');
  const frame = el('iframe', '', {
    title: 'reCAPTCHA',
    src: 'about:blank',
    width: '304',
    height: '78',
    role: 'presentation',
    tabindex: '-1',
  });
  box.append(frame);
  widget.append(box);
  outer.append(widget);
  field.append(outer);
  return field;
}

// a field set: either two columns (left/right) or one full-width column
function fieldset(kind) {
  const set = el('fieldset', 'contour-fieldset');
  const row = el('div', 'row-fluid');
  const cols = kind === 'split'
    ? { left: el('div', 'col-md-6'), right: el('div', 'col-md-6') }
    : { full: el('div', 'col-md-12') };
  row.append(...Object.values(cols));
  set.append(row);
  return { kind, set, cols };
}

let formCount = 0;

export default function decorate(block) {
  if (block.querySelector(':scope > .contact-form-container')) return;
  formCount += 1;
  const blockId = `contact-form-${formCount}`;

  const container = el('div', 'contact-form-container');
  const content = el('div', 'module-content');
  const contour = el('div', 'contour');
  const form = el('form', '', { 'data-submission': 'disconnected', novalidate: '' });
  const page = el('div', 'contour-page');
  const sets = [];
  let current = null;
  let submit = null;
  const notice = el('div', 'contact-form-notice', { role: 'status' });
  notice.hidden = true;

  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const kids = cells.length === 1 ? [...cells[0].children] : [];
    if (kids.length && kids.every((k) => k.matches('h1, h2'))) {
      const header = el('div', 'module-header');
      header.append(...kids);
      container.append(header);
      return;
    }
    const cfg = cells.length ? parseConfig(cells[0]) : null;
    if (!cfg) return;
    if (cfg.type === 'notice') {
      cells.slice(1).forEach((cell) => notice.append(...paragraphs(cell)));
      return;
    }
    if (cfg.type === 'submit') {
      const text = cells[1] ? cells[1].textContent.trim() : '';
      submit = el('input', 'btn primary', { type: 'submit', value: text });
      return;
    }
    const kind = cfg.col === 'full' ? 'full' : 'split';
    if (!current || current.kind !== kind) {
      current = fieldset(kind);
      sets.push(current);
    }
    const node = cfg.type === 'recaptcha'
      ? buildRecaptcha()
      : buildField(cfg, cells[1], cells[2], blockId);
    current.cols[cfg.col].append(node);
  });

  sets.forEach((s) => page.append(s.set));
  if (submit) {
    const nav = el('div', 'contour-navigation row-fluid');
    const col = el('div', 'col-md-12');
    col.append(submit);
    nav.append(col);
    page.append(nav);
  }
  form.append(page);
  if (notice.childElementCount) form.append(notice);
  // disconnected: never posts, no data captured
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (notice.childElementCount) notice.hidden = false;
  });
  contour.append(form);
  content.append(contour);
  container.append(content);
  block.replaceChildren(container);
}
