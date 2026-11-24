/**
 * quote — testimonial over a darkened full-bleed photo: eyebrow (with rule), quote, attribution.
 * Schema: stardust/eds-schema/fleet-compliance.json § quote. Decode tier: template-slotted.
 *
 * Authoring (classified by content): background image; h5 eyebrow; quote paragraph;
 * attribution paragraph (the last paragraph).
 */
function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

export default function decorate(block) {
  const pic = block.querySelector('picture, img');
  const heading = block.querySelector('h1, h2, h3, h4, h5, h6');
  const paras = [...block.querySelectorAll('p')]
    .filter((p) => !p.querySelector('picture, img') && p.textContent.trim());

  const bg = document.createElement('div');
  bg.className = 'quote-bg';
  if (pic) {
    const holder = pic.closest('p') || pic;
    bg.append(holder);
  }
  const inner = document.createElement('div');
  inner.className = 'quote-inner';
  if (heading) inner.append(wrapNode(heading, 'quote-eyebrow'));
  paras.forEach((p, i) => {
    const by = paras.length > 1 && i === paras.length - 1;
    inner.append(wrapNode(p, by ? 'quote-by' : 'quote-text'));
  });
  block.replaceChildren(bg, inner);
}
