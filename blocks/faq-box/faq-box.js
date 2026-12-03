/**
 * FAQ box — the source's `.faq` panels (grey box, FAQ icon title, question cards),
 * reconstructive: one panel per row.
 *
 * Authored: one row per panel — cell 1 the panel title, cell 2 the questions (a list of
 * links; any other content is kept, in order). Title nodes MOVE into `.faq-box-title`,
 * question nodes into `.faq-box-content`. The FAQ icon is decorative (CSS).
 */
export default function decorate(block) {
  if (block.querySelector(':scope > .faq-box-item')) return;
  [...block.children].forEach((row) => {
    const [titleCell, ...rest] = row.children;
    const item = document.createElement('div');
    item.className = 'faq-box-item';
    const inner = document.createElement('div');
    inner.className = 'faq-box-inner';
    const title = document.createElement('div');
    title.className = 'faq-box-title';
    if (titleCell) title.append(...titleCell.childNodes);
    const content = document.createElement('div');
    content.className = 'faq-box-content';
    rest.forEach((cell) => content.append(...cell.childNodes));
    inner.append(title);
    if (content.childNodes.length) inner.append(content);
    item.append(inner);
    row.replaceWith(item);
  });
}
