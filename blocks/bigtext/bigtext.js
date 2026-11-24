/**
 * bigtext — oversized statement: a display heading over a large lede (emphasis = blue run).
 * Decode tier: none — the authored h2 + paragraph are styled in place.
 */
export default function decorate(block) {
  const inner = document.createElement('div');
  inner.className = 'bigtext-inner';
  inner.append(...block.querySelectorAll(':scope > div > div > *'));
  block.replaceChildren(inner);
}
