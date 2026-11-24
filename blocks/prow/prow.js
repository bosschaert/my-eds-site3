/**
 * prow — product row: black logo tile + autoplaying image carousel + text carousel.
 * Schema: stardust/eds-schema/index.json § prow (the prototype's is-desk / is-mob twins are ONE
 * authored block; the layout switches in CSS). Decode tier: template-slotted tile,
 * reconstructive slides.
 *
 * Authoring rows:
 *   1. tile: logo image, title (h3; a link inside it = the tile's cover target, else the CTA's),
 *      <strong> link CTA
 *   2..N. one row per slide: image for 768px and up | image for phones (the source serves a
 *      different crop on phones; one image serves both) | heading paragraph, text paragraph,
 *      <em><strong> link CTA (the slide image links to the same URL)
 * @variants block class: lead | reverse (default none) — lead = first row of the stack (top
 *   padding), reverse = text left / tile right (DAT iQ row; 6000 ms autoplay, 900 ms desktop
 *   transition)
 *
 * @ew-exempt <span> tile cover-link label — derived (EW5 b): a screen-reader copy of the title.
 *
 * Behaviour (live swiper, replica motion/index.json): autoplay 5000 ms (reverse 6000 ms), slide
 * transition 700 ms (reverse desktop 900 ms), infinite loop over presentational clone slides
 * (EW4: stripped, aria-hidden, inert); desktop dots are clickable; phone text carousel has
 * prev/next arrows, pauses on hover and after an arrow press.
 */

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

function stripInstrumentation(el) {
  el.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  el.removeAttribute('data-prose-index');
  el.removeAttribute('data-image-index');
  return el;
}

const mediaIn = (el) => [...el.querySelectorAll('picture, img')]
  .filter((m) => !(m.tagName === 'IMG' && m.closest('picture')));
const isMedia = (el) => el.matches('picture, img') || !!el.querySelector('picture, img');
const DESKTOP = window.matchMedia('(min-width: 768px)');

function buildTile(row) {
  const tile = document.createElement('div');
  tile.className = 'prow-tile';
  const nodes = [...row.querySelectorAll(':scope > div > *')];
  let href = null;
  let title = null;
  let coverHref = null;
  const parts = [];
  nodes.forEach((el) => {
    const link = el.matches('a') ? el : el.querySelector('a');
    if (isMedia(el)) parts.push(wrapNode(el, 'prow-logo'));
    else if (/^H[1-6]$/.test(el.tagName)) {
      title = title || el;
      // the title's link is the tile's cover target, kept as captured (may differ from the CTA)
      const tl = el.querySelector('a');
      if (tl) {
        coverHref = coverHref || tl.getAttribute('href');
        tl.replaceWith(...tl.childNodes);
      }
      parts.push(wrapNode(el, 'prow-title'));
    } else if (link) {
      href = href || link.getAttribute('href');
      parts.push(wrapNode(el, 'prow-cta'));
    } else parts.push(wrapNode(el, 'prow-tile-text'));
  });
  href = coverHref || href;
  if (href) {
    // whole-tile cover link (source: elementor link overlay); its screen-reader label is
    // DERIVED from the authored title (read-only copy, the h3 stays the editable node)
    const cover = document.createElement('a');
    cover.className = 'prow-cover';
    cover.href = href;
    if (title) {
      const sr = document.createElement('span');
      sr.className = 'visually-hidden';
      sr.textContent = title.textContent;
      cover.append(sr);
    } else cover.setAttribute('aria-hidden', 'true');
    tile.append(cover);
  }
  tile.append(...parts);
  return tile;
}

function buildSlides(rows) {
  const media = [];
  const texts = [];
  rows.forEach((row) => {
    const cells = [...row.children];
    const imgSlide = document.createElement('div');
    imgSlide.className = 'carousel-slide';
    const textSlide = document.createElement('div');
    textSlide.className = 'carousel-slide';
    const body = document.createElement('div');
    body.className = 'prow-slide';
    let href = null;
    const pics = [];
    cells.forEach((cell) => {
      [...cell.children].forEach((el) => {
        const link = el.matches('a') ? el : el.querySelector('a');
        if (isMedia(el)) pics.push(...mediaIn(el).map((m) => m.closest('p') || m));
        else if (link) {
          href = href || link.getAttribute('href');
          body.append(wrapNode(el, 'prow-slide-cta'));
        } else if (!body.querySelector('.prow-slide-heading')) {
          body.append(wrapNode(el, 'prow-slide-heading'));
        } else body.append(wrapNode(el, 'prow-slide-text'));
      });
    });
    pics.forEach((p, i) => {
      let cls = 'prow-img';
      if (pics.length > 1) cls += i === 0 ? ' prow-img-desk' : ' prow-img-mob';
      imgSlide.append(wrapNode(p, cls));
    });
    if (href) {
      const a = document.createElement('a');
      a.className = 'prow-img-link';
      a.href = href;
      a.tabIndex = -1;
      a.setAttribute('aria-hidden', 'true');
      imgSlide.append(a);
    }
    textSlide.append(body);
    media.push(imgSlide);
    texts.push(textSlide);
  });
  return { media, texts };
}

