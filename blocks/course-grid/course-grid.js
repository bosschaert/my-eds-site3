/**
 * course-grid — DAT University "Courses" label (gradient rule) over a grid of dark course cards
 * (image, title, teaser, GET STARTED button). 1 column on phones, 3 from 767px.
 * Schema: stardust/eds-schema/university.json § course-grid.
 * Decode tier: template-slotted head, reconstructive cards. Nodes are classified by content
 * across all rows: cards are segmented on the most frequent heading tag (h3 as authored); an
 * image is buffered and opens the next card; a heading of another level before the first card
 * is the grid title; a CTA paragraph (bold/italic link or decorated button) is the card CTA;
 * any other paragraph is the card teaser (or head copy before the first card).
 * Authored nodes are moved (EW1); decorate() is re-entrant (EW9).
 */

function cellChildren(cell) {
  const kids = [...cell.children];
  if (kids.length === 1 && kids[0].tagName === 'P'
    && kids[0].firstElementChild?.tagName === 'PICTURE'
    && kids[0].querySelector(':scope > :is(h1, h2, h3, h4, h5, h6, p, ul, ol)')) {
    const wrapper = kids[0];
    const pic = document.createElement('p');
    pic.append(wrapper.firstElementChild);
    wrapper.before(pic);
    const rest = [...wrapper.children];
    wrapper.replaceWith(...rest);
    return [pic, ...rest];
  }
  return kids;
}

function el(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

const isHeading = (n) => /^H[1-6]$/.test(n.tagName);
const isMedia = (n) => n.matches('picture, img') || !!n.querySelector('picture, img');
const isCta = (n) => n.matches('.button-wrapper')
  || !!n.querySelector('a.button, strong > a, em > a');

function newCard() {
  const card = el('course-card', 'li');
  const img = el('course-card-img');
  const body = el('course-card-body');
  const text = el('course-card-text');
  const head = el('course-card-head');
  const desc = el('course-card-desc');
  const cta = el('course-card-cta');
  text.append(head, desc);
  body.append(text, cta);
  card.append(img, body);
  return {
    card, img, head, desc, cta,
  };
}

function finishCard(c) {
  [c.img, c.desc, c.cta].forEach((slot) => {
    if (!slot.children.length) slot.remove();
  });
}

export default function decorate(block) {
  if (block.querySelector(':scope > .course-grid-list')) return;
  const nodes = [];
  block.querySelectorAll(':scope > div').forEach((row) => {
    row.querySelectorAll(':scope > div').forEach((cell) => nodes.push(...cellChildren(cell)));
  });

  const counts = {};
  nodes.filter(isHeading).forEach((n) => { counts[n.tagName] = (counts[n.tagName] || 0) + 1; });
  const cardTag = Object.keys(counts).sort((a, b) => counts[b] - counts[a]
    || b.localeCompare(a))[0];

  const title = el('course-grid-title');
  const list = el('course-grid-list', 'ul');
  const cards = [];
  let current = null;
  let media = [];

  const open = () => {
    current = newCard();
    current.img.append(...media);
    media = [];
    cards.push(current);
    list.append(current.card);
  };

  nodes.forEach((n) => {
    if (isMedia(n) && !isHeading(n)) {
      media.push(n);
    } else if (isHeading(n) && n.tagName === cardTag) {
      open();
      current.head.append(n);
    } else if (media.length) {
      // content after a buffered image without a card heading still opens a card
      open();
      (isCta(n) ? current.cta : current.desc).append(n);
    } else if (!current) {
      title.append(n);
    } else if (isCta(n)) {
      current.cta.append(n);
    } else {
      current.desc.append(n);
    }
  });
  if (media.length) {
    if (current) current.img.append(...media);
    else title.append(...media);
  }
  cards.forEach(finishCard);

  block.replaceChildren(...(title.children.length ? [title] : []), list);
}
