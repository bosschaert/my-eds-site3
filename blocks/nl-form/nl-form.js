/**
 * nl-form — Email Subscription Center: social/blog aside beside the contact-preferences form.
 * Schema: stardust/eds-schema/newsletter-signup.json § nl-form.
 * Decode tier: template-slotted (the form's fixed composition, node-slotting); the aside and
 * the option groups are reconstructive (one item per authored paragraph / list item).
 *
 * Authoring (one cell per row, rows classified by content, never by index):
 *   - aside: paragraphs + a list of links (the social list)
 *   - legend: a single paragraph before the field list
 *   - fields: a list only — one item per field; a nested list = the select's options (the first
 *     option is the empty "Select" choice); a label containing "email" is the email input and a
 *     single nested item is its placeholder
 *   - option groups: a paragraph (group label) + a list (one item per checkbox); the first group
 *     renders as toggle switches, the following ones as plain checkboxes
 *   - consent: the consent label paragraph + the legal paragraph (holds the privacy link)
 *   - submit: a single paragraph after the field list (the submit button's label)
 *
 * Submission (dynamics row 30, rebuild-native / needs-backend, interim): field names and hidden
 * values are the owner's existing Marketing Cloud form contract (captured from
 * https://cloud.comms.dat.com/newsletter-signup, method POST). The form posts there only once
 * the owner confirms the endpoint and sets it as the page metadata `form-endpoint`; until then
 * a valid submit shows a "no backend connected" message and nothing is sent.
 *
 * @ew-exempt <ul> form field / option lists — form controls (EW5 c): their items configure
 *   the native labels, inputs and select options and are consumed by decorate() (the authored
 *   lists remain the editable source in the document; a duplicate hidden copy would double
 *   every label for the content probes).
 */

const HIDDEN_FIELDS = {
  FID: 'Standard_LQ',
  Inquiry: 'Internet',
  LeadSource: 'Website',
  FURL: 'https://cloud.comms.dat.com/sales-inquiry-promotion-2',
  submitted: 'true',
};
const GROUP_NAMES = ['checkboxname', 'muhRadio'];
const NO_BACKEND = 'No backend connected: this form is not sent yet. Please try again later.';
const NBSP = '\u00a0';
// spacing text between the source page's items (kept so the inline flow wraps like the source)
const TOGGLE_GAP = ` ${NBSP.repeat(4)} `;
const CHECK_AFTER = [` ${NBSP.repeat(3)}`, ' ', null, ` ${NBSP.repeat(14)}`];
const CHECK_LEAD = [null, null, null, null, ` ${NBSP.repeat(12)}`];

const text = (node) => (node ? node.textContent.replace(/\s+/g, ' ').trim() : '');
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function el(tag, attrs = {}, ...kids) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  node.append(...kids);
  return node;
}

