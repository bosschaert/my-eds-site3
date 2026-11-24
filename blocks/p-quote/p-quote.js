/**
 * p-quote — program pricing band: gradient bar over a dark ground, centred card with an
 * eyebrow, a title, one line of copy and one CTA.
 *
 * Schema: stardust/eds-schema/drug-testing.json, section p-quote (eyebrow heading, heading,
 * body, cta).
 * Decode tier: template-slotted.
 *
 * Authoring (one cell or several rows; classified by content):
 *   - eyebrow: a small heading (h5/h6) or a paragraph placed before the title
 *   - title: the highest-level heading (h2)
 *   - copy: paragraph(s) after the title
 *   - CTA paragraph: <strong><a></a></strong>
 */

function el(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

const isHeading = (n) => /^H[1-6]$/.test(n.tagName);
const level = (n) => Number(n.tagName.slice(1));

export default function decorate(block) {
  if (block.querySelector(':scope > .p-quote-card')) return; // EW9: already decorated

  const nodes = [...block.querySelectorAll(':scope > div > div > *')];
  const headings = nodes.filter(isHeading);
  const top = Math.min(...headings.map(level));
  const titleNode = headings.find((h) => level(h) === top);

  const eyebrow = el('p-quote-eyebrow');
  const title = el('p-quote-title');
  const text = el('p-quote-text');
  const actions = el('p-quote-cta');
  let seenTitle = false;

  nodes.forEach((n) => {
    if (n === titleNode) {
      title.append(n);
      seenTitle = true;
    } else if (n.tagName === 'P' && n.querySelector('a[href]')) {
      actions.append(n);
    } else if (!seenTitle) {
      eyebrow.append(n);
    } else {
      text.append(n);
    }
  });

  const card = el('p-quote-card');
  card.append(eyebrow, title, text, actions);
  block.replaceChildren(el('p-quote-bar'), card);
}
