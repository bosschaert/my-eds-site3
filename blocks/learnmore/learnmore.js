/**
 * learnmore — "Want to Learn More?" icon + CTA trio; one group per pricing audience.
 * Decode tier: reconstructive (icon + CTA pairs).
 *
 * Authoring: one row per audience — cell 1 audience label (matches a plans tab),
 * cell 2 heading, then per item an icon image paragraph followed by its CTA.
 * The group shown follows the active plans tab (main[data-plan-tab]); the first group
 * is the default.
 * @ew-exempt <p> audience label — config key matching a plans tab (data-audience), not rendered
 */
export default function decorate(block) {
  const groups = [...block.children].map((row, i) => {
    const [label, body] = row.children.length > 1 ? row.children : [null, row.children[0]];
    const g = document.createElement('div');
    g.className = 'learnmore-group';
    g.dataset.audience = label ? label.textContent.trim().toLowerCase() : `group-${i}`;
    const items = document.createElement('div');
    items.className = 'learnmore-items';
    let item = null;
    [...body.children].forEach((el) => {
      if (/^H[1-4]$/.test(el.tagName)) g.append(el);
      else if (el.querySelector('img')) {
        item = document.createElement('div');
        item.className = 'learnmore-item';
        item.append(el);
        items.append(item);
      } else if (item) item.append(el);
    });
    g.append(items);
    return g;
  });
  block.replaceChildren(...groups);
  const sync = () => {
    const main = block.closest('main');
    const tab = main ? main.dataset.planTab : '';
    const match = groups.find((g) => g.dataset.audience === tab);
    groups.forEach((g, i) => {
      g.hidden = match ? g !== match : i !== 0;
    });
  };
  sync();
  const main = block.closest('main');
  if (main) {
    new MutationObserver(sync).observe(main, { attributes: true, attributeFilter: ['data-plan-tab'] });
  }
}