function itemLabel(li) {
  // the item's own text, without a nested list
  return [...li.childNodes]
    .filter((n) => !(n.nodeType === 1 && /^(UL|OL)$/.test(n.tagName)))
    .map((n) => n.textContent)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function classifyRows(block) {
  const out = {
    aside: null, legend: null, fields: null, groups: [], consent: null, submit: null,
  };
  [...block.children].forEach((row) => {
    const cell = row.querySelector(':scope > div') || row;
    if (!cell.children.length && cell.textContent.trim()) {
      // a one-paragraph cell is delivered as bare text: move its text nodes into a <p>
      const p = document.createElement('p');
      p.append(...cell.childNodes);
      cell.append(p);
    }
    const kids = [...cell.children];
    const list = cell.querySelector(':scope > ul, :scope > ol');
    const paras = kids.filter((k) => k.tagName === 'P');
    const [firstPara] = paras;
    if (list && list.querySelector('a')) out.aside = kids;
    else if (list && !paras.length) out.fields = list;
    else if (list) out.groups.push({ label: firstPara, list });
    else if (paras.some((p) => p.querySelector('a'))) out.consent = paras;
    else if (paras.length && !out.fields) out.legend = firstPara;
    else if (paras.length) out.submit = firstPara;
  });
  return out;
}

function buildAside(nodes) {
  const aside = el('aside', { class: 'nl-aside' });
  let current = null;
  (nodes || []).forEach((node) => {
    if (node.tagName === 'P' || !current) {
      current = el('div', { class: 'nl-aside-text' });
      if (node.tagName === 'P' && node.querySelector('a') && text(node) === text(node.querySelector('a'))) {
        current.classList.add('is-link');
      }
      aside.append(current);
    }
    current.append(node);
  });
  return aside;
}

function buildFields(form, list) {
  if (!list) return;
  let selects = 0;
  [...list.children].forEach((li) => {
    const label = itemLabel(li);
    const nested = li.querySelector(':scope > ul, :scope > ol');
    const options = nested ? [...nested.children].map(text) : [];
    let control;
    let id;
    if (options.length > 1) {
      id = selects ? `nl-${slug(label)}` : 'segment';
      control = el('select', { id, name: selects ? slug(label) : 'segment', required: '' });
      options.forEach((opt, i) => {
        control.append(el('option', i ? { value: opt } : { value: '', selected: '' }, ` ${opt} `));
      });
      selects += 1;
    } else {
      const isEmail = /e-?mail/i.test(label);
      id = isEmail ? 'nl-email' : `nl-${slug(label)}`;
      control = el('input', {
        id,
        name: isEmail ? 'email' : slug(label),
        type: isEmail ? 'email' : 'text',
        required: '',
      });
      if (isEmail) control.autocomplete = 'email';
      const [placeholder] = options;
      if (placeholder) control.placeholder = placeholder;
    }
    form.append(el('label', { for: id }, label), ' ', control, ' ', el('br'), ' ', el('br'), '\n');
  });
}

function buildToggles(group, name) {
  const slot = el('div', { class: 'nl-products', id: 'nl-products' }, group.label);
  const wrap = el('div', { class: 'nl-toggles', role: 'group', 'aria-labelledby': 'nl-products' });
  const items = [...group.list.children].map(text);
  for (let i = 0; i < items.length; i += 2) {
    const row = el('div', { class: 'nl-toggles-row' }, ' ');
    items.slice(i, i + 2).forEach((value, j) => {
      const id = `nl-${slug(value)}`;
      const input = el('input', {
        type: 'checkbox', id, name, value,
      });
      row.append(
        el('label', { class: 'switch' }, input, el('span', { class: 'slider round' })),
        ' ',
        el('label', { for: id }, value),
        j === 0 && i === 0 ? TOGGLE_GAP : ' ',
      );
    });
    wrap.append(row);
  }
  return [slot, ' ', el('br'), '\n', wrap, ' ', el('br'), el('br'), '\n'];
}

function buildChecks(group, name, index) {
  const id = `nl-group-${index}`;
  const head = el('div', { class: 'nl-interest', id }, group.label);
  const wrap = el('span', { class: 'nl-checks', role: 'group', 'aria-labelledby': id });
  [...group.list.children].map(text).forEach((value, i) => {
    const label = el('label');
    if (CHECK_LEAD[i]) label.append(CHECK_LEAD[i]);
    label.append(el('input', { type: 'checkbox', name, value }), ` ${value}`);
    wrap.append(label);
    if (CHECK_AFTER[i] === null) wrap.append(el('br'), '\n');
    else wrap.append(CHECK_AFTER[i] || ' ');
  });
  return [NBSP, head, ' ', el('br'), '\n', wrap, ' ', el('br'), el('br'), '\n'];
}

function buildConsent(paras) {
  const consent = el('div', { class: 'nl-consent' });
  if (!paras) return consent;
  const [labelP, ...rest] = paras;
  const control = el('div', { class: 'nl-consent-control' });
  control.append(el('label', { class: 'switch' }, el('input', {
    id: 'nl-email-marketing', name: 'email_marketing', type: 'checkbox', value: 'true',
  }), el('span', { class: 'slider round' })));
  rest.forEach((p) => control.append(el('div', { class: 'nl-consent-legal' }, p)));
  consent.append(
    el('div', { class: 'nl-consent-label' }, el('label', { for: 'nl-email-marketing' }, labelP)),
    control,
  );
  return consent;
}

function wireSubmit(form, status) {
  const meta = document.head.querySelector('meta[name="form-endpoint"]');
  const endpoint = meta ? meta.content.trim() : '';
  if (endpoint) {
    form.action = endpoint;
    form.method = 'post';
    Object.entries(HIDDEN_FIELDS).forEach(([name, value]) => {
      form.append(el('input', { type: 'hidden', name, value }));
    });
    return;
  }
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    status.textContent = NO_BACKEND;
    status.hidden = false;
  });
}

export default function decorate(block) {
  const rows = classifyRows(block);

  const cols = el('div', { class: 'nl-cols' });
  const formCol = el('div', { class: 'nl-form-col' });
  const legend = el('div', { class: 'nl-legend', id: 'nl-legend' });
  if (rows.legend) legend.append(rows.legend);
  const form = el('form', { class: 'nl-form-fields', 'aria-labelledby': 'nl-legend' });

  buildFields(form, rows.fields);
  rows.groups.forEach((group, i) => {
    const name = GROUP_NAMES[i] || `group-${i}`;
    form.append(...(i === 0 ? buildToggles(group, name) : buildChecks(group, name, i)));
  });
  form.append(buildConsent(rows.consent));
  const submit = el('button', { type: 'submit', class: 'nl-form-submit' });
  if (rows.submit) submit.append(rows.submit);
  const status = el('p', { class: 'nl-form-status', role: 'status', hidden: '' });
  form.append(submit, status);
  wireSubmit(form, status);

  formCol.append(legend, form);
  cols.append(buildAside(rows.aside), formCol);
  block.replaceChildren(cols);
}
