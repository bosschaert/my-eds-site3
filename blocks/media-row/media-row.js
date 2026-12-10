const EMBED = 'a[href*="youtube.com/embed/"], a[href*="youtube-nocookie.com/embed/"]';

/**
 * Returns the paragraph right before the block when it holds nothing but one
 * embed link (davids-model D1: embeds are authored as plain links in default
 * content and auto-blocked — this block absorbs it as its first card).
 * @param {Element} block The block element
 * @returns {Element|null}
 */
function precedingEmbed(block) {
  const wrapper = block.parentElement;
  const prev = wrapper && wrapper.previousElementSibling;
  if (!prev || !prev.classList.contains('default-content-wrapper')) return null;
  const last = prev.lastElementChild;
  if (!last || last.tagName !== 'P') return null;
  const links = last.querySelectorAll('a');
  if (links.length !== 1 || !links[0].matches(EMBED)) return null;
  if (last.textContent.trim() !== links[0].textContent.trim()) return null;
  return last;
}

/**
 * Media row — template-slotted. Each authored row is one source table row of
 * white media cards; each cell is one card. An embed link authored as its own
 * paragraph right above the block becomes the first card of the first row, and
 * every YouTube embed link is decorated into the source's iframe (same src and
 * attributes).
 * @ew-exempt youtube-link-label the authored link label becomes the iframe title
 *   (the source shows no text there); the href becomes the iframe src.
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const embed = precedingEmbed(block);
  const firstRow = block.firstElementChild;
  if (embed && firstRow) {
    const wrapper = embed.parentElement;
    const cell = document.createElement('div');
    cell.append(embed);
    firstRow.prepend(cell);
    if (!wrapper.children.length) wrapper.remove();
  }
  [...block.children].forEach((row) => {
    row.classList.add('media-row-row');
    [...row.children].forEach((cell) => {
      cell.classList.add('media-card');
      if (cell.querySelector('iframe')) return;
      const link = cell.querySelector(EMBED);
      if (!link) return;
      const iframe = document.createElement('iframe');
      iframe.setAttribute('width', '560');
      iframe.setAttribute('height', '315');
      iframe.setAttribute('src', link.href);
      iframe.setAttribute('title', link.textContent.trim() || 'YouTube video');
      iframe.setAttribute('frameborder', '0');
      iframe.setAttribute(
        'allow',
        'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',
      );
      iframe.setAttribute('allowfullscreen', '');
      const host = link.closest('p') || link;
      host.replaceWith(iframe);
    });
  });
}
