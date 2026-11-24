/**
 * p-faq — program FAQ: intro column (eyebrow + title) beside an accordion of questions.
 *
 * Schema: stardust/eds-schema/drug-testing.json, section p-faq (body eyebrow, heading,
 * repeat group of DIV.p-faq__item = question + answer).
 * Decode tier: template-slotted intro + reconstructive item list.
 *
 * Authoring (Block Collection accordion shape):
 *   - intro row (one cell): eyebrow paragraph + title heading (h2)
 *   - one row per item: question | answer (answer may hold several paragraphs or a list)
 *   Flattened fallback (all in one cell): after the title, a paragraph whose whole text is
 *   <strong> opens a question; the following nodes are its answer.
 *
 * EW7: the question paragraph is moved into a non-interactive wrapper; the whole question
 * row takes the click / keyboard handler, the chevrons are decorative.
 */

function el(className, tag = 'div') {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

const isHeading = (n) => /^H[1-6]$/.test(n.tagName);
const isBoldPara = (n) => n.tagName === 'P' && n.children.length === 1
  && n.firstElementChild.tagName === 'STRONG'
  && n.textContent.trim() === n.firstElementChild.textContent.trim();

function buildItem(questionNodes, answerNodes, index, blockId) {
  const item = el('p-faq-item');
  const q = el('p-faq-q');
  const qid = `${blockId}-q${index}`;
  const aid = `${blockId}-a${index}`;
  q.id = qid;
  q.setAttribute('role', 'button');
  q.setAttribute('tabindex', '0');
  q.setAttribute('aria-expanded', 'false');
  q.setAttribute('aria-controls', aid);
  const icon = el('p-faq-icon', 'span');
  icon.setAttribute('aria-hidden', 'true');
  icon.append(el('p-faq-closed', 'i'), el('p-faq-opened', 'i'));
  const label = el('p-faq-q-text', 'a');
  label.append(...questionNodes);
  q.append(icon, label);
  const a = el('p-faq-a');
  a.id = aid;
  a.setAttribute('role', 'region');
  a.setAttribute('aria-labelledby', qid);
  a.hidden = true;
  a.append(...answerNodes);
  const toggle = () => {
    const open = q.getAttribute('aria-expanded') === 'true';
    q.setAttribute('aria-expanded', String(!open));
    a.hidden = open;
  };
  q.addEventListener('click', toggle);
  q.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  });
  item.append(q, a);
  return item;
}

let faqCount = 0;

export default function decorate(block) {
  if (block.querySelector(':scope > .p-faq-grid')) return; // EW9: already decorated
  faqCount += 1;
  const blockId = `p-faq-${faqCount}`;

  const intro = el('p-faq-intro');
  const eyebrow = el('p-faq-eyebrow');
  const title = el('p-faq-title');
  intro.append(eyebrow, title);
  const list = el('p-faq-list');
  const pairs = [];
  const loose = [];

  [...block.children].forEach((row) => {
    const cells = [...row.children];
    if (cells.length >= 2 && cells[0].textContent.trim()) {
      pairs.push([[...cells[0].childNodes], cells.slice(1).flatMap((c) => [...c.childNodes])]);
    } else {
      cells.forEach((c) => loose.push(...c.children));
    }
  });

  // loose nodes: intro (before / including the title), then flattened question/answer runs
  let seenTitle = false;
  let current = null;
  loose.forEach((n) => {
    if (!seenTitle) {
      if (isHeading(n)) {
        title.append(n);
        seenTitle = true;
      } else {
        eyebrow.append(n);
      }
    } else if (isBoldPara(n) || isHeading(n)) {
      current = [[n], []];
      pairs.push(current);
    } else if (current) {
      current[1].push(n);
    } else {
      title.append(n);
    }
  });

  pairs.forEach(([qn, an], i) => list.append(buildItem(qn, an, i + 1, blockId)));

  const grid = el('p-faq-grid');
  grid.append(intro, list);
  block.replaceChildren(grid);
}
