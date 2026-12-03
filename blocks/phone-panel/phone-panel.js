/**
 * Phone panel — the source's `.contact-block` (call-centre title, tel boxes, an optional
 * info box, supplementary notes), reconstructive: rows are classified by content.
 *
 * Authored rows (any order after the title; any may be omitted):
 *   title       — the first row when it holds neither a link nor a list
 *   tel box     — a row holding a `tel:` link and no list (number, then sub-text);
 *                 consecutive tel rows share one column. A leading paragraph without a
 *                 link is the box title; a second cell holds plain text paragraphs
 *   supplement  — a row that opens with a list (notes, links)
 *   info box    — any other row (a lead paragraph, then a list included): its first
 *                 paragraph is the box title, the rest the body; consecutive info rows
 *                 share one box
 * Every cell's nodes MOVE into the matching slot; nothing is dropped.
 */
function el(tag, cls) {
  const node = document.createElement(tag);
  node.className = cls;
  return node;
}

function kindOf(cell, index) {
  const hasList = cell.querySelector('ul, ol');
  if (index === 0 && !hasList && !cell.querySelector('a')) return 'title';
  const first = cell.querySelector(':scope > div > *');
  if (hasList && (!first || first.matches('ul, ol, .notes'))) return 'supplement';
  if (!hasList && cell.querySelector('a[href^="tel:"]')) return 'tel';
  return 'info';
}

export default function decorate(block) {
  if (block.querySelector(':scope > .phone-panel-title, :scope > .phone-panel-column')) return;
  const rows = [...block.children];
  const parts = [];
  let telColumn = null;
  let infoBox = null;
  rows.forEach((row, i) => {
    const cells = [...row.children];
    const kind = kindOf(row, i);
    const nodes = cells.flatMap((cell) => [...cell.childNodes]);
    if (kind === 'title') {
      const title = el('div', 'phone-panel-title');
      title.append(...nodes);
      parts.push(title);
      telColumn = null;
      infoBox = null;
    } else if (kind === 'tel') {
      if (!telColumn) {
        telColumn = el('div', 'phone-panel-column');
        parts.push(telColumn);
      }
      infoBox = null;
      const box = el('div', 'phone-panel-box');
      const content = el('div', 'phone-panel-box-content');
      const [mainCell, textCell] = cells;
      const lead = mainCell && mainCell.firstElementChild;
      if (lead && lead.nextElementSibling && !lead.querySelector('a')) {
        const head = el('div', 'phone-panel-box-title');
        head.append(lead);
        content.append(head);
      }
      if (mainCell) content.append(...mainCell.childNodes);
      if (textCell) {
        const text = el('div', 'phone-panel-box-text');
        text.append(...textCell.childNodes);
        content.append(text);
      }
      cells.slice(2).forEach((cell) => content.append(...cell.childNodes));
      box.append(content);
      telColumn.append(box);
    } else if (kind === 'info') {
      const column = el('div', 'phone-panel-column');
      const box = infoBox || el('div', 'phone-panel-box phone-panel-box-info');
      const content = el('div', 'phone-panel-box-content');
      const elements = nodes.filter((n) => n.nodeType === Node.ELEMENT_NODE);
      const head = el('div', 'phone-panel-box-title');
      if (elements.length > 1) head.append(elements[0]);
      const inner = el('div', 'phone-panel-box-inner prose');
      inner.append(...nodes.filter((n) => n !== elements[0] || elements.length === 1));
      if (head.childNodes.length) content.append(head);
      content.append(inner);
      box.append(content);
      if (!infoBox) {
        column.append(box);
        parts.push(column);
        infoBox = box;
      }
      telColumn = null;
    } else {
      const supplement = el('div', 'phone-panel-supplement prose');
      supplement.append(...nodes);
      parts.push(supplement);
      telColumn = null;
      infoBox = null;
    }
    row.remove();
  });
  block.append(...parts);
}
