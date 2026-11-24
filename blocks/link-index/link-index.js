/**
 * link-index — a page heading over a (nested) list of links: the site map page list and,
 * as variant `terms`, the blog taxonomy-term index (heading + its term list, empty when the
 * taxonomy has no terms). Schema: stardust/rollout/units/cluster-static.log.md § link-index.
 * Decode tier: template-slotted. Nodes are classified by content, never by row/cell index:
 *   - heading slot: the first authored heading (h1–h6)
 *   - list slot: every other node (the nested ul, any note), in authored order
 *   - a further list (its own row) holds the collapsed groups: its items show as one link
 *     each and their sub-page lists stay in the document but are not displayed (live
 *     site map: News Releases / In The News / Blogs archives)
 * Authored nodes are moved (EW1); decorate() is re-entrant (EW9).
 */
export default function decorate(block) {
  if (block.querySelector(':scope > .link-index-heading, :scope > .link-index-list')) return;
  const heading = document.createElement('div');
  heading.className = 'link-index-heading';
  const list = document.createElement('div');
  list.className = 'link-index-list';
  const nodes = [];
  block.querySelectorAll(':scope > div').forEach((row) => {
    row.querySelectorAll(':scope > div').forEach((cell) => nodes.push(...cell.children));
  });
  let lists = 0;
  nodes.forEach((el) => {
    if (!heading.children.length && el.matches('h1, h2, h3, h4, h5, h6')) {
      heading.append(el);
      return;
    }
    if (el.matches('ul, ol')) {
      lists += 1;
      if (lists > 1) el.classList.add('link-index-collapsed');
    }
    list.append(el);
  });
  block.replaceChildren(heading, list);
}
