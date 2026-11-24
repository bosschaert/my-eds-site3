/**
 * statband — full-bleed photo band with two display headings (big stat + side note).
 * Decode tier: template-slotted (backdrop image / headings).
 */
export default function decorate(block) {
  const bg = document.createElement('div');
  bg.className = 'statband-bg';
  const box = document.createElement('div');
  box.className = 'statband-box';
  block.querySelectorAll(':scope > div > div > *').forEach((el) => {
    if (el.matches('picture, img') || el.querySelector('picture, img')) bg.append(el);
    else {
      el.classList.add(box.children.length ? 'statband-side' : 'statband-main');
      box.append(el);
    }
  });
  block.replaceChildren(bg, box);
}
