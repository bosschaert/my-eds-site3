/**
 * News tabs — the home's news / notices panel (`.top-news` + `.section__tab`),
 * reconstructive.
 *
 * Authored rows, classified by content:
 *   one cell, no link      → a new tab; its `<p>` is the tab label
 *   two cells              → one topic of the current tab — cell 1 the date `<p>` (+ an
 *                            optional category `<p>`), cell 2 the link `<p>` (+ note `<p>`s)
 *   one cell with links    → the current tab's "see all" link list
 * Label nodes MOVE into a `div[role=tab]` (never a `<button>` host for authored text),
 * topic nodes into `.top-news-topics__head` / `__body`. The first tab is open.
 * Release PDFs open in a new tab, as on the source.
 */
function el(cls, attrs = {}) {
  const node = document.createElement('div');
  node.className = cls;
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

function select(tabs, bodies, index) {
  tabs.forEach((tab, i) => {
    const on = i === index;
    tab.classList.toggle('is-active', on);
    tab.firstElementChild.setAttribute('aria-selected', String(on));
    bodies[i].classList.toggle('is-show', on);
  });
}

function topic(cells) {
  const item = el('top-news-topics__item');
  const head = el('top-news-topics__head');
  const body = el('top-news-topics__body');
  const [meta, ...rest] = cells;
  [...meta.children].forEach((node, i) => {
    if (!i) {
      const date = el('top-news-topics__date');
      date.append(node);
      head.append(date);
      return;
    }
    let labels = head.querySelector('.section__list-label');
    if (!labels) {
      labels = el('section__list-label top-news-topics__list-label');
      head.append(labels);
    }
    const label = el('section__list-label-item top-news-topics__list-label-item');
    label.append(node);
    labels.append(label);
  });
  rest.forEach((cell) => body.append(...cell.children));
  body.querySelectorAll('a[href$=".pdf"]').forEach((a) => {
    a.target = '_blank';
    a.rel = 'noopener';
    a.title = 'PDFファイルを新規ウィンドウで開きます';
  });
  item.append(head, body);
  return item;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .top-news')) return;
  const rows = [...block.children];
  const news = el('top-news');
  const inner = el('top-news__inner');
  const tab = el('section__tab top-news__tab');
  const tabHead = el('section__tab-head top-news__tab-head');
  const list = el('section__tab-list top-news__tab-list', { role: 'tablist' });
  const content = el('section__tab-content top-news__tab-content');
  const tabs = [];
  const bodies = [];
  let topics = null;
  const uid = `news-tabs-${document.querySelectorAll('.news-tabs .top-news').length + 1}`;
  rows.forEach((row) => {
    const cells = [...row.children];
    const hasLink = !!row.querySelector('a[href]');
    if (cells.length === 1 && !hasLink) {
      const n = tabs.length + 1;
      const item = el('section__tab-item top-news__tab-item');
      const label = el('section__tab-item-inner top-news__tab-item-inner', {
        role: 'tab',
        tabindex: '0',
        id: `${uid}-tab-${n}`,
        'aria-controls': `${uid}-panel-${n}`,
      });
      label.append(...cells[0].children);
      item.append(label);
      list.append(item);
      const body = el('section__tab-body top-news__tab-body', {
        role: 'tabpanel',
        id: `${uid}-panel-${n}`,
        'aria-labelledby': `${uid}-tab-${n}`,
      });
      topics = el('top-news-topics');
      body.append(topics);
      content.append(body);
      tabs.push(item);
      bodies.push(body);
    } else if (bodies.length && cells.length > 1) {
      topics.append(topic(cells));
    } else if (bodies.length) {
      const others = el('top-news-others');
      cells.forEach((cell) => others.append(...cell.children));
      bodies[bodies.length - 1].append(others);
    }
    row.remove();
  });
  tabs.forEach((item, i) => {
    const label = item.firstElementChild;
    label.addEventListener('click', () => select(tabs, bodies, i));
    label.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      select(tabs, bodies, i);
    });
  });
  if (tabs.length) select(tabs, bodies, 0);
  tabHead.append(list);
  tab.append(tabHead, content);
  inner.append(tab);
  news.append(inner);
  block.append(news);
}
