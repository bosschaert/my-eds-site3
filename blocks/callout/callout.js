/**
 * Callout — the source's gradient text panel. Pure CSS presentation: the authored
 * paragraph stays where it is (no DOM changes).
 * @param {Element} block The block element
 */
export default function decorate(block) {
  block.dataset.decorated = 'true';
}
