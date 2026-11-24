/* DAT replica — landing page behaviour (observed on live, motion/index.json):
   - product-row carousels autoplay (5000 ms; DAT iQ rows 6000 ms), slide transition 700 ms
     (desktop iQ 900 ms), infinite loop over clone slides (4 before / 4 originals / 4 after);
   - desktop text carousels: clickable pagination dots; mobile text carousels: prev/next arrows,
     pause on hover and after interaction;
   - mobile award marquee: one slide every 4000 ms, 800 ms transition, pause on hover.
   Autoplay starts on window load, as Elementor's swiper init does. */
(() => {
  const ORIGINALS = 4;

  function carousel(root) {
    const track = root.querySelector('.carousel__track');
    if (!track) return;
    const slides = [...track.children];
    const dots = [...root.querySelectorAll('.carousel__dot')];
    const delay = Number(root.dataset.autoplay) || 5000;
    const speed = Number(root.dataset.speed) || 700;
    let pos = ORIGINALS; // first original slide
    let timer = null;
    let paused = false;

    const paint = (animate) => {
      track.style.transition = animate ? `transform ${speed}ms ease` : 'none';
      track.style.transform = `translateX(${-100 * pos}%)`;
      const real = ((pos - ORIGINALS) % ORIGINALS + ORIGINALS) % ORIGINALS;
      slides.forEach((s, i) => s.classList.toggle('is-active', i === pos));
      dots.forEach((d, i) => d.classList.toggle('is-active', i === real));
    };
    const go = (next) => {
      pos = next;
      paint(true);
    };
    track.addEventListener('transitionend', (e) => {
      if (e.target !== track) return;
      if (pos >= ORIGINALS * 2) { pos -= ORIGINALS; paint(false); }
      else if (pos < ORIGINALS) { pos += ORIGINALS; paint(false); }
    });
    const tick = () => { if (!paused) go(pos + 1); schedule(); };
    const schedule = () => { clearTimeout(timer); timer = setTimeout(tick, delay); };

    dots.forEach((d, i) => d.addEventListener('click', () => { go(ORIGINALS + i); schedule(); }));
    const prev = root.querySelector('.carousel__arrow--prev');
    const next = root.querySelector('.carousel__arrow--next');
    if (prev) prev.addEventListener('click', () => { go(pos - 1); paused = true; });
    if (next) next.addEventListener('click', () => { go(pos + 1); paused = true; });
    if ('pauseHover' in root.dataset) {
      root.addEventListener('mouseenter', () => { paused = true; });
      root.addEventListener('mouseleave', () => { paused = false; });
    }
    paint(false);
    schedule();
  }

  function marquee(root) {
    const track = root.querySelector('.awards__track');
    if (!track) return;
    const n = track.children.length / 2; // 6 originals, 3 clones each side
    const pitch = 87.5;
    const delay = Number(root.dataset.autoplay) || 4000;
    const speed = Number(root.dataset.speed) || 800;
    let pos = 3;
    let paused = false;
    // live swiper re-labels the marquee slides "k / 6" once it initialises on a visible (mobile) layout
    if (root.offsetParent) {
      [...track.children].forEach((sl) => {
        const m = /^(\d+) of (\d+)$/.exec(sl.getAttribute('aria-label') || '');
        if (m) sl.setAttribute('aria-label', `${m[1]} / ${m[2]}`);
      });
    }
    const paint = (animate) => {
      track.style.transition = animate ? `transform ${speed}ms ease` : 'none';
      track.style.transform = `translateX(${-pitch * pos}px)`;
    };
    track.addEventListener('transitionend', () => {
      if (pos >= 3 + n) { pos -= n; paint(false); }
    });
    root.addEventListener('mouseenter', () => { paused = true; });
    root.addEventListener('mouseleave', () => { paused = false; });
    const tick = () => { if (!paused) { pos += 1; paint(true); } setTimeout(tick, delay); };
    paint(false);
    setTimeout(tick, delay);
  }

  const start = () => {
    document.querySelectorAll('.carousel[data-autoplay]').forEach(carousel);
    document.querySelectorAll('[data-marquee]').forEach(marquee);
  };
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
})();
