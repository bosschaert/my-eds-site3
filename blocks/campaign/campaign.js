/**
 * Campaign — the home's sponsorship banner carousel (`.top-cp` > `.campaign-carousel`),
 * reconstructive per slide.
 *
 * Authored: one row per slide — a `<p>` holding the linked banner image (alt = message).
 * Each `<p>` MOVES into its `.campaign-carousel__item`. Loop clones (one leading copy of
 * the last slide, two trailing copies of the first) are presentational: image only,
 * alt="", no link, aria-hidden, no instrumentation (EW4).
 * Behaviour (source Swiper 8 re-authored, prototype js/index.js): autoplay every 5000ms,
 * 300ms slide, loop, centred 462px slides + 42px gap ≥768, prev/next, bullets, pause/play.
 */
const AUTOPLAY = 5000;
const SPEED = 300;
const TRAILING = 2;

function el(tag, cls, attrs = {}) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

function clone(slide) {
  const c = el('div', 'campaign-carousel__item campaign-carousel__item--clone', {
    'aria-hidden': 'true',
  });
  const src = slide.querySelector('img');
  if (src) c.append(el('img', '', { src: src.getAttribute('src'), alt: '' }));
  return c;
}

function carousel(root, track, slides, bullets, ctl) {
  const n = slides.length;
  const lead = 1;
  let i = 0;
  let timer = null;
  let running = true;
  const step = () => {
    const s = slides[0];
    return s.getBoundingClientRect().width + parseFloat(getComputedStyle(s).marginRight || 0);
  };
  const base = () => (root.clientWidth - slides[0].getBoundingClientRect().width) / 2
    - lead * step();
  const place = (idx, animate) => {
    track.style.transitionDuration = animate ? `${SPEED}ms` : '0ms';
    track.style.transform = `translateX(${base() - idx * step()}px)`;
  };
  // loop: last → first slides on to the trailing clone, then snaps back to slide 1;
  // first → last jumps to the trailing clone position first, then slides back
  const go = (next) => {
    const wrapped = next === n;
    const target = next < 0 ? n - 1 : next;
    if (next < 0) {
      place(n, false);
      track.getBoundingClientRect();
    }
    slides[i].classList.remove('is-active');
    i = wrapped ? 0 : target;
    slides[i].classList.add('is-active');
    bullets.forEach((b, bi) => {
      b.classList.toggle('is-active', bi === i);
      if (bi === i) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    });
    place(wrapped ? n : i, true);
    if (wrapped) setTimeout(() => place(0, false), SPEED);
  };
  const stop = () => {
    clearInterval(timer);
    timer = null;
  };
  const start = () => {
    stop();
    timer = setInterval(() => go(i + 1), AUTOPLAY);
    running = true;
    ctl.pause.classList.remove('is-stop');
    ctl.pause.setAttribute('aria-label', '自動再生を停止');
  };
  const restart = () => {
    if (running) start();
  };
  bullets.forEach((b, bi) => b.addEventListener('click', () => {
    go(bi);
    restart();
  }));
  ctl.prev.addEventListener('click', () => {
    go(i - 1);
    restart();
  });
  ctl.next.addEventListener('click', () => {
    go(i + 1);
    restart();
  });
  ctl.pause.addEventListener('click', () => {
    if (!running) {
      start();
      return;
    }
    stop();
    running = false;
    ctl.pause.classList.add('is-stop');
    ctl.pause.setAttribute('aria-label', '自動再生を開始');
  });
  // slide 1 at rest is placed by CSS (the block may still be hidden while its section loads)
  window.addEventListener('resize', () => place(i, false));
  // slides wholly outside the carousel window are not rendered (no clipped-away links)
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    e.target.classList.toggle('is-out', e.intersectionRatio < 0.02);
  }), { root, threshold: [0.02] });
  [...track.children].forEach((s) => io.observe(s));
  if (n > 1) start();
}

export default function decorate(block) {
  if (block.querySelector(':scope > .top-cp')) return;
  const rows = [...block.children];
  const cp = el('div', 'top-cp');
  const cpInner = el('div', 'top-cp__inner');
  const root = el('div', 'campaign-carousel');
  const track = el('div', 'campaign-carousel__inner');
  const slides = [];
  rows.forEach((row) => {
    [...row.children].forEach((cell) => {
      [...cell.children].forEach((node) => {
        const slide = el('div', 'campaign-carousel__item', { 'aria-roledescription': 'slide' });
        slide.append(node);
        slides.push(slide);
      });
    });
    row.remove();
  });
  slides.forEach((s, i) => s.setAttribute('aria-label', `${i + 1} / ${slides.length}`));
  if (slides[0]) slides[0].classList.add('is-active');
  if (slides.length > 1) track.append(clone(slides[slides.length - 1]));
  track.append(...slides);
  if (slides.length > 1) {
    for (let k = 0; k < TRAILING; k += 1) track.append(clone(slides[k % slides.length]));
  }
  const pagination = el('div', 'campaign-carousel__pagination');
  const bullets = slides.map((s, i) => {
    const b = el('button', `campaign-carousel__bullet${i ? '' : ' is-active'}`, {
      type: 'button',
      'aria-label': `Go to slide ${i + 1}`,
    });
    if (!i) b.setAttribute('aria-current', 'true');
    return b;
  });
  pagination.append(...bullets);
  const ctl = {
    prev: el('button', 'campaign-carousel__button-prev', {
      type: 'button',
      'aria-label': 'Previous slide',
    }),
    next: el('button', 'campaign-carousel__button-next', {
      type: 'button',
      'aria-label': 'Next slide',
    }),
    pause: el('button', 'campaign-carousel__button-pouse', {
      type: 'button',
      'aria-label': '自動再生を停止',
    }),
  };
  root.append(track, pagination, ctl.prev, ctl.next, ctl.pause);
  cpInner.append(root);
  cp.append(cpInner);
  block.append(cp);
  if (slides.length > 1) carousel(root, track, slides, bullets, ctl);
  root.classList.add('is-initialized');
}
