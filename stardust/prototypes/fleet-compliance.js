/* DAT replica — product archetype behaviour: pricing card slider (owl on live: 3 cards at
   desktop / 1 at mobile, prev/next arrows, starts on the 2nd plan). Reusable for any [data-slider]. */
(() => {
  document.querySelectorAll('[data-slider]').forEach((root) => {
    const track = root.querySelector('.pslider__track');
    const count = track.children.length;
    let idx = Number(root.dataset.start) || 0;
    const visible = () => Number(getComputedStyle(root).getPropertyValue('--n')) || 1;
    const set = (i) => {
      idx = Math.max(0, Math.min(i, count - visible()));
      root.style.setProperty('--idx', idx);
    };
    root.querySelector('.pslider__nav--prev').addEventListener('click', () => set(idx - 1));
    root.querySelector('.pslider__nav--next').addEventListener('click', () => set(idx + 1));
    window.addEventListener('resize', () => set(idx));
    set(idx);
  });
})();

/* Resource cards — mobile owl carousel (loop: 2 clones each side, starts on the 3rd original). */
(() => {
  const root = document.querySelector('[data-rescar]');
  if (!root || !window.matchMedia('(max-width: 767px)').matches) return;
  const track = root.querySelector('.rescar__track');
  const items = [...track.children];
  items.slice(-2).reverse().forEach((li) => track.prepend(Object.assign(li.cloneNode(true), { ariaHidden: 'true' })));
  items.slice(0, 2).forEach((li) => track.append(Object.assign(li.cloneNode(true), { ariaHidden: 'true' })));
  track.style.setProperty('--rx', `${-4 * 255}px`);
})();
