/**
 * qband — contact band: two centred display headings, the second holding phone / form links.
 * Decode tier: none — the authored headings are styled in place.
 */
export default function decorate(block) {
  const inner = document.createElement('div');
  inner.className = 'qband-inner';
  inner.append(...block.querySelectorAll(':scope > div > div > *'));
  block.replaceChildren(inner);
}