function carousel(root, originals, {
  delay, speed, dots, arrows,
}) {
  const n = originals.length;
  const clip = document.createElement('div');
  clip.className = 'carousel-clip';
  clip.setAttribute('role', 'region');
  clip.setAttribute('aria-roledescription', 'carousel');
  clip.setAttribute('aria-label', 'Slides');
  const track = document.createElement('div');
  track.className = 'carousel-track';
  const clone = (s) => {
    const c = stripInstrumentation(s.cloneNode(true));
    c.classList.add('is-clone');
    c.setAttribute('aria-hidden', 'true');
    c.inert = true;
    return c;
  };
  originals.forEach((s, i) => {
    s.setAttribute('role', 'group');
    s.setAttribute('aria-roledescription', 'slide');
    s.setAttribute('aria-label', `${i + 1} / ${n}`);
  });
  track.append(...originals.map(clone), ...originals, ...originals.map(clone));
  clip.append(track);
  root.append(clip);
  if (n < 2) return;

  const slides = [...track.children];
  const dotEls = [];
  if (arrows) {
    ['prev', 'next'].forEach((dir) => {
      const b = document.createElement('div');
      b.className = `carousel-arrow carousel-arrow-${dir}`;
      b.tabIndex = 0;
      b.setAttribute('role', 'button');
      b.setAttribute('aria-label', dir === 'prev' ? 'Previous slide' : 'Next slide');
      root.append(b);
    });
  }
  if (dots) {
    const wrap = document.createElement('div');
    wrap.className = 'carousel-dots';
    originals.forEach((s, i) => {
      const d = document.createElement('span');
      d.className = 'carousel-dot';
      d.tabIndex = 0;
      d.setAttribute('role', 'button');
      d.setAttribute('aria-label', `Go to slide ${i + 1}`);
      wrap.append(d);
      dotEls.push(d);
    });
    root.append(wrap);
  }

  let pos = n;
  let timer = null;
  let paused = false;
  const paint = (animate) => {
    const ms = typeof speed === 'function' ? speed() : speed;
    track.style.transition = animate ? `transform ${ms}ms ease` : 'none';
    track.style.transform = `translateX(${-100 * pos}%)`;
    const real = (((pos - n) % n) + n) % n;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === pos));
    dotEls.forEach((d, i) => d.classList.toggle('is-active', i === real));
  };
  const go = (next) => {
    pos = next;
    paint(true);
  };
  track.addEventListener('transitionend', (e) => {
    if (e.target !== track) return;
    if (pos >= n * 2) {
      pos -= n;
      paint(false);
    } else if (pos < n) {
      pos += n;
      paint(false);
    }
  });
  let schedule;
  const tick = () => {
    if (!paused) go(pos + 1);
    schedule();
  };
  schedule = () => {
    clearTimeout(timer);
    timer = setTimeout(tick, delay);
  };
  dotEls.forEach((d, i) => {
    const jump = () => {
      go(n + i);
      schedule();
    };
    d.addEventListener('click', jump);
    d.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        jump();
      }
    });
  });
  root.querySelectorAll('.carousel-arrow').forEach((b) => {
    const step = b.classList.contains('carousel-arrow-prev') ? -1 : 1;
    const press = () => {
      go(pos + step);
      paused = true;
    };
    b.addEventListener('click', press);
    b.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        press();
      }
    });
  });
  if (arrows) {
    root.addEventListener('mouseenter', () => {
      if (!DESKTOP.matches) paused = true;
    });
    root.addEventListener('mouseleave', () => {
      if (!DESKTOP.matches) paused = false;
    });
  }
  paint(false);
  const start = () => schedule();
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
}

export default function decorate(block) {
  const rows = [...block.children];
  const tileRow = rows.find((r) => r.querySelector('h1, h2, h3, h4, h5, h6'));
  const slideRows = rows.filter((r) => r !== tileRow);
  const reverse = block.classList.contains('reverse');
  const delay = reverse ? 6000 : 5000;
  const speed = () => (reverse && DESKTOP.matches ? 900 : 700);

  const grid = document.createElement('div');
  grid.className = 'prow-grid';
  if (tileRow) grid.append(buildTile(tileRow));
  const { media, texts } = buildSlides(slideRows);
  const mediaRoot = document.createElement('div');
  mediaRoot.className = 'prow-media carousel';
  const textRoot = document.createElement('div');
  textRoot.className = 'prow-text carousel';
  grid.append(mediaRoot, textRoot);
  block.replaceChildren(grid);
  carousel(mediaRoot, media, { delay, speed });
  carousel(textRoot, texts, {
    delay, speed, dots: true, arrows: true,
  });
}
