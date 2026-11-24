/* DAT replica — canon header behaviour (shared by every archetype), per stardust/chrome/header-contract.json:
   - < 768px: hamburger toggles the drawer (height transition .35s); Products / Solutions /
     Resources expand their mega list inline; Escape closes an open list and returns focus.
   - >= 768px: mega panels open on hover (CSS) and toggle on click (all three, Resources included).
   - search link opens #searchModal (fade .15s, dialog slide .3s, scroll lock, focus into the panel);
     the Close button and the search link close it (live: Escape does not). */
(() => {
  const nav = document.querySelector('.site-nav');
  if (!nav) return;
  const toggle = nav.querySelector('.site-nav__toggle');
  const menu = nav.querySelector('.site-nav__menu');

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = !nav.classList.contains('is-open');
      if (open) {
        nav.classList.add('is-open');
        const h = menu.scrollHeight;
        menu.style.height = '0px';
        requestAnimationFrame(() => { menu.style.height = `${h}px`; });
        menu.addEventListener('transitionend', () => { menu.style.height = ''; }, { once: true });
      } else {
        menu.style.height = `${menu.scrollHeight}px`;
        requestAnimationFrame(() => {
          menu.style.height = '0px';
          menu.addEventListener('transitionend', () => { nav.classList.remove('is-open'); menu.style.height = ''; }, { once: true });
        });
      }
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  const closeItem = (item) => {
    item.classList.remove('is-open');
    item.querySelector('.site-nav__link').setAttribute('aria-expanded', 'false');
  };
  nav.querySelectorAll('.site-nav__item--mega > .site-nav__link').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const item = btn.parentElement;
      const open = !item.classList.contains('is-open');
      nav.querySelectorAll('.site-nav__item.is-open').forEach((o) => { if (o !== item) closeItem(o); });
      item.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
  });
  nav.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const item = nav.querySelector('.site-nav__item.is-open');
    if (!item) return;
    closeItem(item);
    item.querySelector('.site-nav__link').focus();
  });
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target)) nav.querySelectorAll('.site-nav__item.is-open').forEach(closeItem);
  });

  // search modal
  const modal = document.getElementById('searchModal');
  const search = nav.querySelector('.search-link');
  if (modal && search) {
    const open = () => {
      modal.hidden = false;
      modal.removeAttribute('aria-hidden');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('role', 'dialog');
      document.body.classList.add('has-modal');
      requestAnimationFrame(() => requestAnimationFrame(() => modal.classList.add('is-open')));
      modal.focus();
    };
    const close = () => {
      modal.classList.remove('is-open');
      document.body.classList.remove('has-modal');
      modal.setAttribute('aria-hidden', 'true');
      modal.removeAttribute('aria-modal');
      setTimeout(() => { modal.hidden = true; }, 300);
    };
    search.addEventListener('click', (e) => {
      e.preventDefault();
      if (modal.hidden) open(); else close();
    });
    modal.querySelector('.search-modal__close').addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  }
})();
