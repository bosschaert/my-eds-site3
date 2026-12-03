import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * Header — the mizuhobank.co.jp chrome (PC mega-nav + SP menu), template-slotted.
 *
 * The authored `/nav` document (default content only), by section:
 *   1. brand     — `<p><a href="/"><img alt="みずほ銀行"></a></p>` (logo)
 *   2. utility   — about link `<p>`, `<ul>` 個人 / 法人, search link `<p>` (host
 *                  `search.*`; its query string carries the form's hidden fields and its
 *                  text is the input placeholder), 宝くじ link `<p>`, login label `<p>`
 *                  (no link), login link `<p><a><img></a></p>`
 *   3. PC bar    — `<ul>`: `<li><a>Label</a><em>caption</em></li>` (link item) or
 *                  `<li>Label<em>caption</em></li>` (opens the mega panel of the same index)
 *   4. menu tree — nested `<ul>` (the SP menu; levels 1–2 also feed the PC panels).
 *                  `<li><strong>Heading</strong><ul>…</ul></li>` = a mention group.
 *   5. SP bottom — `<ul>` 個人トップへ / 法人トップへ
 * Markup and class names follow stardust/prototypes/partials/header.html, so the canon CSS
 * (header.css) applies unchanged. Behaviour is the source's (stardust/prototypes/js/canon.js).
 *
 * @ew-exempt <p> search link — form config (action + hidden fields + placeholder), derived
 * @ew-exempt <p> login label — hosted in <button>/role=button controls (EW7), derived
 * PC mega panels are presentational clones of menu-tree levels 1–2 (EW4, stripped).
 */

const SOURCE_HOST = 'www.mizuhobank.co.jp';
const PC_QUERY = '(min-width: 967px)';

function h(tag, attrs = {}, ...kids) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'class') node.className = v;
    else node.setAttribute(k, v);
  });
  kids.flat().filter((k) => k !== null && k !== undefined).forEach((k) => node.append(k));
  return node;
}

function stripInstrumentation(node) {
  node.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  node.removeAttribute('data-prose-index');
  return node;
}

function presentationalClone(node) {
  return stripInstrumentation(node.cloneNode(true));
}

/** source opened other hosts and the /order/ application forms in a new tab */
function applyTarget(a) {
  try {
    const u = new URL(a.href, window.location.href);
    const own = u.hostname === SOURCE_HOST || u.hostname === window.location.hostname;
    if (!own || u.pathname.startsWith('/order/')) a.target = '_blank';
  } catch { /* keep as authored */ }
}

function onKeyActivate(node) {
  node.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      node.click();
    }
  });
}

/** the authored element nodes of each fragment section, in order */
function sectionsOf(fragment) {
  return [...fragment.querySelectorAll(':scope > .section')].map((section) => {
    const wrapper = section.querySelector(':scope > .default-content-wrapper') || section;
    return [...wrapper.children];
  });
}

const linkOf = (node) => {
  if (!node || node.nodeType !== 1) return null;
  return node.matches('a') ? node : node.querySelector('a');
};

/** label nodes of a list item: everything before its nested list */
function labelNodes(li) {
  const nodes = [];
  [...li.childNodes].forEach((n) => {
    if (n.nodeType === 1 && n.matches('ul, ol')) return;
    if (n.nodeType === 3 && !n.textContent.trim()) return;
    nodes.push(n);
  });
  return nodes;
}

/** wrap each caption <em> in place in the span the canon CSS styles */
function wrapCaptions(nodes, className) {
  nodes.forEach((n) => {
    if (n.nodeType !== 1) return;
    const ems = n.matches('em') ? [n] : [...n.querySelectorAll('em')];
    ems.forEach((em) => {
      if (em.parentElement && em.parentElement.matches('span.caption-wrap')) return;
      const span = h('span', { class: `caption-wrap${className ? ` ${className}` : ''}` });
      em.replaceWith(span);
      span.append(em);
    });
  });
}

