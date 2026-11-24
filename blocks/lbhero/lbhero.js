/**
 * lbhero — centred product hero on a full-bleed photo (load-boards top band).
 * Decode tier: template-slotted (backdrop / copy).
 *
 * Authoring: first row = backdrop images (desktop, then phone rendition);
 * second row = h1, tagline paragraph, CTA (bold link), linked scroll-down arrow image.
 */
export default function decorate(block) {
  const rows = [...block.children];
  const bg = document.createElement('div');
  bg.className = 'lbhero-bg';
  const copy = document.createElement('div');
  copy.className = 'lbhero-copy';
  rows.forEach((row, i) => {
    const kids = [...row.querySelectorAll(':scope > div > *')];
    if (i === 0 && !row.querySelector('h1, h2')) {
      row.querySelectorAll('picture, img').forEach((pic, n) => {
        const top = pic.closest('picture') || pic;
        top.classList.add(n === 0 ? 'lbhero-desk' : 'lbhero-mob');
        bg.append(top);
      });
    } else {
      kids.forEach((el) => {
        if (el.querySelector('a picture, a img')) el.classList.add('lbhero-down');
        else if (el.matches('p') && !el.querySelector('a')) el.classList.add('lbhero-tag');
        copy.append(el);
      });
    }
  });
  block.replaceChildren(bg, copy);
}
