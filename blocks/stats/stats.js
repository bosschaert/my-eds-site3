/**
 * stats — photo band with a translucent counter panel ($1T+ / 266M+ / 150K).
 * Schema: stardust/eds-schema/index.json § stats. Decode tier: template-slotted band,
 * reconstructive counters.
 *
 * Authoring rows: a row of background images (first = 768px and up, second = phones; one image
 * serves both); then one row per counter: the figure paragraph ("$1T+") + the label heading (h4).
 * The figure paragraph keeps its identity; its text node is split (splitText, length unchanged)
 * into prefix / value / suffix spans — a presentation refinement (EW2).
 * Count-up on view (Elementor counter, 2000 ms from 0) restored from replica captureState: the
 * running number paints in an aria-hidden overlay; the authored value is never rewritten.
 */

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

const DURATION = 2000;

function splitFigure(p) {
  const node = p.childNodes.length === 1 && p.firstChild.nodeType === 3 ? p.firstChild : null;
  if (!node) return null;
  const m = /^(\D*?)(\d[\d.,]*)(.*)$/s.exec(node.data);
  if (!m) return null;
  const valNode = node.splitText(m[1].length);
  const sufNode = valNode.splitText(m[2].length);
  const span = (cls, n) => {
    const s = document.createElement('span');
    s.className = cls;
    if (n) s.append(n);
    return s;
  };
  const pre = span('stat-pre', m[1] ? node : null);
  if (!m[1]) node.remove();
  const val = span('stat-val', valNode);
  const suf = span('stat-suf', m[3] ? sufNode : null);
  if (!m[3]) sufNode.remove();
  p.replaceChildren(pre, val, suf);
  return val;
}

function countUp(val) {
  const target = Number(val.textContent.replace(/,/g, ''));
  if (!Number.isFinite(target) || target <= 0) return;
  const decimals = (val.textContent.split('.')[1] || '').length;
  const overlay = document.createElement('span');
  overlay.className = 'stat-count';
  overlay.setAttribute('aria-hidden', 'true');
  val.append(overlay);
  val.classList.add('is-counting');
  const t0 = performance.now();
  const step = (now) => {
    const k = Math.min(1, (now - t0) / DURATION);
    overlay.textContent = (target * k).toFixed(decimals);
    if (k < 1) requestAnimationFrame(step);
    else {
      overlay.remove();
      val.classList.remove('is-counting');
    }
  };
  requestAnimationFrame(step);
}

export default function decorate(block) {
  const rows = [...block.children];
  const media = [];
  const stats = [];
  rows.forEach((row) => {
    const pics = [...row.querySelectorAll('picture, img')]
      .filter((m) => !(m.tagName === 'IMG' && m.closest('picture')));
    if (pics.length && !row.querySelector('h1, h2, h3, h4, h5, h6')) media.push(...pics);
    else stats.push(row);
  });

  const out = [];
  media.forEach((m, i) => {
    let cls = 'stats-media';
    if (media.length > 1) cls += i === 0 ? ' stats-media-desk' : ' stats-media-mob';
    out.push(wrapNode(m.closest('p') || m, cls));
  });

  const panel = document.createElement('div');
  panel.className = 'stats-panel';
  const vals = [];
  stats.forEach((row, i) => {
    const stat = document.createElement('div');
    stat.className = `stat stat-${i + 1}`;
    [...row.querySelectorAll(':scope > div > *')].forEach((el) => {
      if (/^H[1-6]$/.test(el.tagName)) stat.append(wrapNode(el, 'stat-label'));
      else {
        stat.append(wrapNode(el, 'stat-num'));
        const val = el.tagName === 'P' ? splitFigure(el) : null;
        if (val) vals.push(val);
      }
    });
    if (stat.children.length) panel.append(stat);
  });
  out.push(panel);
  block.replaceChildren(...out);

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && vals.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        vals.forEach(countUp);
      }
    }, { threshold: 0.25 });
    io.observe(panel);
  }
}
