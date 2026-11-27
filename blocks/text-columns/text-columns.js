/**
 * text-columns — the source's text module (.module.p-y-0 > .container >
 * [.module-header] > .module-content > .text.-columns): a section heading
 * above a prose body (paragraphs, lists, CTA paragraphs). Variant
 * `advantages` paints the body as the grey "Ihre Vorteile" box with
 * plus-circle bullets and keeps its heading inside the box.
 *
 * Decode tier: template-slotted (stardust/eds-schema/de.json, sections 2 + 6).
 * Authoring (any row/cell shape; classified by content, never by index):
 *   - the FIRST h1/h2 (default variant) → module header
 *   - everything else (h3–h6, p, ul, ol, CTA p) → body, in authored order
 *
 * @variants block class: advantages (default plain) — grey box, heading in
 *   the box, plus-circle bullets; the look lives in text-columns.css (#134)
 */

function collect(block) {
  const out = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    out.push(...cell.children);
  });
  return out;
}

export default function decorate(block) {
  const nodes = collect(block);
  const advantages = block.classList.contains('advantages');
  const container = document.createElement('div');
  container.className = 'text-columns-container';

  const head = advantages ? null : nodes.find((n) => n.matches('h1, h2'));
  // program pages: an h3 directly after the heading is its subheading and
  // sits in the module header too (source .module-header > h1 + h3)
  const next = head && head.nextElementSibling;
  const sub = next && next.matches('h3') ? next : null;
  if (head) {
    const header = document.createElement('div');
    header.className = 'module-header';
    header.append(head);
    if (sub) header.append(sub);
    container.append(header);
  }

  const content = document.createElement('div');
  content.className = 'module-content';
  const text = document.createElement('div');
  text.className = 'text';
  nodes.filter((n) => n !== head && n !== sub).forEach((n) => text.append(n));
  content.append(text);
  container.append(content);

  block.replaceChildren(container);
}
