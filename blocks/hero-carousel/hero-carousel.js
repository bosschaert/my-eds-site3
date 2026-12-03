/**
 * Hero carousel — the home key visual (`.top-keyvisual`), reconstructive per slide.
 *
 * Authored: an optional heading row (the page `<h1>`; the source home has none, so it is
 * kept for assistive tech only — `.hero-carousel-heading`, visually hidden), then one row
 * per slide — cell 1 the image, cell 2 the title `<p>` (its link is the slide target) and
 * the lead `<p>`. EW6: the title link's href is read, the anchor is
 * unwrapped (its text stays in the title `<p>`) and the whole slide becomes one link.
 * Nodes MOVE into `.top-keyvisual-image` / `.top-keyvisual__title` / `.top-keyvisual__lead`.
 * Behaviour (source Swiper 8 re-authored, prototype js/index.js): autoplay every 5000ms,
 * 500ms slide, loop, bullets, pause/play. Also owns the home's fixed blue-link layer
 * (`.top-loading`), decorative only.
 */
const AUTOPLAY = 5000;
const SPEED = 500;

function el(tag, cls, attrs = {}) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

function carousel(root, track, slides, bullets, pause) {
  const n = slides.length;
  let i = 0;
  let timer = null;
  let running = true;
  const step = () => {
    const s = slides[0];
    return s.getBoundingClientRect().width + parseFloat(getComputedStyle(s).marginRight || 0);
  };
  const place = (idx, animate) => {
    track.style.transitionDuration = animate ? `${SPEED}ms` : '0ms';
    track.style.transform = `translateX(${-idx * step()}px)`;
  };
  // loop: last → first slides on to the trailing clone, then snaps back to slide 1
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
    pause.classList.remove('is-stop');
    pause.setAttribute('aria-label', '自動再生を停止');
  };
  bullets.forEach((b, bi) => b.addEventListener('click', () => {
    go(bi);
    if (running) start();
  }));
  pause.addEventListener('click', () => {
    if (!running) {
      start();
      return;
    }
    stop();
    running = false;
    pause.classList.add('is-stop');
    pause.setAttribute('aria-label', '自動再生を開始');
  });
  window.addEventListener('resize', () => place(i, false));
  // slides wholly outside the carousel window are not rendered (no clipped-away links)
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    e.target.classList.toggle('is-out', e.intersectionRatio < 0.02);
  }), { root, threshold: [0.02] });
  [...track.children].forEach((s) => io.observe(s));
  if (n > 1) start();
}

/* EW4: the loop clone is presentational — image only, alt="", no link, no instrumentation */
function loopClone(slide) {
  const clone = el('div', 'top-keyvisual-content top-keyvisual-content--clone', {
    'aria-hidden': 'true',
  });
  const image = el('div', 'top-keyvisual-image');
  const src = slide.querySelector('img');
  if (src) {
    const img = el('img', '', { src: src.currentSrc || src.src, alt: '' });
    image.append(img);
  }
  const inner = el('div', 'top-keyvisual-content__inner');
  const box = el('div', 'top-keyvisual-content__box');
  box.append(image);
  inner.append(box);
  clone.append(inner);
  return clone;
}

function buildSlide(row, index, total) {
  const cells = [...row.children];
  const slide = el('div', 'top-keyvisual-content', {
    'aria-label': `${index + 1} / ${total}`,
    'aria-roledescription': 'slide',
  });
  const inner = el('div', 'top-keyvisual-content__inner');
  const link = el('a');
  const image = el('div', 'top-keyvisual-image');
  const info = el('div', 'top-keyvisual-info');
  const title = el('div', 'top-keyvisual__title');
  const lead = el('div', 'top-keyvisual__lead');
  const rest = [];
  cells.forEach((cell) => {
    [...cell.children].forEach((node) => {
      if (node.matches('picture, img') || node.querySelector('picture, img')) {
        image.append(node);
        return;
      }
      const a = node.querySelector('a[href]');
      if (a && !link.hasAttribute('href')) {
        link.href = a.href;
        a.replaceWith(...a.childNodes);
        title.append(node);
      } else if (!lead.children.length && title.children.length) {
        lead.append(node);
      } else if (!title.children.length) {
        title.append(node);
      } else {
        rest.push(node);
      }
    });
  });
  info.append(title, lead, ...rest);
  link.append(image, info);
  inner.append(link);
  slide.append(inner);
  return slide;
}

function blueLinkLayer() {
  const loading = el('div', 'top-loading');
  const rect1 = el('div', 'top-rect1 is-show');
  rect1.append(el('div', 'top-rect2'));
  loading.append(rect1);
  return loading;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .top-keyvisual')) return;
  const all = [...block.children];
  const heading = el('div', 'hero-carousel-heading');
  const rows = all.filter((row) => {
    const h = row.querySelector('h1, h2, h3, h4, h5, h6');
    if (!h || row.querySelector('picture, img')) return true;
    [...row.children].forEach((cell) => heading.append(...cell.children));
    row.remove();
    return false;
  });
  const kv = el('div', 'top-keyvisual');
  const kvInner = el('div', 'top-keyvisual__inner');
  const root = el('div', 'top-keyvisual-carousel');
  const track = el('div', 'top-keyvisual-carousel__inner');
  const slides = rows.map((row, i) => buildSlide(row, i, rows.length));
  rows.forEach((row) => row.remove());
  track.append(...slides);
  if (slides[0]) slides[0].classList.add('is-active');
  if (slides.length > 1) track.append(loopClone(slides[0]));

  const page = el('div', 'top-keyvisual-carousel__page');
  const pagination = el('div', 'top-keyvisual-carousel__pagination');
  const bullets = slides.map((s, i) => {
    const b = el('button', `top-keyvisual-carousel__bullet${i ? '' : ' is-active'}`, {
      type: 'button',
      'aria-label': `Go to slide ${i + 1}`,
    });
    if (!i) b.setAttribute('aria-current', 'true');
    return b;
  });
  pagination.append(...bullets);
  const pause = el('button', 'top-keyvisual-carousel__button-pouse', {
    type: 'button',
    'aria-label': '自動再生を停止',
  });
  page.append(pagination, pause);
  root.append(track, page);
  kvInner.append(root);
  kv.append(kvInner);
  block.append(heading, blueLinkLayer(), kv);
  carousel(root, track, slides, bullets, pause);
}
