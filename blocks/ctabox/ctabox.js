/**
 * ctabox — white CTA box centred on a dark band (heading, optional lede, one or two CTAs).
 * Decode tier: none — authored nodes styled in place; CTAs grouped in one row.
 * @variants gradient (slate top half / ink bottom half ground)
 */
export default function decorate(block) {
  const box = document.createElement('div');
  box.className = 'ctabox-box';
  const btns = document.createElement('div');
  btns.className = 'ctabox-btns';
  block.querySelectorAll(':scope > div > div > *').forEach((el) => {
    if (el.querySelector('strong > a, em > a, a.button')) btns.append(el);
    else box.append(el);
  });
  box.append(btns);
  block.replaceChildren(box);
}
