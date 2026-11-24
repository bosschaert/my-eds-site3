/**
 * p-cards — "Need more fleet services?" product cards: title + subtitle, a centred row of
 * cards on desktop, an owl-style looping carousel (autoplay 5000 ms, dots) on phones.
 *
 * Schema: stardust/eds-schema/drug-testing.json, section p-cards (heading, sub heading,
 * repeat group of DIV.p-card = logo + heading + body + cta; 3 desktop + 10 carousel).
 * Decode tier: reconstructive (segmented on the card heading tag; the logo preceding a card
 * heading is buffered into that card).
 *
 * Authoring (one cell or one row per card; classified by content):
 *   - head: the title heading (h2) and a subtitle heading (h5) before the first card
 *   - per card: logo picture, card heading (h4), text paragraph(s), CTA <strong><a></a></strong>
 *
 * Desktop shows the authored cards. The phone carousel track is presentational clones of
 * them (EW4: instrumentation stripped) in owl's loop order — 5 leading, 2 trailing clones.
 * captureState restoreAtDelivery: autoplay 5000 ms loop + dots (implemented below).
 */

function el(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

function stripInstrumentation(node) {
  node.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  node.removeAttribute('data-prose-index');
  return node;
}

function collectNodes(block) {
  const out = [];
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    let kids = [...cell.children];
    if (kids.length === 1 && kids[0].tagName === 'P' && kids[0].querySelector('picture, img')) {
      kids = [...kids[0].childNodes].map((n) => {
        if (n.nodeType === 1) return n;
        // HARNESS-ONLY fallback (EW5): move a bare text node into a <p>, never copy it
        if (n.textContent.trim()) {
          const p = document.createElement('p');
          p.append(n);
          return p;
        }
        return null;
      }).filter(Boolean);
    }
    out.push(...kids);
  });
  return out;
}

const isHeading = (n) => /^H[1-6]$/.test(n.tagName);
const isMedia = (n) => n.matches('picture, img')
  || (n.tagName === 'P' && !!n.querySelector('picture, img') && !n.textContent.trim());
const isCta = (n) => n.tagName === 'P' && !!n.querySelector('a[href]') && !isMedia(n);

const PRE = 5;
const POST = 2;
const STEP = 285; // card 260 + margin 25

function carousel(cards) {
  const root = el('p-cards-carousel is-mob');
  const clip = el('p-cards-clip');
  const track = el('p-cards-track');
  const n = cards.length;
  for (let k = 0; k < n + PRE + POST; k += 1) {
    const src = cards[(((k - PRE) % n) + n) % n];
    const clone = stripInstrumentation(src.cloneNode(true));
    clone.setAttribute('aria-hidden', 'true');
    clone.querySelectorAll('a').forEach((a) => a.setAttribute('tabindex', '-1'));
    track.append(clone);
  }
  clip.append(track);
  // owl's prev/next controls exist on live but are display: none (dots only)
  const nav = el('p-cards-nav');
  nav.setAttribute('aria-hidden', 'true');
  [['p-cards-prev', '\u2039'], ['p-cards-next', '\u203a']].forEach(([cls, glyph]) => {
    const b = el(cls, 'button');
    b.type = 'button';
    b.tabIndex = -1;
    const s = document.createElement('span');
    s.textContent = glyph;
    b.append(s);
    nav.append(b);
  });
  const dotsBox = el('p-cards-dots');
  const dots = cards.map((c, k) => {
    const d = el(`p-cards-dot${k === 0 ? ' is-active' : ''}`, 'button');
    d.type = 'button';
    d.setAttribute('aria-label', `Show card ${k + 1}`);
    dotsBox.append(d);
    return d;
  });
  root.append(clip, nav, dotsBox);

  let i = 0;
  const place = (pos, animate) => {
    track.style.transition = animate ? '' : 'none';
    track.style.transform = `translateX(${-(pos + PRE) * STEP}px)`;
  };
  const go = (to) => {
    if (to >= n) {
      place(n, true);
      i = 0;
      setTimeout(() => place(0, false), 260);
    } else {
      i = to;
      place(i, true);
    }
    dots.forEach((d, k) => d.classList.toggle('is-active', k === i));
  };
  dots.forEach((d, k) => d.addEventListener('click', () => go(k)));
  setInterval(() => {
    if (root.offsetParent) go(i + 1);
  }, 5000);
  return root;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .p-cards-grid')) return; // EW9: already decorated

  const nodes = collectNodes(block);
  const headings = nodes.filter(isHeading);
  // card heading tag = the most frequent heading tag
  const freq = {};
  headings.forEach((h) => { freq[h.tagName] = (freq[h.tagName] || 0) + 1; });
  const cardTag = Object.keys(freq).sort((a, b) => freq[b] - freq[a])[0];

  const title = el('p-cards-title');
  const sub = el('p-cards-sub');
  const cards = [];
  let card = null;
  let pendingMedia = [];

  const openCard = () => {
    card = { root: el('p-card'), body: el('p-card-body'), foot: el('p-card-foot') };
    const logo = el('p-card-logo');
    logo.append(...pendingMedia);
    pendingMedia = [];
    card.logo = logo;
    card.title = el('p-card-title');
    card.text = el('p-card-text');
    card.body.append(logo, card.title, card.text);
    card.root.append(card.body, card.foot);
    cards.push(card.root);
  };

  nodes.forEach((n, idx) => {
    if (isHeading(n) && n.tagName === cardTag && headings.filter((h) => h.tagName === cardTag)
      .length > 1) {
      openCard();
      card.title.append(n);
    } else if (isMedia(n)) {
      const next = nodes.slice(idx + 1).find((x) => !isMedia(x));
      if (next && isHeading(next) && next.tagName === cardTag) pendingMedia.push(n);
      else if (card) card.logo.append(n);
      else sub.append(n);
    } else if (!card) {
      if (isHeading(n) && !title.children.length) title.append(n);
      else sub.append(n);
    } else if (isCta(n)) {
      card.foot.append(n);
    } else {
      card.text.append(n);
    }
  });

  const grid = el('p-cards-grid is-desk');
  grid.append(...cards);
  const parts = [title, sub, grid];
  if (cards.length) parts.push(carousel(cards));
  block.replaceChildren(...parts);
}
