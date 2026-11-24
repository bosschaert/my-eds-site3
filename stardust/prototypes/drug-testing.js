/* DAT replica — PROGRAM archetype behaviour (drug-testing; reusable by program siblings).
   - p-faq: Elementor toggle — each question opens/closes its answer, chevron down/up.
   - p-cards mobile carousel: owl (items 1, loop, stagePadding 50, margin 25, autoplay 5000 ms, dots). */
(function () {
  document.querySelectorAll('.p-faq__q').forEach((q) => {
    q.addEventListener('click', () => {
      const open = q.getAttribute('aria-expanded') === 'true';
      q.setAttribute('aria-expanded', String(!open));
      q.nextElementSibling.hidden = open;
    });
  });

  document.querySelectorAll('.p-cards__carousel').forEach((root) => {
    const track = root.querySelector('.p-cards__track');
    const dots = [...root.querySelectorAll('.p-cards__dot')];
    const step = 285;
    const n = dots.length;
    let i = 0;
    const place = (pos, animate) => {
      track.style.transition = animate ? '' : 'none';
      track.style.transform = `translateX(${-(pos + 5) * step}px)`;
    };
    const go = (to) => {
      if (to >= n) {
        place(n, true);
        i = 0;
        setTimeout(() => place(0, false), 260);
      } else { i = to; place(i, true); }
      dots.forEach((d, k) => d.classList.toggle('is-active', k === i));
    };
    dots.forEach((d, k) => d.addEventListener('click', () => go(k)));
    const delay = Number(root.dataset.autoplay) || 5000;
    setInterval(() => { if (root.offsetParent) go(i + 1); }, delay);
  });
}());
