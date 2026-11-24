/**
 * p-testimonial — program customer quote: full-bleed photo ground, centred eyebrow, a short
 * white rule, the quote and its attribution.
 *
 * Decode tier: template-slotted (picture / eyebrow / quote / cite slots; authored nodes
 * MOVED into slots). The rule is generated (presentational, aria-hidden). The live owl
 * carousel holds one slide with its nav and dots disabled — no carousel is rendered.
 *
 * Authoring (one cell or several rows; classified by content, order free):
 *   - picture: the background photo (cover)
 *   - heading (h5): the eyebrow
 *   - first paragraph after the heading: the quote; following paragraph(s): attribution
 */

function el(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

const isHeading = (n) => /^H[1-6]$/.test(n.tagName);
const isMedia = (n) => n.matches('picture, img')
  || (n.tagName === 'P' && !!n.querySelector('picture, img') && !n.textContent.trim());

export default function decorate(block) {
  if (block.querySelector(':scope > .p-testimonial-inner')) return; // EW9: already decorated

  const nodes = [...block.querySelectorAll(':scope > div > div > *')];
  const bg = el('p-testimonial-bg');
  const eyebrow = el('p-testimonial-eyebrow');
  const quote = el('p-testimonial-quote');
  const cite = el('p-testimonial-cite');

  nodes.forEach((n) => {
    if (isMedia(n)) {
      bg.append(n.querySelector('picture') || n);
    } else if (isHeading(n) && !eyebrow.children.length && !quote.children.length) {
      eyebrow.append(n);
    } else if (!quote.children.length) {
      quote.append(n);
    } else {
      cite.append(n);
    }
  });

  const rule = el('p-testimonial-rule', 'span');
  rule.setAttribute('aria-hidden', 'true');
  const inner = el('p-testimonial-inner');
  inner.append(eyebrow, rule, quote, cite);
  block.replaceChildren(bg, inner);
}
