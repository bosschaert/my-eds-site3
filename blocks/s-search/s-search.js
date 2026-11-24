/**
 * s-search — support search bar: text field + search glyph, inline empty-term error,
 * pill submit control.
 *
 * Schema: stardust/eds-schema/help.json (prototype form.s-search on /help).
 * Decode tier: template-slotted (field / error / submit slots), filled in authored order:
 *   placeholder paragraph, empty-term error paragraph, submit label paragraph (a link in
 *   the label paragraph, when authored, overrides the results page).
 * Live (www.dat.com/support) navigates to `/search?term=<encoded term>`; an empty term
 * shows the error instead (live #search-error). The submit host is a role=button div
 * holding the authored label paragraph (EW7: no <button> hosts authored text).
 *
 * @ew-exempt placeholder: the first paragraph is read into the input's placeholder
 * attribute (config text; an <input> cannot host authored nodes), its <p> stays hidden.
 */

function el(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

export default function decorate(block) {
  if (block.querySelector('.s-search-form')) return;
  const [placeholderP, errorP, labelP] = [...block.querySelectorAll(':scope > div > div > p')];

  const form = el('s-search-form', 'form');
  form.setAttribute('role', 'search');
  const field = el('s-search-field');
  const input = document.createElement('input');
  input.type = 'text';
  input.name = 'search';
  input.id = `search-term-${[...document.querySelectorAll('.s-search')].indexOf(block)}`;
  input.setAttribute('aria-label', 'Search');
  if (placeholderP) {
    input.placeholder = placeholderP.textContent.trim();
    placeholderP.classList.add('s-search-config');
    placeholderP.hidden = true;
  }
  const glyph = el('s-search-glyph', 'span');
  glyph.setAttribute('aria-hidden', 'true');
  field.append(input, glyph);
  if (placeholderP) field.append(placeholderP);

  const error = el('s-search-error');
  error.hidden = true;
  error.setAttribute('role', 'alert');
  if (errorP) error.append(errorP);

  const submit = el('s-search-submit');
  submit.setAttribute('role', 'button');
  submit.tabIndex = 0;
  let target = 'https://www.dat.com/search';
  if (labelP) {
    const a = labelP.querySelector('a');
    if (a) {
      target = a.href;
      a.replaceWith(...a.childNodes);
    }
    submit.append(labelP);
  }
  submit.addEventListener('click', () => form.requestSubmit());
  submit.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      form.requestSubmit();
    }
  });

  form.append(field, error, submit);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const term = input.value.trim();
    if (!term) {
      error.hidden = false;
      return;
    }
    error.hidden = true;
    const url = new URL(target, window.location.href);
    url.searchParams.set('term', term);
    window.location.href = url.toString();
  });

  block.replaceChildren(form);
}
