/**
 * Article cards — the home's "okane academy" band (`.top-academy`), reconstructive.
 *
 * Authored: a head row (title `<p>` + intro `<p>`); one row per article — cell 1 the image,
 * cell 2 a `<p>` whose link is the article; a closing row with the "to the top" link `<p>`.
 * Rows are classified by content: image → card, link only → closing link, else → head.
 * EW6: a card's link href is read, the anchor unwrapped (its text stays in the `<p>`) and
 * the whole card becomes one link. Nodes MOVE into the slots.
 */
function el(cls, tag = 'div') {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  return node;
}

function isMedia(node) {
  return node.matches('picture, img') || !!node.querySelector('picture, img');
}

function card(row) {
  const contents = el('top-academy-article-contents');
  const link = el('top-academy-article__link', 'a');
  const image = el('top-academy-article__image');
  const body = el('top-academy-article__body');
  const text = el('top-academy-article__text');
  [...row.children].forEach((cell) => {
    [...cell.children].forEach((node) => {
      if (isMedia(node)) {
        image.append(node);
        return;
      }
      const a = node.querySelector('a[href]');
      if (a && !link.hasAttribute('href')) {
        link.href = a.href;
        a.replaceWith(...a.childNodes);
      }
      text.append(node);
    });
  });
  body.append(text);
  link.append(image, body);
  contents.append(link);
  return contents;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .top-academy')) return;
  const rows = [...block.children];
  const band = el('top-academy top-academy-fullwidth');
  const inner = el('top-academy__inner');
  const head = el('top-academy__head');
  const title = el('top-academy__title');
  const intro = el('top-academy__text');
  const body = el('top-academy__body');
  const articles = el('top-academy-article');
  const pagetop = el('top-academy-pagetop');
  rows.forEach((row) => {
    if (isMedia(row)) {
      articles.append(card(row));
    } else {
      [...row.children].forEach((cell) => {
        [...cell.children].forEach((node) => {
          const linkOnly = node.querySelector('a[href]')
            && node.textContent.trim() === node.querySelector('a').textContent.trim();
          if (linkOnly) pagetop.append(node);
          else if (!title.children.length) title.append(node);
          else intro.append(node);
        });
      });
    }
    row.remove();
  });
  head.append(title, intro);
  body.append(articles, pagetop);
  inner.append(head, body);
  band.append(inner);
  block.append(band);
}
