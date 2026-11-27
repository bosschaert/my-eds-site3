/**
 * teaser-image — the source's .teaser-image module: a full-container photo
 * with a brand-coloured heading box pinned to its top-left and a statement
 * paragraph of highlighted lines centred vertically over it. Below 768px
 * the heading box sits in flow above the photo, and the photo becomes the
 * cover background of the statement.
 *
 * Decode tier: template-slotted (stardust/eds-schema/de.json, section 5).
 * Authoring (any row/cell shape; classified by content):
 *   - h1–h6      the heading box
 *   - <picture>  the photo
 *   - <p>        the statement (line breaks as <br>)
 */

export default function decorate(block) {
  const heading = block.querySelector('h1, h2, h3, h4, h5, h6');
  const media = block.querySelector('picture') || block.querySelector('img');
  const texts = [...block.querySelectorAll('p, ul, ol')]
    .filter((el) => !el.querySelector('picture, img') && el.textContent.trim());

  const el = (cls) => {
    const d = document.createElement('div');
    d.className = cls;
    return d;
  };
  const container = el('teaser-image-container');
  const content = el('module-content');
  const box = el('teaser-image-box');

  if (heading) {
    const header = el('teaser-image-header');
    header.append(heading);
    box.append(header);
  }
  const wrapper = el('teaser-image-mobile-wrapper');
  if (media) {
    const image = el('teaser-image-image');
    image.append(media);
    wrapper.append(image);
  }
  if (texts.length) {
    const text = el('teaser-image-content');
    text.append(...texts);
    wrapper.append(text);
  }
  box.append(wrapper);
  content.append(box);
  container.append(content);
  block.replaceChildren(container);
}
