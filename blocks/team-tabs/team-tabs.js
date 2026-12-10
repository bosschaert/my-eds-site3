/**
 * Team tabs — reconstructive. One authored row per tab: the first cell is the tab
 * label, every further cell is one team card (portrait, h4 name, p bio). Cells are
 * MOVED into the source DOM (tab bar + one panel per tab); a click on a tab
 * activates its tab and panel, as the source script does.
 * @param {Element} block The block element
 */

function activate(tabs, panels, idx) {
  tabs.forEach((tab, i) => {
    tab.classList.toggle('active', i === idx);
    tab.setAttribute('aria-pressed', i === idx ? 'true' : 'false');
  });
  panels.forEach((panel, i) => {
    panel.classList.toggle('active', i === idx);
    panel.hidden = i !== idx;
  });
}

/**
 * Lifts a picture out of a paragraph that holds nothing else, so the portrait is
 * a direct child of the card like the source <img>.
 * @param {Element} cell The card cell
 */
function liftPictures(cell) {
  cell.querySelectorAll('p').forEach((p) => {
    const picture = p.querySelector('picture, img');
    if (picture && !p.textContent.trim()) {
      const media = picture.closest('picture') || picture;
      p.before(media);
      if (!p.children.length) p.remove();
    }
  });
}

export default function decorate(block) {
  if (block.querySelector(':scope > .tab-buttons')) return;
  const rows = [...block.children];
  const tabList = document.createElement('div');
  tabList.className = 'tab-buttons';
  const tabs = [];
  const panels = [];
  const uid = Math.random().toString(36).slice(2, 8);

  rows.forEach((row, idx) => {
    const [labelCell, ...cardCells] = [...row.children];
    const tab = document.createElement('div');
    tab.className = 'tab-button';
    // the source tabs are plain <button>s: same role, without hosting authored text in one (EW7)
    tab.setAttribute('role', 'button');
    tab.tabIndex = 0;
    tab.id = `team-tabs-${uid}-tab-${idx}`;
    if (labelCell) {
      while (labelCell.firstChild) tab.append(labelCell.firstChild);
    }
    const panel = document.createElement('div');
    panel.className = 'tab-content';
    panel.id = `team-tabs-${uid}-panel-${idx}`;
    panel.setAttribute('aria-labelledby', tab.id);
    tab.setAttribute('aria-controls', panel.id);
    cardCells.forEach((cell) => {
      cell.classList.add('team-card');
      liftPictures(cell);
      panel.append(cell);
    });
    tabList.append(tab);
    tabs.push(tab);
    panels.push(panel);
    row.remove();
  });

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => activate(tabs, panels, idx));
    tab.addEventListener('keydown', (e) => {
      let next = -1;
      if (e.key === 'Enter' || e.key === ' ') next = idx;
      if (next < 0) return;
      e.preventDefault();
      activate(tabs, panels, next);
    });
  });

  block.append(tabList, ...panels);
  activate(tabs, panels, 0);
}
