/* help-hub.js — /help/ hub only. Live opens the SP-menu branch OF the current page when that page is itself a
   branch head (困ったときは): label gets --active and its own sub-list is shown. help.js only opens ancestors of
   the current link, so this completes it for the hub (would be a natural help.js extension — see report). */
(function () {
  'use strict';
  var label = document.querySelector('.header__sp-menu .floating-menu__list-label.floating-menu__list-acd-head > a[href^="/help/index.html"]');
  if (!label) return;
  label = label.parentElement;
  label.classList.add('floating-menu__list-label--active');
  var body = label.nextElementSibling;
  if (body && body.classList.contains('floating-menu__list-acd-body')) {
    body.classList.add('is-active');
    body.style.display = 'block';
    var b = label.querySelector('.floating-menu__list-acd-btn');
    if (b) { b.classList.add('is-active'); b.setAttribute('aria-expanded', 'true'); }
  }
  var menu = label.closest('.header__sp-menu');
  var top = label.closest('.floating-menu__list-wrap > .floating-menu__list > .floating-menu__list-item');
  /* live (chrome-parity @360) leaves the hub's open branch 68px lower than help.js's top.offsetTop scroll */
  if (menu && top) menu.scrollTop = Math.max(0, top.offsetTop - 68);
})();
