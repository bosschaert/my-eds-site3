/**
 * hero-form — copy column (logo, h1, lede, "learn more", load-board callout) beside the
 * DAT Outgo signup panel. Schema: stardust/eds-schema/index.json § hero-form.
 * Decode tier: template-slotted (fixed composition); fields reconstructive.
 *
 * Authoring (one cell per row, classified by content, never by index):
 *   - logo image (before the h1)
 *   - h1 headline
 *   - lede paragraphs (no link)
 *   - "learn more" paragraph holding an inline link
 *   - callout: title paragraph + sub paragraph + <em> link (rendered as the source's button)
 *   - panel: title paragraph + list of form fields (a nested list = the field's select options;
 *     "MC or DOT"-style labels with options render as the id-type combo) + submit label
 *     paragraph + legal paragraph
 *
 * Variant `twins` (a sibling whose source carries per-viewport copies): the second "learn more"
 *   paragraph and the second panel title are the phone copies (shown below 768px only); the
 *   first ones keep the archetype's desktop-only rendering.
 *
 * @ew-exempt <ul> form field list — form controls (EW5 c): labels/options configure the native
 *   signup form; the list is the no-JS fallback (dynamics row 28, interim capture).
 * @ew-exempt <p> submit label — rendered as the form's submit button text (EW7).
 */

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

const text = (el) => (el ? el.textContent.trim() : '');
const isMedia = (el) => el.matches('picture, img') || !!el.querySelector('picture, img');

function collectNodes(block) {
  const out = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    let kids = [...cell.children];
    if (kids.length === 1 && kids[0].tagName === 'P' && kids[0].children.length
      && kids[0].querySelector('picture, img') && kids[0].childNodes.length > 1) {
      kids = [...kids[0].childNodes].map((n) => {
        if (n.nodeType === 1) return n;
        // HARNESS-ONLY fallback (EW5): wrap a bare text node, never copy it
        if (n.textContent.trim()) {
          const p = document.createElement('p');
          p.append(n);
          return p;
        }
        return null;
      }).filter(Boolean);
    }
    if (kids.length) out.push(...kids);
    else if (cell.textContent.trim()) {
      // HARNESS-ONLY fallback (EW5): move the cell's text nodes into a fresh <p>
      const p = document.createElement('p');
      p.append(...cell.childNodes);
      out.push(p);
    }
  });
  return out;
}

const CHEVRON = '<svg class="signup-chev" viewBox="0 0 24 24" aria-hidden="true" focusable="false">'
  + '<path fill="currentColor" d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg>';
const TRUCK = '<svg viewBox="0 0 640 512" aria-hidden="true" focusable="false"><path fill="currentColor" '
  + 'd="M48 0C21.5 0 0 21.5 0 48V368c0 26.5 21.5 48 48 48H64c0 53 43 96 96 96s96-43 96-96H384c0 53 '
  + '43 96 96 96s96-43 96-96h32c17.7 0 32-14.3 32-32s-14.3-32-32-32V288 256 237.3c0-17-6.7-33.3-'
  + '18.7-45.3L512 114.7c-12-12-28.3-18.7-45.3-18.7H416V48c0-26.5-21.5-48-48-48H48zM416 160h50.7L'
  + '544 237.3V256H416V160zM112 416a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zm368-48a48 48 0 1 1 0 96 '
  + '48 48 0 1 1 0-96z"/></svg>';

