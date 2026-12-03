/**
 * Category cards — the source's icon-headed category groups on the help hub
 * (`h2.section__heading-icon` + `ul.product.product-list` of link cards), reconstructive.
 *
 * Authored: a heading row (an `h2` with a leading icon image), then one row per card —
 * cell 1 the title link, cell 2 (optional) the description. Rows are classified by
 * content, never by index: a row holding a heading becomes the group head, a row holding
 * a link becomes a card, anything else is kept in the card before it (or the head).
 * The heading MOVES into `.category-cards-head`; per card the link is read for its href
 * and unwrapped (EW6, the whole card is the link), the title paragraph MOVES into
 * `.category-cards-title` and the description nodes into `.category-cards-text`.
 */
function unwrapLink(a) {
  const { href } = a;
  a.replaceWith(...a.childNodes);
  return href;
}

function buildCard(row, list) {
  const link = row.querySelector('a[href]');
  const titleEl = link.closest('p, h3, h4, h5, h6') || link;
  const li = document.createElement('li');
  li.className = 'category-cards-item';
  const card = document.createElement('a');
  card.className = 'category-cards-link';
  const guide = document.createElement('div');
  guide.className = 'category-cards-guide';
  const title = document.createElement('div');
  title.className = 'category-cards-title';
  const text = document.createElement('div');
  text.className = 'category-cards-text';
  card.href = unwrapLink(link);
  title.append(titleEl);
  [...row.children].forEach((cell) => text.append(...cell.childNodes));
  guide.append(title);
  if (text.textContent.trim() || text.querySelector('img, picture')) guide.append(text);
  card.append(guide);
  li.append(card);
  list.append(li);
  return text;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .category-cards-list')) return;
  const head = document.createElement('div');
  head.className = 'category-cards-head';
  const list = document.createElement('ul');
  list.className = 'category-cards-list';
  let last = head;
  [...block.children].forEach((row) => {
    if (row.querySelector('h1, h2, h3, h4, h5, h6') && !row.querySelector('a[href]')) {
      [...row.children].forEach((cell) => head.append(...cell.childNodes));
      last = head;
    } else if (row.querySelector('a[href]')) {
      last = buildCard(row, list);
    } else {
      [...row.children].forEach((cell) => last.append(...cell.childNodes));
      if (last.classList.contains('category-cards-text') && !last.parentElement) {
        list.lastElementChild?.querySelector('.category-cards-guide')?.append(last);
      }
    }
    row.remove();
  });
  if (head.childNodes.length) block.append(head);
  block.append(list);
}
