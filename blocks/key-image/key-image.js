/**
 * Key image — the source's centred actual-size image (`.aln-center > img.actual-img`),
 * template-slotted.
 *
 * Authored: one row; cell 1 the image, an optional cell 2 the phone rendition the
 * source swaps in below 768px (`js-img-switch`: key_pc → key_sp). Cell nodes MOVE into
 * `.key-image-pc` / `.key-image-sp`; CSS shows one per breakpoint.
 * Variant `inline` (a full-width `section__image-box` inside the flow): the regular
 * 16/24px rhythm instead of the key-visual gap.
 */
export default function decorate(block) {
  if (block.querySelector(':scope > .key-image-pc')) return;
  const cells = [...block.children].flatMap((row) => [...row.children]);
  const slots = cells.map((cell, i) => {
    const slot = document.createElement('div');
    slot.className = i === 0 ? 'key-image-pc' : 'key-image-sp';
    slot.append(...cell.childNodes);
    return slot;
  });
  [...block.children].forEach((row) => row.remove());
  if (slots.length > 1) block.classList.add('has-sp');
  block.append(...slots);
}
