/**
 * Button group — the source's two-column button rows (`.section__column--2
 * .section__column--sp-single` of `section__button-wrap`s), template-slotted.
 *
 * Authored: one row; each cell is one column holding button paragraphs (a strong or
 * emphasised link). Cell nodes MOVE into `.button-group-col`. Two columns side by side
 * from 768px, stacked below. Variant `start`: a single column of left-aligned buttons
 * (a `section__button` without `aln-center`). Variant `center` (`section__button-wrap
 * aln-center` holding a lead line over its button): one centred column, 12px apart.
 */
export default function decorate(block) {
  if (block.querySelector(':scope > .button-group-col')) return;
  const cols = [];
  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => {
      const col = document.createElement('div');
      col.className = 'button-group-col';
      col.append(...cell.childNodes);
      cols.push(col);
    });
    row.remove();
  });
  block.append(...cols);
}