/** a caption authored after the link moves into it (the source renders it inside) */
function captionIntoLink(nodes) {
  const a = nodes.map(linkOf).find(Boolean);
  if (!a) return nodes;
  nodes.forEach((n) => {
    if (n.nodeType !== 1) return;
    const caps = n.matches('span.caption-wrap') ? [n] : [...n.querySelectorAll('span.caption-wrap')];
    caps.forEach((cap) => {
      if (!a.contains(cap)) a.append(cap);
    });
  });
  return nodes.filter((n) => n === a || !(n.nodeType === 1 && a.contains(n)));
}

const isMention = (li) => {
  const first = labelNodes(li)[0];
  if (!first || first.nodeType !== 1) return false;
  const strong = first.matches('strong') ? first : first.querySelector(':scope > strong');
  return Boolean(strong) && !first.querySelector('a') && Boolean(li.querySelector(':scope > ul'));
};

/* ------------------------------------------------------------------ SP menu tree */

function acdButton() {
  return h('button', {
    class: 'floating-menu__list-acd-btn',
    type: 'button',
    'aria-expanded': 'false',
    'aria-label': 'サブメニューを開閉',
  });
}

function decorateMentionGroup(items) {
  const mention = h('div', { class: 'floating-menu__mention' });
  items.forEach((li) => {
    const [head] = labelNodes(li);
    const text = h('div', { class: 'floating-menu__mention-text' });
    text.append(head);
    const ul = li.querySelector(':scope > ul');
    ul.className = 'floating-menu__mention-list';
    [...ul.children].forEach((item) => {
      item.className = 'floating-menu__mention-item';
      item.querySelectorAll('a').forEach(applyTarget);
    });
    mention.append(text, ul);
  });
  const host = items[0];
  host.className = 'floating-menu__list-item floating-menu__list-item--mention';
  host.replaceChildren(mention);
  items.slice(1).forEach((li) => li.remove());
}

function decorateTree(ul, depth) {
  ul.className = 'floating-menu__list';
  const items = [...ul.children];
  let group = [];
  const flush = () => {
    if (group.length) decorateMentionGroup(group);
    group = [];
  };
  items.forEach((li) => {
    if (isMention(li)) {
      group.push(li);
      return;
    }
    flush();
    li.className = 'floating-menu__list-item';
    const sub = li.querySelector(':scope > ul, :scope > ol');
    wrapCaptions(labelNodes(li), 'floating-menu__list-label-small');
    let nodes = labelNodes(li);
    nodes = captionIntoLink(nodes);
    const label = h('div', { class: 'floating-menu__list-label' });
    const hasLink = nodes.some((n) => n.nodeType === 1 && linkOf(n));
    if (hasLink) {
      label.append(...nodes);
      label.querySelectorAll('a').forEach(applyTarget);
    } else {
      label.append(h('span', { class: 'floating-menu__list-label-text' }, ...nodes));
    }
    li.prepend(label);
    if (sub) {
      label.classList.add('floating-menu__list-acd-head');
      label.append(acdButton());
      const body = h('div', { class: 'floating-menu__list-acd-body' });
      li.append(body);
      body.append(sub);
      decorateTree(sub, depth + 1);
    }
  });
  flush();
}

/* ------------------------------------------------------------------ PC mega panels */

function buildPanel(treeLi, index) {
  const sub = treeLi.querySelector(':scope > ul');
  if (!sub) return null;
  const links = h('ul', { class: 'header__pc-menu-body-link' });
  const mention = h('div', { class: 'header__pc-menu-body-mention' });
  [...sub.children].forEach((li) => {
    if (isMention(li)) {
      const [head] = labelNodes(li);
      const p = h('p', { class: 'header__pc-menu-body-mention-text' });
      const headCopy = presentationalClone(head);
      const strong = headCopy.matches('strong') ? headCopy : headCopy.querySelector('strong');
      p.append(...(strong || headCopy).childNodes);
      const list = h('ul', { class: 'header__pc-menu-body-mention-list' });
      li.querySelectorAll(':scope > ul > li a').forEach((a) => {
        const copy = presentationalClone(a);
        applyTarget(copy);
        list.append(h('li', { class: 'header__pc-menu-body-mention-item' }, copy));
      });
      mention.append(p, list);
      return;
    }
    const a = labelNodes(li).map((n) => (n.nodeType === 1 ? linkOf(n) : null)).find(Boolean);
    if (!a) return;
    const copy = presentationalClone(a);
    copy.removeAttribute('class');
    copy.querySelectorAll('em, .caption-wrap').forEach((c) => c.remove());
    applyTarget(copy);
    links.append(h('li', { class: 'header__pc-menu-body-item' }, copy));
  });
  const hasMention = mention.children.length > 0;
  const linkWrap = h('div', {
    class: `header__pc-menu-body-link${hasMention ? '' : ' header__pc-menu-body-link--no-mention'}`,
  }, links);
  const close = h('button', { class: 'header__pc-menu-body-close', type: 'button' }, h('span', {}, ' 閉じる '));
  return h(
    'div',
    { class: 'header__pc-menu-body', id: `gnav-panel-${index}` },
    h('div', { class: 'header__pc-menu-body-inner' }, linkWrap, hasMention ? mention : null, close),
  );
}

