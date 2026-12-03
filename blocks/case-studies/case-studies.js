/**
 * Case studies — the source's consultation cases: one composite image on PC
 * (`.aln-center.pc-only > img.actual-img`); below 768px one image per case, each followed by
 * a closed "proposal" accordion (`dl.section__accordion.sp-only`). Reconstructive.
 *
 * Authored: a row holding only an image is the PC composite (`.case-studies-pc`); every
 * other row is one case — cell 1 the phone image, cell 2 the accordion title, cell 3 the
 * accordion body (any default content). Nodes MOVE into `.case-studies-image`,
 * `.case-studies-switch` (a `div[role=button]`) and `.case-studies-body-inner.prose`.
 * Behaviour: click / Enter / Space toggles `.is-active` on the head and `.is-open` on
 * the body.
 */
function el(cls) {
  const node = document.createElement('div');
  node.className = cls;
  return node;
}

function toggle(head, body, sw) {
  const open = !head.classList.contains('is-active');
  head.classList.toggle('is-active', open);
  body.classList.toggle('is-open', open);
  sw.setAttribute('aria-expanded', String(open));
}

function buildCase(cells, index, blockId) {
  const item = el('case-studies-item');
  const image = el('case-studies-image');
  const head = el('case-studies-head');
  const sw = el('case-studies-switch');
  const icon = document.createElement('span');
  icon.className = 'case-studies-icon';
  const body = el('case-studies-body');
  const inner = el('case-studies-body-inner prose');
  body.id = `${blockId}-${index}`;
  sw.setAttribute('role', 'button');
  sw.setAttribute('tabindex', '0');
  sw.setAttribute('aria-expanded', 'false');
  sw.setAttribute('aria-controls', body.id);

  const [imageCell, ...rest] = cells;
  if (imageCell) image.append(...imageCell.childNodes);
  const [titleCell, ...bodyCells] = rest;
  if (titleCell) sw.append(...titleCell.childNodes);
  bodyCells.forEach((cell) => inner.append(...cell.childNodes));

  head.append(sw, icon);
  body.append(inner);
  item.append(image);
  if (sw.childNodes.length || inner.childNodes.length) {
    const acc = el('case-studies-accordion');
    acc.append(head, body);
    item.append(acc);
    sw.addEventListener('click', () => toggle(head, body, sw));
    sw.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      toggle(head, body, sw);
    });
  }
  return item;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .case-studies-list')) return;
  const pc = el('case-studies-pc');
  const list = el('case-studies-list');
  const blockId = block.id || 'case-studies';
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const imageOnly = cells.length === 1 && cells[0].querySelector('picture, img')
      && !cells[0].textContent.trim();
    if (imageOnly && !pc.childNodes.length) {
      pc.append(...cells[0].childNodes);
    } else {
      list.append(buildCase(cells, list.children.length, blockId));
    }
    row.remove();
  });
  if (pc.childNodes.length) block.append(pc);
  block.append(list);
}
