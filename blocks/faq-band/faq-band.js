/**
 * FAQ band — the source's fixed `.floating-conversion` bar (pale-blue band pinned to the
 * viewport bottom holding the FAQ button), template-slotted.
 *
 * Authored: one cell holding the button link(s) as paragraphs. The cell's nodes MOVE
 * into `.faq-band-inner`. Variant `reserve`: the high-priority (red) button.
 */
export default function decorate(block) {
  if (block.querySelector(':scope > .faq-band-inner')) return;
  const inner = document.createElement('div');
  inner.className = 'faq-band-inner';
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => inner.append(...cell.childNodes));
    row.remove();
  });
  block.append(inner);
}
