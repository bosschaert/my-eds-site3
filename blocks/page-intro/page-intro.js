/**
 * page-intro — the static template's intro composition (api-integration): a dark title band
 * (taller than the archetype's page-title band, inset heading) over the intro body copy.
 * Schema: stardust/rollout/units/cluster-static.log.md § page-intro.
 * Decode tier: template-slotted. Nodes are classified by content, never by row/cell index:
 *   - band slot: the first authored heading (h1–h6)
 *   - body slot: every other node (paragraphs, links, lists), in authored order
 * Authored nodes are moved (EW1); decorate() is re-entrant (EW9).
 */
export default function decorate(block) {
  if (block.querySelector(':scope > .page-intro-band, :scope > .page-intro-body')) return;
  const band = document.createElement('div');
  band.className = 'page-intro-band';
  const body = document.createElement('div');
  body.className = 'page-intro-body';
  const nodes = [];
  block.querySelectorAll(':scope > div').forEach((row) => {
    row.querySelectorAll(':scope > div').forEach((cell) => nodes.push(...cell.children));
  });
  nodes.forEach((el) => {
    if (!band.children.length && el.matches('h1, h2, h3, h4, h5, h6')) band.append(el);
    else body.append(el);
  });
  block.replaceChildren(band, body);
}
