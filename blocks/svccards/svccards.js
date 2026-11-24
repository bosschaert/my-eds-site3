/**
 * svccards — "more services" band: centred heading + subtitle over product cards
 * (logo, title, text, CTA). Phones show one card at a time with dot navigation.
 * Decode tier: reconstructive (one card per authored row after the head row).
 */
export default function decorate(block) {
  const rows = [...block.children];
  const head = document.createElement('div');
  head.className = 'svccards-head';
  const grid = document.createElement('div');
  grid.className = 'svccards-grid';
  rows.forEach((row, i) => {
    const els = [...row.querySelectorAll(':scope > div > *')];
    if (i === 0 && !row.querySelector('img')) {
      head.append(...els);
      return;
    }
    const card = document.createElement('div');
    card.className = 'svccard';
    const body = document.createElement('div');
    body.className = 'svccard-body';
    const foot = document.createElement('div');
    foot.className = 'svccard-foot';
    els.forEach((el) => {
      if (el.querySelector('a') && !el.querySelector('img')) foot.append(el);
      else body.append(el);
    });
    card.append(body, foot);
    grid.append(card);
  });
  const dots = document.createElement('div');
  dots.className = 'svccards-dots';
  [...grid.children].forEach((card, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Show card ${i + 1}`);
    dot.addEventListener('click', () => {
      [...grid.children].forEach((c, j) => c.classList.toggle('is-active', i === j));
      [...dots.children].forEach((d, j) => d.classList.toggle('is-active', i === j));
    });
    dots.append(dot);
  });
  if (grid.children.length) {
    grid.children[0].classList.add('is-active');
    dots.children[0].classList.add('is-active');
  }
  block.replaceChildren(head, grid, dots);
}
