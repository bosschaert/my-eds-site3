/**
 * p-band — program statement band: one large heading on the dark ground; the plain words
 * are white, the italicised (<em>) runs are painted brand blue, upright.
 *
 * Decode tier: template-slotted (one heading slot; authored node MOVED, never copied).
 *
 * Authoring (one cell): a heading (h2) — italicise the runs painted blue.
 *
 * @variants block class: desk-only (the band is not shown below 768px, like the source)
 */

export default function decorate(block) {
  if (block.querySelector(':scope > .p-band-title')) return; // EW9: already decorated
  const title = document.createElement('div');
  title.className = 'p-band-title';
  const nodes = [...block.querySelectorAll(':scope > div > div')]
    .flatMap((cell) => [...cell.childNodes]);
  title.append(...nodes);
  block.replaceChildren(title);
}