/* ------------------------------------------------------------------ search form */

function buildSearch(link, idSuffix, formClass) {
  let action = 'https://search.www.mizuhobank.co.jp/search';
  const hidden = [];
  let placeholder = '';
  if (link) {
    const u = new URL(link.href, window.location.href);
    action = `${u.origin}${u.pathname}`;
    u.searchParams.forEach((v, k) => hidden.push(h('input', { type: 'hidden', name: k, value: v })));
    placeholder = link.textContent;
  }
  const form = h(
    'form',
    {
      name: 'SS_searchForm', id: `SS_searchForm${idSuffix}`, action, method: 'get', class: formClass,
    },
    h('input', {
      type: 'text',
      name: 'query',
      value: '',
      id: `SS_searchQuery${idSuffix}`,
      placeholder,
      autocomplete: 'off',
      'aria-label': placeholder || '検索',
    }),
    h('input', {
      type: 'submit', name: 'submit', value: '検索', id: `SS_searchSubmit${idSuffix}`, 'aria-label': '検索',
    }),
    hidden,
  );
  const text = form.querySelector('[type=text]');
  text.addEventListener('focus', () => form.classList.add('is-now'));
  text.addEventListener('blur', () => form.classList.remove('is-now'));
  return form;
}

/* ------------------------------------------------------------------ behaviour */

/**
 * SP menu current section (live, help.js): the branch holding the current page opens,
 * its label takes --active, and the menu scrolls so that top-level branch starts at the top.
 */
function markCurrentSection(header) {
  const norm = (u) => {
    try {
      return new URL(u, window.location.href).pathname
        .replace(/index\.html$/, '').replace(/\.html$/, '').replace(/\/$/, '');
    } catch {
      return null;
    }
  };
  const here = norm(window.location.href);
  const cur = [...header.querySelectorAll('.header__sp-menu .floating-menu__list-label > a')]
    .find((a) => norm(a.getAttribute('href') || '') === here);
  if (!cur) return;
  const label = cur.parentElement;
  if (!label.classList.contains('floating-menu__list-acd-head')) {
    label.classList.add('floating-menu__list-label--active');
  }
  let body = label.closest('.floating-menu__list-acd-body');
  while (body) {
    body.classList.add('is-active');
    body.style.display = 'block';
    const btn = body.previousElementSibling
      && body.previousElementSibling.querySelector('.floating-menu__list-acd-btn');
    if (btn) {
      btn.classList.add('is-active');
      btn.setAttribute('aria-expanded', 'true');
    }
    body = body.parentElement.closest('.floating-menu__list-acd-body');
  }
  const menu = cur.closest('.header__sp-menu');
  const top = cur.closest('.floating-menu__list-wrap > .floating-menu__list > .floating-menu__list-item');
  if (!menu || !top) return;
  // the menu has no layout until the header CSS applies: retry after paint and load
  const apply = () => {
    if (menu.scrollHeight > menu.clientHeight) menu.scrollTop = top.offsetTop;
  };
  requestAnimationFrame(apply);
  window.addEventListener('load', apply, { once: true });
  setTimeout(apply, 1500);
}

