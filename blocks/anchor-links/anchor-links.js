/**
 * Anchor links — the source's in-page link box (`section__list-box` holding a
 * `section__list-flex` list of `section__link-anchor` links), template-slotted.
 *
 * Authored: one cell holding a list of `#hash` links. The cell's nodes MOVE into
 * `.anchor-links-list`. A hash with no element of that id is resolved to the heading
 * (else the block title paragraph) whose text equals the link text, and that element
 * receives the id — authors cannot set ids in documents.
 */
function resolveTarget(a) {
  const id = decodeURIComponent(a.hash.slice(1));
  if (!id || document.getElementById(id)) return;
  const main = a.closest('main');
  if (!main) return;
  const text = a.textContent.trim();
  const pool = [
    ...main.querySelectorAll('h1, h2, h3, h4, h5, h6'),
    ...main.querySelectorAll('p'),
  ].filter((el) => !el.closest('.anchor-links'));
  const hit = pool.find((el) => el.textContent.trim() === text);
  if (hit) hit.id = id;
}

export default function decorate(block) {
  let list = block.querySelector(':scope > .anchor-links-list');
  if (!list) {
    list = document.createElement('div');
    list.className = 'anchor-links-list';
    [...block.children].forEach((row) => {
      [...row.children].forEach((cell) => list.append(...cell.childNodes));
      row.remove();
    });
    block.append(list);
  }
  list.querySelectorAll('a[href*="#"]').forEach((a) => {
    if (a.origin !== window.location.origin || a.pathname !== window.location.pathname) return;
    resolveTarget(a);
    a.addEventListener('click', () => resolveTarget(a));
  });
}
