/**
 * Accordion — the source's `dl.section__accordion` (help pages), reconstructive.
 *
 * Authored: one row per item — cell 1 the title (text, optionally a leading icon image),
 * cell 2 the body (any default content). Title nodes MOVE into `.accordion-switch`
 * (a `div[role=button]`, never a `<button>` host for authored text); body nodes MOVE
 * into `.accordion-body-inner.prose`. A row with one cell is a title-only item.
 * Behaviour (live, motion/help-direct.json): click toggles `.is-active` on the head and
 * `.is-open` on the body with a 0.3s height transition; `.is-active` on the block while
 * any item is open.
 * Variant `note` (section__accordion-note): attention head, items open on load.
 * Variant `qa` (section__accordion-qa): Q mark before each title, A mark before each body.
 * Variant `open` (dial4 flow): plain items open on load; a body image is a rounded
 * figure capped at 630px.
 */
const DUR = 300;

function animate(body, open) {
  body.style.overflow = 'hidden';
  body.style.transition = `height ${DUR}ms ease`;
  if (open) {
    body.classList.add('is-open');
    const h = body.scrollHeight;
    body.style.height = '0px';
    body.getBoundingClientRect();
    body.style.height = `${h}px`;
  } else {
    body.style.height = `${body.scrollHeight}px`;
    body.getBoundingClientRect();
    body.style.height = '0px';
  }
  setTimeout(() => {
    if (!open) body.classList.remove('is-open');
    body.style.height = '';
    body.style.overflow = '';
    body.style.transition = '';
  }, DUR);
}

function toggle(block, head, body, sw) {
  const willOpen = !head.classList.contains('is-active');
  head.classList.toggle('is-active', willOpen);
  sw.setAttribute('aria-expanded', String(willOpen));
  animate(body, willOpen);
  block.classList.toggle('is-active', !!block.querySelector('.accordion-head.is-active'));
}

export default function decorate(block) {
  if (block.querySelector(':scope > .accordion-item')) return;
  [...block.children].forEach((row, i) => {
    const [titleCell, bodyCell] = row.children;
    const item = document.createElement('div');
    item.className = 'accordion-item';
    const head = document.createElement('div');
    head.className = 'accordion-head';
    const sw = document.createElement('div');
    sw.className = 'accordion-switch';
    sw.setAttribute('role', 'button');
    sw.setAttribute('tabindex', '0');
    sw.setAttribute('aria-expanded', 'false');
    if (titleCell) sw.append(...titleCell.childNodes);
    const icon = document.createElement('span');
    icon.className = 'accordion-icon';
    head.append(sw, icon);

    const body = document.createElement('div');
    body.className = 'accordion-body';
    body.id = `${block.id || 'accordion'}-${i}`;
    const inner = document.createElement('div');
    inner.className = 'accordion-body-inner prose';
    if (bodyCell) inner.append(...bodyCell.childNodes);
    body.append(inner);
    sw.setAttribute('aria-controls', body.id);

    item.append(head, body);
    row.replaceWith(item);

    if (block.classList.contains('note') || block.classList.contains('open')) {
      head.classList.add('is-active');
      body.classList.add('is-open');
      sw.setAttribute('aria-expanded', 'true');
      block.classList.add('is-active');
    }

    sw.addEventListener('click', () => toggle(block, head, body, sw));
    sw.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      toggle(block, head, body, sw);
    });
  });
}