function bindBehaviour(header, overlay) {
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      entries.forEach((e) => header.classList.toggle('is-fixed', !e.isIntersecting));
    }, { threshold: 0 }).observe(header);
  }

  // SP scroll-down hide (source: throttled 33ms + trailing call)
  let last = window.scrollY;
  let lastT = 0;
  let trail;
  const onSpScroll = () => {
    const y = window.scrollY;
    if (y > last) {
      if (y > window.innerHeight && !header.querySelector('.header__sp-menu.is-fade')) {
        header.classList.add('is-scrolldown-sp');
      }
    } else {
      header.classList.remove('is-scrolldown-sp');
    }
    last = y;
  };
  document.addEventListener('scroll', () => {
    const now = Date.now();
    clearTimeout(trail);
    if (now - lastT >= 33) {
      lastT = now;
      onSpScroll();
    } else {
      trail = setTimeout(onSpScroll, 33);
    }
  }, { passive: true });

  const showOverlay = () => {
    overlay.classList.add('is-display');
    setTimeout(() => overlay.classList.add('is-fade'), 4);
  };
  const hideOverlay = () => {
    overlay.classList.remove('is-fade');
    overlay.classList.remove('is-display');
  };

  // PC mega-menu
  let timer;
  const pcClose = (withOverlay) => {
    let closed = false;
    const sel = '.header__pc-menu-body, .header__pc-menu-list, .header__pc-menu-item, .header__pc-menu-btn--acd';
    header.querySelectorAll(sel).forEach((node) => {
      if (node.classList.contains('is-open')) closed = true;
      node.classList.remove('is-open');
      if (node.classList.contains('header__pc-menu-body')) node.style.height = '';
      if (node.hasAttribute('aria-expanded')) node.setAttribute('aria-expanded', 'false');
    });
    if (withOverlay) {
      hideOverlay();
      document.body.style.overflow = '';
    }
    return closed;
  };
  const pcOpen = (btn, speed) => {
    const wait = pcClose(false) ? speed : 0;
    clearTimeout(timer);
    timer = setTimeout(() => {
      const panel = header.querySelector(`#${btn.getAttribute('aria-controls')}`);
      btn.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
      btn.parentElement.classList.add('is-open');
      btn.parentElement.parentElement.classList.add('is-open');
      if (panel) {
        panel.classList.add('is-open');
        panel.style.height = `${panel.firstElementChild.clientHeight}px`;
      }
    }, wait);
    showOverlay();
    document.body.style.overflow = 'hidden';
  };
  header.querySelectorAll('.header__pc-menu-btn--acd').forEach((btn) => {
    btn.addEventListener('mousedown', (e) => e.preventDefault());
    btn.addEventListener('click', () => {
      if (btn.classList.contains('is-open')) pcClose(true);
      else pcOpen(btn, 450);
    });
    onKeyActivate(btn);
  });
  header.querySelectorAll('.header__pc-menu-body-close').forEach((b) => {
    b.addEventListener('click', () => pcClose(true));
  });
  overlay.addEventListener('click', () => pcClose(true));

  // login dropdowns: the header dims behind the panel
  const shaded = header.querySelectorAll(
    '.header__pc-content, .header__pc-btn-takara, .header__sp-content, .header__sp-btn-menu',
  );
  const loginShade = (on) => {
    shaded.forEach((node) => {
      if (on) {
        node.classList.add('is-login-show');
        setTimeout(() => node.classList.add('is-fade'), 4);
        setTimeout(() => node.classList.add('is-login-showed'), 300);
      } else {
        node.classList.remove('is-fade');
        node.classList.remove('is-login-showed');
        setTimeout(() => node.classList.remove('is-login-show'), 250);
      }
    });
    if (on) {
      showOverlay();
      document.body.style.overflow = 'hidden';
    } else {
      hideOverlay();
      document.body.style.overflow = '';
    }
  };
  const pcLoginBtn = header.querySelector('.header__pc-btn-login button');
  const pcLogin = header.querySelector('.header__pc-login');
  const pcLoginSet = (open) => {
    pcLogin.classList.toggle('is-active', open);
    pcLoginBtn.setAttribute('aria-expanded', String(open));
    loginShade(open);
  };
  pcLoginBtn.addEventListener('mousedown', (e) => e.preventDefault());
  pcLoginBtn.addEventListener('click', () => pcLoginSet(!pcLogin.classList.contains('is-active')));

  const spLoginBtn = header.querySelector('.header__sp-btn-login');
  const spLogin = header.querySelector('.header__sp-menu-login--head');
  spLoginBtn.addEventListener('click', () => {
    const open = !spLogin.classList.contains('is-active');
    spLogin.classList.toggle('is-active', open);
    loginShade(open);
  });
  onKeyActivate(spLoginBtn);

  const closeLogins = () => {
    if (pcLogin.classList.contains('is-active')) pcLoginSet(false);
    if (spLogin.classList.contains('is-active')) {
      spLogin.classList.remove('is-active');
      loginShade(false);
    }
  };
  shaded.forEach((node) => {
    node.addEventListener('click', () => {
      if (node.classList.contains('is-login-showed')) closeLogins();
    });
  });
  overlay.addEventListener('click', closeLogins);

  // SP menu
  const spMenu = header.querySelector('.header__sp-menu');
  const spOpen = header.querySelector('.header__sp-btn-menu');
  const spClose = header.querySelector('.header__sp-menu-close');
  const spParts = header.querySelectorAll('.header__sp-menu .floating-menu, .header__sp-menu-btn');
  spOpen.addEventListener('click', () => {
    spMenu.classList.add('is-fade');
    spOpen.setAttribute('aria-expanded', 'true');
    overlay.classList.add('is-display');
    overlay.classList.add('is-fade');
    setTimeout(() => {
      spMenu.classList.add('is-active');
      spParts.forEach((node) => node.classList.add('is-active'));
      document.body.style.overflow = 'hidden';
    }, 150);
  });
  spClose.addEventListener('click', () => {
    spParts.forEach((node) => node.classList.remove('is-active'));
    setTimeout(() => {
      spMenu.classList.remove('is-active');
      overlay.classList.remove('is-fade');
      setTimeout(() => overlay.classList.remove('is-display'), 250);
      setTimeout(() => {
        spMenu.classList.remove('is-fade');
        spOpen.setAttribute('aria-expanded', 'false');
      }, 250);
      document.body.style.overflow = '';
    }, 200);
  });
  onKeyActivate(spOpen);
  onKeyActivate(spClose);

  // SP in-menu login dropdown
  const spMenuLoginBtn = header.querySelector('.header__sp-menu-btn-login');
  const spMenuLogin = header.querySelector('.header__sp-menu-btn .header__sp-menu-login');
  spMenuLoginBtn.addEventListener('click', () => {
    spMenuLoginBtn.classList.toggle('is-active');
    spMenuLogin.classList.toggle('is-active');
  });
  onKeyActivate(spMenuLoginBtn);

  // SP menu accordions: one open per level
  header.querySelectorAll('.floating-menu__list-acd-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.floating-menu__list-item');
      const list = item && item.parentElement;
      const body = btn.parentElement.nextElementSibling;
      if (list) {
        [...list.children].forEach((li) => {
          const other = li.querySelector(
            ':scope > .floating-menu__list-acd-head > .floating-menu__list-acd-btn',
          );
          if (other && other !== btn && other.classList.contains('is-active')) {
            other.classList.remove('is-active');
            other.setAttribute('aria-expanded', 'false');
            other.parentElement.classList.remove('is-active');
            const ob = other.parentElement.nextElementSibling;
            if (ob) {
              ob.classList.remove('is-active');
              ob.style.display = '';
            }
          }
        });
      }
      const open = !btn.classList.contains('is-active');
      btn.classList.toggle('is-active', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.parentElement.classList.toggle('is-active', open);
      if (body) {
        body.classList.toggle('is-active', open);
        body.style.display = open ? 'block' : '';
      }
    });
  });

  markCurrentSection(header);

  // a resize across the PC/SP switch resets transient state
  window.matchMedia(PC_QUERY).addEventListener('change', () => {
    pcClose(true);
    closeLogins();
  });
}

