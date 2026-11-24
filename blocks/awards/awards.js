/**
 * awards — black band: title, badge row (768px and up) and a badge marquee (phones).
 * Schema: stardust/eds-schema/index.json § awards. Decode tier: template-slotted head,
 * reconstructive badge groups.
 *
 * Authoring rows: title (h3); a row of badge images for the desktop row; a row of badge images
 * for the phone marquee (the source shows a different badge set on phones). With a single image
 * row, the same badges serve both. Marquee: one slide every 4000 ms, 800 ms transition, pause
 * on hover (live swiper, replica motion/index.json); loop clones are presentational (EW4).
 */

function stripInstrumentation(el) {
  el.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  el.removeAttribute('data-prose-index');
  el.removeAttribute('data-image-index');
  return el;
}

const mediaIn = (row) => [...row.querySelectorAll('picture, img')]
  .filter((m) => !(m.tagName === 'IMG' && m.closest('picture')));

const PITCH = 87.5;
const CLONES = 3;

function marquee(root, track, n) {
  const delay = Number(root.dataset.autoplay) || 4000;
  const speed = Number(root.dataset.speed) || 800;
  let pos = CLONES;
  let paused = false;
  const paint = (animate) => {
    track.style.transition = animate ? `transform ${speed}ms ease` : 'none';
    track.style.transform = `translateX(${-PITCH * pos}px)`;
  };
  track.addEventListener('transitionend', () => {
    if (pos >= CLONES + n) {
      pos -= n;
      paint(false);
    }
  });
  root.addEventListener('mouseenter', () => {
    paused = true;
  });
  root.addEventListener('mouseleave', () => {
    paused = false;
  });
  const tick = () => {
    if (!paused && root.offsetParent) {
      pos += 1;
      paint(true);
    }
    setTimeout(tick, delay);
  };
  paint(false);
  setTimeout(tick, delay);
}

export default function decorate(block) {
  const rows = [...block.children];
  const heading = block.querySelector('h1, h2, h3, h4, h5, h6');
  const groups = rows.map(mediaIn).filter((g) => g.length);
  const rowMedia = groups[0] || [];
  const marqueeMedia = groups[1] || null;

  const out = [];
  if (heading) {
    const t = document.createElement('div');
    t.className = 'awards-title';
    t.append(heading);
    out.push(t);
  }

  const ul = document.createElement('ul');
  ul.className = 'awards-row';
  rowMedia.forEach((m) => {
    const li = document.createElement('li');
    li.append(m.closest('p') || m);
    ul.append(li);
  });
  out.push(ul);

  const originals = marqueeMedia || rowMedia;
  const n = originals.length;
  if (n) {
    const root = document.createElement('div');
    root.className = 'awards-marquee';
    root.dataset.autoplay = '4000';
    root.dataset.speed = '800';
    const clip = document.createElement('div');
    clip.className = 'awards-clip';
    clip.setAttribute('role', 'region');
    clip.setAttribute('aria-roledescription', 'carousel');
    clip.setAttribute('aria-label', 'Image Carousel');
    const track = document.createElement('div');
    track.className = 'awards-track';
    const slide = (m, i, clone) => {
      const s = document.createElement('div');
      s.className = 'awards-slide';
      s.setAttribute('role', 'group');
      s.setAttribute('aria-roledescription', 'slide');
      s.setAttribute('aria-label', `${i + 1} / ${n}`);
      const fig = document.createElement('figure');
      if (clone) {
        fig.append(stripInstrumentation(m.cloneNode(true)));
        s.setAttribute('aria-hidden', 'true');
      } else if (marqueeMedia) {
        fig.append(m.closest('p') || m);
      } else {
        // badges shared with the desktop row: the marquee shows presentational copies (EW4)
        fig.append(stripInstrumentation(m.cloneNode(true)));
        s.setAttribute('aria-hidden', 'true');
      }
      return s;
    };
    const head = originals.slice(-CLONES).map((m, k) => slide(m, n - CLONES + k, true));
    const tail = originals.slice(0, CLONES).map((m, k) => slide(m, k, true));
    const mid = originals.map((m, i) => slide(m, i, false));
    track.append(...head, ...mid, ...tail);
    clip.append(track);
    root.append(clip);
    out.push(root);
    const start = () => marquee(root, track, n);
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
  }
  block.replaceChildren(...out);
}
