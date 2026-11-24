/**
 * intro — centred blue headline + lede. Schema: stardust/eds-schema/index.json § intro.
 * Decode tier: template-slotted. Authoring: one cell — heading (h2) + paragraph(s).
 */

export default function decorate(block) {
  const inner = document.createElement('div');
  inner.className = 'intro-inner';
  const nodes = [...block.querySelectorAll(':scope > div > div > *')];
  nodes.forEach((el) => {
    const w = document.createElement('div');
    w.className = /^H[1-6]$/.test(el.tagName) ? 'intro-title' : 'intro-text';
    w.append(el);
    inner.append(w);
  });
  block.replaceChildren(inner);
}