/* ------------------------------------------------------------------ decorate */

/**
 * loads and decorates the header
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  const navMeta = getMetadata('nav');
  const navPath = navMeta ? new URL(navMeta, window.location).pathname : '/nav';
  const fragment = await loadFragment(navPath);
  if (!fragment) return;

  const [brand = [], utility = [], bar = [], tree = [], bottom = []] = sectionsOf(fragment);

  // ---- utility: classify by content
  const pOf = (nodes) => nodes.filter((n) => n.matches('p'));
  const isSearch = (p) => {
    const a = p.querySelector('a');
    return a && /(^|\.)search\./.test(new URL(a.href, window.location.href).hostname);
  };
  const searchP = pOf(utility).find(isSearch);
  const loginLinkP = pOf(utility).find((p) => p.querySelector('a img, a picture'));
  const loginLabelP = pOf(utility).find((p) => !p.querySelector('a'));
  const [aboutP, takaraP] = pOf(utility)
    .filter((p) => p !== searchP && p !== loginLinkP && p.querySelector('a'));
  const sideList = utility.find((n) => n.matches('ul, ol'));
  const loginText = loginLabelP ? loginLabelP.textContent : 'ログイン';

  const brandP = brand.find((n) => n.querySelector('a, img, picture')) || brand[0];
  const brandSp = brandP ? presentationalClone(brandP) : null;

  // login dropdown link: original in the PC dropdown, clones in the SP variants
  const loginBlock = (cls) => {
    const p = cls === 'pc' ? loginLinkP : loginLinkP && presentationalClone(loginLinkP);
    if (p) {
      const a = p.querySelector('a');
      a.classList.add(cls === 'pc' ? 'header__pc-login-btn' : 'header__sp-menu-login-btn');
    }
    return h('div', {}, p);
  };

  // ---- PC bar + panels
  const barList = bar.find((n) => n.matches('ul, ol'));
  const treeList = tree.find((n) => n.matches('ul, ol'));
  const treeTop = treeList ? [...treeList.children] : [];
  const panels = [];
  if (barList) {
    barList.className = 'header__pc-menu-list';
    [...barList.children].forEach((li, i) => {
      li.className = 'header__pc-menu-item';
      let nodes = labelNodes(li);
      wrapCaptions(nodes, '');
      nodes = labelNodes(li);
      nodes = captionIntoLink(nodes);
      const a = nodes.map((n) => (n.nodeType === 1 ? linkOf(n) : null)).find(Boolean);
      if (a) {
        a.classList.add('header__pc-menu-btn');
        return;
      }
      const panel = treeTop[i] ? buildPanel(treeTop[i], panels.length + 1) : null;
      const btn = h('a', {
        class: 'header__pc-menu-btn header__pc-menu-btn--acd',
        role: 'button',
        tabindex: '0',
        'aria-expanded': 'false',
      });
      if (panel) {
        panels.push(panel);
        btn.setAttribute('aria-controls', panel.id);
      }
      li.prepend(btn);
      btn.append(...nodes);
    });
  }

  // ---- SP tree
  if (treeList) decorateTree(treeList, 0);
  const bottomList = bottom.find((n) => n.matches('ul, ol'));
  if (bottomList) {
    bottomList.className = 'header__sp-menu-btn-inner--bottom';
    const cls = ['header__sp-menu-btn-kojin', 'header__sp-menu-btn-hojin'];
    [...bottomList.children].forEach((li, i) => {
      const a = li.querySelector('a');
      if (a && cls[i]) a.classList.add(cls[i]);
    });
  }
  if (sideList) {
    sideList.className = 'header__pc-about-btn-wrap';
    const cls = ['header__pc-about-btn-kojin', 'header__pc-about-btn-hojin'];
    [...sideList.children].forEach((li, i) => {
      const a = li.querySelector('a');
      if (a && cls[i]) a.classList.add(cls[i]);
    });
  }
  if (aboutP) aboutP.classList.add('header__pc-about-text');
  const takaraSp = takaraP ? presentationalClone(takaraP) : null;
  if (takaraSp) takaraSp.querySelector('a').classList.add('header__sp-menu-btn-takara');

  const overlay = h('div', { class: 'drop-overlay' });

  const pc = h(
    'div',
    { class: 'header__pc-wrap' },
    h(
      'div',
      { class: 'header__pc' },
      h(
        'div',
        { class: 'header__pc-content' },
        h(
          'div',
          { class: 'header__pc-upper-wrap' },
          h('div', { class: 'header__pc-logo' }, brandP),
          h(
            'div',
            { class: 'header__pc-upper' },
            h('div', { class: 'header__pc-about' }, aboutP, sideList),
            h('div', { class: 'header__pc-search' }, buildSearch(searchP && searchP.querySelector('a'), '', 'headerPC-form')),
            h(
              'div',
              { class: 'header__pc-btn-wrap', id: 'loginArea' },
              h('div', { class: 'header__pc-btn-takara' }, takaraP),
              h('div', { class: 'header__pc-btn-login' }, h('button', { type: 'button', 'aria-expanded': 'false' }, loginText)),
            ),
            h('div', { class: 'header__pc-login' }, h('div', { class: 'header__pc-login-inner' }, loginBlock('pc'))),
          ),
        ),
        h(
          'nav',
          { class: 'header__pc-menu', id: 'anchorGlobalNav', 'aria-label': 'メインメニュー' },
          barList,
          h('div', { class: 'header__pc-menu-body-wrap' }, panels),
        ),
      ),
    ),
  );

  const sp = h(
    'div',
    { class: 'header__sp-wrap' },
    h(
      'div',
      { class: 'header__sp' },
      h(
        'div',
        { class: 'header__sp-content' },
        h('div', { class: 'header__sp-logo' }, brandSp),
        h(
          'div',
          { class: 'header__sp-btn-wrap' },
          h('div', { class: 'header__sp-btn-login', role: 'button', tabindex: '0' }, h('span', {}, loginText)),
          h('div', {
            class: 'header__sp-btn-menu', role: 'button', tabindex: '0', 'aria-expanded': 'false',
          }, h('span', {}, 'メニュー')),
        ),
        h(
          'div',
          { class: 'header__sp-menu-login header__sp-menu-login--head' },
          h('div', { class: 'header__sp-menu-login-inner' }, loginBlock('sp')),
        ),
      ),
      h(
        'div',
        { class: 'header__sp-menu' },
        h(
          'div',
          { class: 'header__sp-menu-inner' },
          h(
            'div',
            { class: 'header__sp-menu-head' },
            h('div', { class: 'header__sp-menu-search' }, buildSearch(searchP && searchP.querySelector('a'), '2', 'headerSP-form')),
            h('div', { class: 'header__sp-menu-close', role: 'button', tabindex: '0' }, h('span', {}, ' 閉じる ')),
          ),
          h(
            'div',
            { class: 'header__sp-menu-btn' },
            h(
              'div',
              { class: 'header__sp-menu-btn-inner' },
              h('div', {}, takaraSp),
              h('div', {}, h('div', { class: 'header__sp-menu-btn-login', role: 'button', tabindex: '0' }, loginText)),
            ),
            h(
              'div',
              { class: 'header__sp-menu-login' },
              h('div', { class: 'header__sp-menu-login-inner' }, loginBlock('sp')),
            ),
          ),
          h(
            'div',
            { class: 'floating-menu sp-only' },
            h('div', { class: 'floating-menu__list-wrap' }, treeList),
          ),
          h('div', { class: 'header__sp-menu-btn header__sp-menu-btn--bottom' }, bottomList),
        ),
      ),
    ),
  );

  // the hidden search config paragraph stays in the DOM (exempt), out of view
  if (searchP) {
    searchP.hidden = true;
    pc.append(searchP);
  }
  if (loginLabelP) {
    loginLabelP.hidden = true;
    pc.append(loginLabelP);
  }

  block.classList.add('header-retail', 'pc-header');
  block.replaceChildren(h('div', { class: 'header__inner' }, pc, sp));
  block.closest('header')?.prepend(overlay);
  bindBehaviour(block, overlay);
}
