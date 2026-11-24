/**
 * reviews — customer review carousel on a photo band, optional awards strip below.
 * Decode tier: reconstructive (one card per authored row).
 *
 * Authoring: first row = section heading (h3); one row per review —
 *   cell 1 star-rating image, cell 2 optional bold title paragraph + review text,
 *   cell 3 reviewer (link or text) + date; a last row with a heading and linked badge
 *   images = the awards strip.
 * Behaviour: the text of a TITLED (or very long) review collapses to 50 characters with
 * READ MORE / HIDE (other reviews show in full, like the source); the track advances every 5 s
 * and on swipe. Variant `more-<n>`: collapse at n characters instead (mobile-app: more-131).
 * Variant `delay-<n>`: the source carousel's own cadence — opens on the first card and
 * advances every n s plus its 2 s slide (load-boards: delay-8).
 */
const LIMIT = 50;
// untitled reviews longer than this collapse too (load-boards: the 426 / 547 character ones)
const LONG = 300;

function el(tag, className, ...kids) {
  const n = document.createElement(tag);
  if (className) n.className = className;
  n.append(...kids);
  return n;
}

function collapse(p, limit) {
  const text = p.textContent;
  if (text.length <= limit) return;
  const head = text.slice(0, limit);
  const tail = text.slice(limit);
  const more = el('button', 'review-more', 'Read more');
  more.type = 'button';
  const rest = el('span', 'review-rest', tail);
  const dots = el('span', 'review-dots', '...');
  p.replaceChildren(head, rest, dots, more);
  more.addEventListener('click', () => {
    const open = p.classList.toggle('is-open');
    more.textContent = open ? 'Hide' : 'Read more';
  });
}

export default function decorate(block) {
  const rows = [...block.children];
  const moreClass = [...block.classList].find((c) => /^more-\d+$/.test(c));
  const limit = moreClass ? Number(moreClass.slice(5)) : LIMIT;
  const head = el('div', 'reviews-head');
  const track = el('div', 'reviews-track');
  const awards = el('div', 'reviews-awards');
  rows.forEach((row) => {
    const cells = [...row.children];
    const imgs = row.querySelectorAll('img');
    if (cells.length === 1 && imgs.length > 1) {
      awards.append(...cells[0].children);
    } else if (cells.length === 1) {
      head.append(...cells[0].children);
    } else {
      const [stars, body, who] = cells;
      const card = el('div', 'review-card', ...stars.children);
      const isTitle = (p) => p.querySelector('strong')
        && p.textContent.trim() === p.querySelector('strong').textContent.trim();
      const titled = [...body.children].some(isTitle);
      [...body.children].forEach((p) => {
        if (isTitle(p)) {
          p.classList.add('review-title');
        } else {
          p.classList.add('review-text');
          if (titled || p.textContent.length > LONG) collapse(p, limit);
        }
        card.append(p);
      });
      const whoBox = el('div', 'review-who', ...(who ? who.children : []));
      track.append(el('div', 'review', card, whoBox));
    }
  });
  const viewport = el('div', 'reviews-viewport', track);
  block.replaceChildren(head, viewport);
  if (awards.children.length) block.append(awards);

  const slides = [...track.children];
  const delayClass = [...block.classList].find((c) => /^delay-\d+$/.test(c));
  const every = delayClass ? (Number(delayClass.slice(6)) + 2) * 1000 : 5000;
  let index = delayClass ? 0 : 1;
  const place = () => {
    if (!slides.length) return;
    const sw = slides[0].offsetWidth;
    const n = window.innerWidth >= 768 ? 3 : 1;
    const off = (viewport.offsetWidth - n * sw) / 2;
    track.style.transform = `translateX(${off - index * sw}px)`;
  };
  place();
  window.addEventListener('resize', place);
  const step = (d) => {
    const n = window.innerWidth >= 768 ? 3 : 1;
    index = (index + d + slides.length - n + 1) % (slides.length - n + 1);
    place();
  };
  // `delay-<n>` advances first after its delay, then every delay + slide (swiper cadence)
  let timer = setTimeout(() => {
    step(1);
    timer = setInterval(() => step(1), every);
  }, delayClass ? every - 2000 : every);
  let x0 = null;
  viewport.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
  viewport.addEventListener('pointerup', (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 30) {
      clearInterval(timer);
      clearTimeout(timer);
      step(dx < 0 ? 1 : -1);
      timer = setInterval(() => step(1), every);
    }
  });
}
