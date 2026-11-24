/**
 * p-hero — program hero: dark band, photo left / title right, two CTAs, followed by the
 * live page's scroll CTA band (opacity 0 at rest, anchor target of the "Learn More" CTA).
 *
 * Schema: stardust/eds-schema/drug-testing.json, section p-hero (heading, body, 2 cta).
 * Decode tier: template-slotted (fixed composition; authored nodes MOVED into slots).
 *
 * Authoring (one cell or several rows, order free; classified by content):
 *   - picture: the hero photo
 *   - h1: the page title
 *   - paragraph(s): the lede
 *   - CTA paragraphs: <strong><a></a></strong> (primary); the first CTA is the one the
 *     scroll band repeats
 *
 * The scroll band is a presentational clone of the first CTA (EW4: instrumentation
 * stripped); it is inserted after the block inside the block wrapper.
 */

function el(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

function stripInstrumentation(node) {
  node.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  node.removeAttribute('data-prose-index');
  return node;
}

const isCta = (p) => !!p.querySelector('a[href]') && !p.querySelector('picture, img');

export default function decorate(block) {
  if (block.querySelector(':scope > .p-hero-grid')) return; // EW9: already decorated

  const media = block.querySelector('picture') || block.querySelector('img');
  const heading = block.querySelector('h1, h2, h3, h4, h5, h6');
  const paras = [...block.querySelectorAll('p')].filter((p) => !p.querySelector('picture, img'));
  const ctas = paras.filter(isCta);
  const ledes = paras.filter((p) => !isCta(p) && p.textContent.trim());

  const grid = el('p-hero-grid');
  const mediaBox = el('p-hero-media');
  if (media) mediaBox.append(media);
  const copy = el('p-hero-copy');
  const title = el('p-hero-title');
  if (heading) title.append(heading);
  const lede = el('p-hero-text');
  lede.append(...ledes);
  const actions = el('p-hero-ctas');
  ctas.forEach((p) => {
    const slot = el('p-hero-cta');
    slot.append(p);
    actions.append(slot);
  });
  copy.append(title, lede, actions);

  // leftovers: any other authored element (extra headings, lists) stays visible in the copy
  block.querySelectorAll(':scope > div > div > :is(h1, h2, h3, h4, h5, h6, ul, ol)').forEach((n) => {
    lede.append(n);
  });

  grid.append(mediaBox, copy);
  block.replaceChildren(grid);

  // scroll CTA band (live #scroll-to-first-section): opacity 0 at rest, 1px spacer below
  const wrapper = block.parentElement;
  if (wrapper && !wrapper.querySelector('.p-hero-band') && ctas.length) {
    const band = el('p-hero-band');
    band.id = 'scroll-to-first-section';
    const inner = el('p-hero-band-inner');
    inner.append(stripInstrumentation(ctas[0].cloneNode(true)));
    band.append(inner);
    band.setAttribute('aria-hidden', 'true');
    band.querySelectorAll('a').forEach((a) => a.setAttribute('tabindex', '-1'));
    block.after(band);
  }
}
