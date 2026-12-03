/* canon.js — chrome behaviour of the mizuhobank.co.jp replica (no dependencies).
   Lifted from the source /common2024/js/script.js: class names, thresholds and
   timings are the source's.
   - header.is-fixed      IntersectionObserver on <header>, threshold 0
   - is-scrolldown-sp     scrolling down past one viewport height hides the SP bar
   - PC mega-menu         .header__pc-menu-btn--acd toggles its panel (+ overlay)
   - PC / SP login        dropdowns
   - SP menu              open (fade 150ms, then expand) / close, nested accordions
   - page-top button      .pagetop.is-show once scrolled */
(function () {
  'use strict';
  var header = document.querySelector('header.header');
  var overlay = document.querySelector('.drop-overlay');
  if (!header) return;

  /* header.is-fixed */
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { header.classList.toggle('is-fixed', !e.isIntersecting); });
    }, { threshold: 0 }).observe(header);
  }

  /* SP scroll-down hide (source: throttled 33ms; a trailing call keeps the last position honest) */
  var last = window.scrollY, lastT = 0, trail;
  function onSpScroll() {
    var y = window.scrollY;
    if (y > last) {
      if (y > window.innerHeight && !document.querySelector('.header__sp-menu.is-fade')) header.classList.add('is-scrolldown-sp');
    } else {
      header.classList.remove('is-scrolldown-sp');
    }
    last = y;
  }
  document.addEventListener('scroll', function () {
    var now = Date.now(); clearTimeout(trail);
    if (now - lastT >= 33) { lastT = now; onSpScroll(); } else trail = setTimeout(onSpScroll, 33);
  }, { passive: true });

  function showOverlay() { if (!overlay) return; overlay.classList.add('is-display'); setTimeout(function () { overlay.classList.add('is-fade'); }, 4); }
  function hideOverlay() { if (!overlay) return; overlay.classList.remove('is-fade'); overlay.classList.remove('is-display'); }

  /* PC mega-menu */
  var triggers = [].slice.call(header.querySelectorAll('.header__pc-menu-btn--acd'));
  var timer;
  function pcClose(withOverlay) {
    var closed = false;
    header.querySelectorAll('.header__pc-menu-body, .header__pc-menu-list, .header__pc-menu-item, .header__pc-menu-btn--acd').forEach(function (el) {
      if (el.classList.contains('is-open')) closed = true;
      el.classList.remove('is-open');
      if (el.classList.contains('header__pc-menu-body')) el.style.height = '';
      if (el.hasAttribute('aria-expanded')) el.setAttribute('aria-expanded', 'false');
    });
    if (withOverlay) { hideOverlay(); document.body.style.overflow = ''; }
    return closed;
  }
  function pcOpen(btn, speed) {
    var wait = pcClose(false) ? speed : 0;
    clearTimeout(timer);
    timer = setTimeout(function () {
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      btn.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true');
      btn.parentElement.classList.add('is-open');
      btn.parentElement.parentElement.classList.add('is-open');
      if (panel) { panel.classList.add('is-open'); panel.style.height = panel.firstElementChild.clientHeight + 'px'; }
    }, wait);
    showOverlay();
    document.body.style.overflow = 'hidden';
  }
  triggers.forEach(function (btn) {
    btn.addEventListener('mousedown', function (e) { e.preventDefault(); });
    btn.addEventListener('click', function () { btn.classList.contains('is-open') ? pcClose(true) : pcOpen(btn, 450); });
    btn.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); btn.click(); } });
  });
  header.querySelectorAll('.header__pc-menu-body-close').forEach(function (b) { b.addEventListener('click', function () { pcClose(true); }); });
  if (overlay) overlay.addEventListener('click', function () { pcClose(true); });

  /* login dropdowns (PC + SP bar): the header dims behind the panel (source .js-login-overlay set) */
  var loginOverlays = header.querySelectorAll('.header__pc-content, .header__pc-btn-takara, .header__sp-content, .header__sp-btn-menu');
  function loginShade(on) {
    loginOverlays.forEach(function (el) {
      if (on) {
        el.classList.add('is-login-show');
        setTimeout(function () { el.classList.add('is-fade'); }, 4);
        setTimeout(function () { el.classList.add('is-login-showed'); }, 300);
      } else {
        el.classList.remove('is-fade'); el.classList.remove('is-login-showed');
        setTimeout(function () { el.classList.remove('is-login-show'); }, 250);
      }
    });
    if (on) { showOverlay(); document.body.style.overflow = 'hidden'; } else { hideOverlay(); document.body.style.overflow = ''; }
  }
  var pcLoginBtn = header.querySelector('.header__pc-btn-login button');
  var pcLogin = header.querySelector('.header__pc-login');
  function pcLoginSet(open) {
    pcLogin.classList.toggle('is-active', open);
    pcLoginBtn.setAttribute('aria-expanded', String(open));
    loginShade(open);
  }
  if (pcLoginBtn && pcLogin) {
    pcLoginBtn.addEventListener('mousedown', function (e) { e.preventDefault(); });
    pcLoginBtn.addEventListener('click', function () { pcLoginSet(!pcLogin.classList.contains('is-active')); });
  }
  var spLoginBtn = header.querySelector('.header__sp-btn-login');
  var spLogin = header.querySelector('.header__sp-menu-login--head');
  if (spLoginBtn && spLogin) {
    spLoginBtn.addEventListener('click', function () {
      var open = !spLogin.classList.contains('is-active');
      spLogin.classList.toggle('is-active', open); loginShade(open);
    });
    spLoginBtn.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); spLoginBtn.click(); } });
  }
  loginOverlays.forEach(function (el) {
    el.addEventListener('click', function () {
      if (!el.classList.contains('is-login-showed')) return;
      if (pcLogin && pcLogin.classList.contains('is-active')) pcLoginSet(false);
      if (spLogin && spLogin.classList.contains('is-active')) { spLogin.classList.remove('is-active'); loginShade(false); }
    });
  });
  if (overlay) overlay.addEventListener('click', function () {
    if (pcLogin && pcLogin.classList.contains('is-active')) pcLoginSet(false);
    if (spLogin && spLogin.classList.contains('is-active')) { spLogin.classList.remove('is-active'); loginShade(false); }
  });

  /* SP menu */
  var spMenu = header.querySelector('.header__sp-menu');
  var spOpen = header.querySelector('.header__sp-btn-menu');
  var spClose = header.querySelector('.header__sp-menu-close');
  var spParts = header.querySelectorAll('.header__sp-menu .floating-menu, .header__sp-menu-btn');
  if (spMenu && spOpen) {
    spOpen.addEventListener('click', function () {
      spMenu.classList.add('is-fade'); spOpen.setAttribute('aria-expanded', 'true');
      if (overlay) { overlay.classList.add('is-display'); overlay.classList.add('is-fade'); }
      setTimeout(function () {
        spMenu.classList.add('is-active');
        spParts.forEach(function (el) { el.classList.add('is-active'); });
        document.body.style.overflow = 'hidden';
      }, 150);
    });
  }
  if (spMenu && spClose) {
    spClose.addEventListener('click', function () {
      spParts.forEach(function (el) { el.classList.remove('is-active'); });
      setTimeout(function () {
        spMenu.classList.remove('is-active');
        if (overlay) { overlay.classList.remove('is-fade'); setTimeout(function () { overlay.classList.remove('is-display'); }, 250); }
        setTimeout(function () { spMenu.classList.remove('is-fade'); spOpen && spOpen.setAttribute('aria-expanded', 'false'); }, 250);
        document.body.style.overflow = '';
      }, 200);
    });
  }
  [spOpen, spClose].forEach(function (el) {
    if (el) el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); } });
  });

  /* SP in-menu login dropdown */
  [['.header__sp-menu-btn-login', '.header__sp-menu-btn .header__sp-menu-login']].forEach(function (p) {
    var b = header.querySelector(p[0]), body = header.querySelector(p[1]);
    if (b && body) b.addEventListener('click', function () { b.classList.toggle('is-active'); body.classList.toggle('is-active'); });
  });

  /* SP menu accordions: one open per level */
  header.querySelectorAll('.floating-menu__list-acd-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.floating-menu__list-item');
      var list = item && item.parentElement;
      var body = btn.parentElement.nextElementSibling;
      if (list) [].forEach.call(list.children, function (li) {
        var other = li.querySelector(':scope > .floating-menu__list-acd-head > .floating-menu__list-acd-btn');
        if (other && other !== btn && other.classList.contains('is-active')) {
          other.classList.remove('is-active'); other.setAttribute('aria-expanded', 'false');
          other.parentElement.classList.remove('is-active');
          var ob = other.parentElement.nextElementSibling; if (ob) { ob.classList.remove('is-active'); ob.style.display = ''; }
        }
      });
      var open = !btn.classList.contains('is-active');
      btn.classList.toggle('is-active', open); btn.setAttribute('aria-expanded', String(open));
      btn.parentElement.classList.toggle('is-active', open);
      if (body) { body.classList.toggle('is-active', open); body.style.display = open ? 'block' : ''; }
    });
  });

  /* page-top button */
  var pagetop = document.querySelector('.pagetop');
  if (pagetop) {
    var onScroll = function () { pagetop.classList.toggle('is-show', window.scrollY >= window.innerHeight); }; /* source: shown after one viewport of scroll */
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    var link = pagetop.querySelector('a');
    if (link) link.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }
})();
