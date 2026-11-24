/**
 * pricing — dark plan band: title, "Need help deciding" divider + video CTA, a plan-card
 * slider (3 visible on desktop, 1 on phones, opens with the highlighted plan centred), a note
 * divider and the compare-plans CTA. Schema: stardust/eds-schema/fleet-compliance.json § pricing.
 * Decode tier: template-slotted head/foot, reconstructive plan cards.
 *
 * Authoring rows (classified by content):
 *   head row  — h2 title, h5 sub-title, h3 divider label, CTA paragraph, h2 slider title
 *   card rows — one per plan: optional h6 badge (= the highlighted plan), h2 plan name,
 *               paragraph (who it is for), price paragraph `<sup>$</sup>59`, "/month"
 *               paragraph, optional extra price note paragraph, feature list (a nested
 *               list under a feature = its tooltip text), CTA paragraph
 *   foot row  — note paragraph (divider), CTA paragraph, h3 (link)
 */
function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

const isCta = (el) => !!el.querySelector('a.button, strong > a, em > a');
const isCardRow = (row) => !!row.querySelector('ul, sup');
const divLine = () => {
  const s = document.createElement('span');
  s.className = 'pdiv-line';
  return s;
};

function divider(node, variant) {
  const d = document.createElement('div');
  d.className = `pdiv ${variant}`;
  d.append(divLine(), wrapNode(node, 'pdiv-text'), divLine());
  return d;
}

function buildCard(row) {
  const els = [...row.querySelectorAll(':scope > div > *')];
  const card = document.createElement('li');
  card.className = 'pcard';
  const head = document.createElement('div');
  head.className = 'pcard-head';
  const body = document.createElement('div');
  body.className = 'pcard-body';
  const plan = document.createElement('div');
  plan.className = 'pcard-plan';
  const foot = document.createElement('div');
  foot.className = 'pcard-foot';
  let pricedSeen = false;
  let perCount = 0;

  els.forEach((el) => {
    if (/^H[5-6]$/.test(el.tagName)) {
      card.classList.add('popular');
      head.append(wrapNode(el, 'pcard-badge'));
    } else if (/^H[1-4]$/.test(el.tagName)) {
      body.append(wrapNode(el, 'pcard-title'));
    } else if (el.tagName === 'UL') {
      el.querySelectorAll(':scope > li').forEach((li) => {
        const tip = li.querySelector(':scope > ul');
        if (!tip) return;
        li.classList.add('has-tip');
        const ptip = document.createElement('span');
        ptip.className = 'ptip';
        const icon = document.createElement('span');
        icon.className = 'ptip-icon';
        icon.setAttribute('aria-hidden', 'true');
        const txt = document.createElement('span');
        txt.className = 'ptip-text';
        txt.append(tip);
        ptip.append(icon, txt);
        li.append(ptip);
      });
      body.append(plan);
      body.append(wrapNode(el, 'pcard-feats'));
    } else if (isCta(el)) {
      foot.append(el);
    } else if (el.querySelector('sup')) {
      pricedSeen = true;
      plan.append(wrapNode(el, 'pcard-price'));
    } else if (pricedSeen) {
      perCount += 1;
      plan.append(wrapNode(el, perCount > 1 ? 'pcard-per sm' : 'pcard-per'));
    } else {
      body.append(wrapNode(el, 'pcard-text'));
    }
  });
  if (!plan.parentElement) body.append(plan);
  if (!head.children.length) {
    const blank = document.createElement('div');
    blank.className = 'pcard-badge blank';
    blank.setAttribute('aria-hidden', 'true');
    head.append(blank);
  }
  card.append(head, body, foot);
  return card;
}

function initSlider(root) {
  const track = root.querySelector('.pslider-track');
  const cards = [...track.children];
  const count = cards.length;
  const popular = cards.findIndex((c) => c.classList.contains('popular'));
  const visible = () => Number(getComputedStyle(root).getPropertyValue('--n')) || 1;
  // the source carousel opens with the highlighted plan centred (2nd of 3 on desktop,
  // the only visible card on phones); without a highlighted plan it opens on the 2nd plan
  const start = () => (popular >= 0 ? popular - Math.floor((visible() - 1) / 2) : 1);
  let touched = false;
  let idx = start();
  const set = (i) => {
    idx = Math.max(0, Math.min(i, count - visible()));
    root.style.setProperty('--idx', idx);
  };
  root.querySelector('.pslider-nav.prev').addEventListener('click', () => {
    touched = true;
    set(idx - 1);
  });
  root.querySelector('.pslider-nav.next').addEventListener('click', () => {
    touched = true;
    set(idx + 1);
  });
  const sync = () => set(touched ? idx : start());
  window.addEventListener('resize', sync);
  // block CSS loads in parallel with decorate(): --n may only resolve after this runs
  if (window.ResizeObserver) new ResizeObserver(sync).observe(root);
  set(idx);
}

export default function decorate(block) {
  const rows = [...block.querySelectorAll(':scope > div')];
  const firstCard = rows.findIndex(isCardRow);
  let lastCard = -1;
  rows.forEach((r, i) => { if (isCardRow(r)) lastCard = i; });
  const headEls = rows.slice(0, Math.max(firstCard, 0))
    .flatMap((r) => [...r.querySelectorAll(':scope > div > *')]);
  const footEls = (lastCard >= 0 ? rows.slice(lastCard + 1) : [])
    .flatMap((r) => [...r.querySelectorAll(':scope > div > *')]);

  const head = document.createElement('div');
  head.className = 'pricing-head';
  let h2Seen = 0;
  headEls.forEach((el) => {
    if (el.tagName === 'H2') {
      h2Seen += 1;
      head.append(wrapNode(el, h2Seen === 1 ? 'pricing-title' : 'pricing-plan-h'));
    } else if (/^H[5-6]$/.test(el.tagName)) {
      head.append(wrapNode(el, 'pricing-sub'));
    } else if (/^H[3-4]$/.test(el.tagName)) {
      head.append(divider(el, 'help'));
      const watch = document.createElement('span');
      watch.className = 'pricing-watch';
      watch.setAttribute('aria-hidden', 'true');
      head.append(watch);
    } else if (isCta(el)) {
      head.append(wrapNode(el, 'pricing-video'));
    } else {
      head.append(wrapNode(el, 'pricing-text'));
    }
  });

  const slider = document.createElement('div');
  slider.className = 'pslider';
  const prev = document.createElement('button');
  prev.type = 'button';
  prev.className = 'pslider-nav prev';
  prev.setAttribute('aria-label', 'Previous');
  prev.append(document.createElement('span'));
  const next = document.createElement('button');
  next.type = 'button';
  next.className = 'pslider-nav next';
  next.setAttribute('aria-label', 'Next');
  next.append(document.createElement('span'));
  const clip = document.createElement('div');
  clip.className = 'pslider-clip';
  const track = document.createElement('ul');
  track.className = 'pslider-track';
  rows.filter(isCardRow).forEach((r) => track.append(buildCard(r)));
  clip.append(track);
  const dots = document.createElement('div');
  dots.className = 'pslider-dots';
  slider.append(prev, clip, next, dots);

  const foot = document.createElement('div');
  foot.className = 'pricing-foot';
  footEls.forEach((el) => {
    if (/^H[1-6]$/.test(el.tagName)) foot.append(wrapNode(el, 'pricing-compare-h'));
    else if (isCta(el)) foot.append(wrapNode(el, 'pricing-compare'));
    else foot.append(divider(el, 'note'));
  });

  block.replaceChildren(head, slider, foot);
  initSlider(slider);
}