function slug(label) {
  return label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function buildSelect(options, attrs) {
  const wrap = document.createElement('span');
  wrap.className = 'signup-select';
  const select = document.createElement('select');
  Object.entries(attrs).forEach(([k, v]) => select.setAttribute(k, v));
  options.forEach((label, i) => {
    const o = document.createElement('option');
    o.textContent = label;
    if (i === 0 && /^select$/i.test(label)) o.value = '';
    select.append(o);
  });
  wrap.append(select);
  wrap.insertAdjacentHTML('beforeend', CHEVRON);
  return wrap;
}

function buildField(li, n) {
  const nested = li.querySelector('ul, ol');
  const label = [...li.childNodes].filter((c) => c !== nested)
    .map((c) => c.textContent).join('').trim();
  const options = nested ? [...nested.querySelectorAll('li')].map((o) => text(o)) : [];
  const id = `hf-${slug(label) || n}`;
  const field = document.createElement('div');
  field.className = 'signup-field';
  const lab = document.createElement('label');
  lab.htmlFor = id;
  lab.textContent = label;
  const req = document.createElement('span');
  req.className = 'signup-req';
  req.setAttribute('aria-hidden', 'true');
  req.textContent = '*';
  lab.append(req);
  field.append(lab);
  if (options.length && /\b(mc|dot)\b/i.test(label)) {
    const combo = document.createElement('div');
    combo.className = 'signup-combo';
    const sel = buildSelect(options, { name: 'idType', 'aria-label': 'Number type' });
    sel.classList.add('signup-select-id');
    const input = document.createElement('input');
    Object.assign(input, {
      id, name: 'idNumber', type: 'text', required: true,
    });
    combo.append(sel, input);
    field.append(combo);
  } else if (options.length) {
    field.classList.add('signup-field-full');
    field.append(buildSelect(options, { id, name: slug(label), required: '' }));
  } else {
    const input = document.createElement('input');
    let type = 'text';
    if (/e-?mail/i.test(label)) type = 'email';
    else if (/phone/i.test(label)) type = 'tel';
    Object.assign(input, {
      id, name: slug(label), type, required: true,
    });
    field.append(input);
  }
  return field;
}

function buildForm(list, submitP, legal) {
  const form = document.createElement('form');
  form.className = 'signup';
  form.setAttribute('action', '#');
  if (list) {
    [...list.children].forEach((li, i) => form.append(buildField(li, i)));
    list.remove();
  }
  const captcha = document.createElement('div');
  captcha.className = 'signup-captcha';
  captcha.setAttribute('aria-hidden', 'true');
  form.append(captcha);
  const submit = document.createElement('button');
  submit.className = 'signup-submit';
  submit.type = 'submit';
  submit.textContent = text(submitP) || 'Sign up';
  if (submitP) submitP.remove();
  form.append(submit);
  if (legal) form.append(wrapNode(legal, 'signup-legal'));
  form.addEventListener('submit', (e) => {
    // interim capture (dynamics row 28): no production endpoint wired yet
    e.preventDefault();
    form.reportValidity();
  });
  return form;
}

function cellZone(cell) {
  if (cell.querySelector('ul, ol')) return 'panel';
  const link = cell.querySelector('a');
  if (link && (link.classList.contains('button') || link.closest('strong, em'))) return 'callout';
  return 'copy';
}

// The source's callout CTA is a button (cg-button, onclick navigation), not a link: the authored
// link is unwrapped after reading its href (EW6) and the wrapper takes the button role.
function calloutButton(el) {
  const link = el.matches('a') ? el : el.querySelector('a');
  const w = wrapNode(el, 'callout-btn');
  if (!link) return w;
  const href = link.getAttribute('href');
  link.replaceWith(...link.childNodes);
  w.setAttribute('role', 'button');
  w.tabIndex = 0;
  const go = (e) => {
    if (e.target.closest('[contenteditable="true"]')) return;
    window.location.assign(href);
  };
  w.addEventListener('click', go);
  w.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      go(e);
    }
  });
  return w;
}

export default function decorate(block) {
  const grid = document.createElement('div');
  grid.className = 'hero-form-grid';
  const copy = document.createElement('div');
  copy.className = 'hero-form-copy';
  const panel = document.createElement('div');
  panel.className = 'hero-form-panel';
  const body = document.createElement('div');
  body.className = 'hero-form-body';
  const callout = document.createElement('div');
  callout.className = 'callout';
  const calloutText = document.createElement('div');
  calloutText.className = 'callout-text';

  let logo = null;
  let title = null;
  const mores = [];
  let panelTitles = 0;
  const twins = block.classList.contains('twins');
  let calloutBtn = null;
  let list = null;
  let submitP = null;
  let legal = null;
  const leftovers = [];

  const cells = [...block.querySelectorAll(':scope > div > div')];
  const zones = cells.map(cellZone);
  const nodes = collectNodes(block);
  nodes.forEach((el) => {
    const cell = cells.find((c) => c.contains(el));
    const zone = cell ? zones[cells.indexOf(cell)] : 'copy';
    const link = el.matches('a') ? el : el.querySelector('a');
    const isButton = !!(link && (link.classList.contains('button')
      || link.closest('strong, em')));
    if (zone === 'callout') {
      if (isButton) calloutBtn = el;
      else if (!calloutText.children.length) calloutText.append(wrapNode(el, 'callout-title'));
      else calloutText.append(wrapNode(el, 'callout-sub'));
    } else if (zone === 'panel') {
      if (el.matches('ul, ol')) {
        list = el;
      } else if (link) {
        legal = el;
      } else if (!list) {
        const w = wrapNode(el, 'hero-form-panel-title');
        if (twins && panelTitles > 0) w.classList.add('hero-form-panel-title-m');
        panelTitles += 1;
        panel.append(w);
      } else if (!submitP) {
        submitP = el;
      } else {
        leftovers.push(el);
      }
    } else if (/^H[1-6]$/.test(el.tagName)) {
      title = el;
    } else if (!title && isMedia(el)) {
      logo = el;
    } else if (link && !isButton) {
      mores.push(el);
    } else {
      body.append(el);
    }
  });

  if (logo) copy.append(wrapNode(logo, 'hero-form-logo'));
  if (title) copy.append(wrapNode(title, 'hero-form-title'));
  if (body.children.length) copy.append(body);
  mores.forEach((el, i) => {
    const w = wrapNode(el, 'hero-form-more');
    if (twins && i > 0) w.classList.add('hero-form-more-m');
    copy.append(w);
  });
  if (calloutText.children.length || calloutBtn) {
    const icon = document.createElement('div');
    icon.className = 'callout-icon';
    icon.innerHTML = TRUCK;
    callout.append(icon, calloutText);
    if (calloutBtn) callout.append(calloutButton(calloutBtn));
    copy.append(callout);
  }
  leftovers.forEach((el) => copy.append(el));
  panel.append(buildForm(list, submitP, legal));
  grid.append(copy, panel);
  block.replaceChildren(grid);
}
