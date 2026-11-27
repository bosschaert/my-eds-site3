/**
 * hero — the source's single-slide "slick" stage: a full-width photo band
 * (460px from 768px up, cover-cropped) with a caption of two highlighted
 * inline lines (brand box title, translucent white lede) left in the
 * container and vertically centred. Below 768px the caption sits in flow
 * (60px padding) over the photo.
 *
 * Decode tier: template-slotted (stardust/eds-schema/de.json, section 1).
 * Authoring (any row/cell shape; classified by content, never by index):
 *   - <picture>  the stage photo (decorative, empty alt)
 *   - h1–h4      the title (the source authors an <h3>; the page <h1> lives
 *                in the following text-columns block)
 *   - <p>        the lede line(s)
 *   - CTA <p>    optional, kept after the lede
 *
 * @variants block class: focus-left (default centre) — the source's
 *   48% 42% photo focal point; focus-right — 54% 37% (program sibling);
 *   focus-lower — 50% 63% (static archetype);
 *   the look lives in hero.css (#134)
 */

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

export default function decorate(block) {
  const media = block.querySelector('picture') || block.querySelector('img');
  const heading = block.querySelector('h1, h2, h3, h4, h5, h6');
  const rest = [...block.querySelectorAll('p, ul, ol')]
    .filter((el) => !el.querySelector('picture, img') && el.textContent.trim());

  const track = document.createElement('div');
  track.className = 'hero-track';
  const slide = document.createElement('div');
  slide.className = 'hero-slide';
  track.append(slide);

  if (media) {
    const img = media.querySelector('img') || media;
    img.loading = 'eager';
    // the photo is cover-cropped by HEIGHT on narrow screens (460px band /
    // caption-tall box), so the small rendition upscales: always serve the
    // large one, as the source's single background image does
    const large = media.querySelector('source[media]');
    if (large) {
      media.querySelectorAll('source').forEach((src) => {
        if (src.hasAttribute('media')) src.removeAttribute('media');
        else src.remove();
      });
      const jpg = [...media.querySelectorAll('source')].pop();
      if (jpg && img.src) img.src = jpg.srcset;
    }
    slide.append(wrapNode(media, 'hero-image'));
  }

  const container = document.createElement('div');
  container.className = 'hero-container';
  const caption = document.createElement('div');
  caption.className = 'hero-caption';
  if (heading) caption.append(wrapNode(heading, 'hero-title'));
  if (rest.length) {
    const text = document.createElement('div');
    text.className = 'hero-text';
    text.append(...rest);
    caption.append(text);
  }
  container.append(caption);
  slide.append(container);

  // the source's slick arrows: a single slide keeps them in the DOM, hidden
  const nav = document.createElement('div');
  nav.className = 'hero-nav';
  nav.hidden = true;
  ['prev', 'next'].forEach((dir) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `hero-arrow hero-arrow-${dir}`;
    btn.hidden = true;
    const icon = document.createElement('i');
    icon.className = 'hero-arrow-icon';
    icon.setAttribute('aria-hidden', 'true');
    btn.append(icon);
    nav.append(btn);
  });

  block.replaceChildren(track, nav);
}
