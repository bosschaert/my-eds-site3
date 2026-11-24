/**
 * p-tools — "Need more tools?" box: white card over a split slate/ink ground with a title,
 * one line of copy and two CTAs.
 *
 * Schema: stardust/eds-schema/drug-testing.json, section p-tools (heading, body, 2 cta).
 * Decode tier: template-slotted.
 *
 * Authoring (one cell or several rows; classified by content):
 *   - title: a heading (h2)
 *   - copy: paragraph(s)
 *   - CTA paragraphs: <strong><a></a></strong> = blue button, <em><a></a></em> = white button
 */

function el(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .p-tools-box')) return; // EW9: already decorated

  const nodes = [...block.querySelectorAll(':scope > div > div > *')];
  const title = el('p-tools-title');
  const text = el('p-tools-text');
  const actions = el('p-tools-ctas');

  nodes.forEach((n) => {
    if (/^H[1-6]$/.test(n.tagName) && !title.children.length) {
      title.append(n);
    } else if (n.tagName === 'P' && n.querySelector('a[href]')) {
      actions.append(n);
    } else {
      text.append(n);
    }
  });

  const box = el('p-tools-box');
  box.append(title, text, actions);
  block.replaceChildren(box);
}
