/* help.js — /help/* page behaviour (no dependencies). Shared by help-direct and its siblings.
   - Accordions (observed on live, motion/help-direct.json): clicking .section__accordion-switch toggles
     .is-active on its <dt> (icon rotates via CSS), .is-open on the following <dd> with a 0.3s height
     transition, and .is-active on the <dl> while any item is open.
   - SP menu current section (observed on live at 360): the header SP menu opens the branch holding the
     current page (body[data-current-path], else location.pathname) and marks its label --active.
   - Tabs (.section__tab, siblings): clicking .section__tab-item-inner moves .is-active / .is-show by index. */
(function () {
  'use strict';
  var DUR = 300;

  function open(body) {
    body.classList.add('is-open');
    var h = body.scrollHeight;
    body.style.overflow = 'hidden';
    body.style.height = '0px';
    body.style.transition = 'height ' + DUR + 'ms ease';
    body.offsetHeight; // eslint-disable-line no-unused-expressions
    body.style.height = h + 'px';
    setTimeout(function () { body.style.height = body.style.overflow = body.style.transition = ''; }, DUR);
  }
  function close(body) {
    body.style.overflow = 'hidden';
    body.style.height = body.scrollHeight + 'px';
    body.style.transition = 'height ' + DUR + 'ms ease';
    body.offsetHeight; // eslint-disable-line no-unused-expressions
    body.style.height = '0px';
    setTimeout(function () {
      body.classList.remove('is-open');
      body.style.height = body.style.overflow = body.style.transition = '';
    }, DUR);
  }

  document.querySelectorAll('.section__accordion-switch').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var head = btn.closest('.section__accordion-head');
      var body = head && head.nextElementSibling;
      if (!body || !body.classList.contains('section__accordion-body')) return;
      var willOpen = !head.classList.contains('is-active');
      head.classList.toggle('is-active', willOpen);
      btn.setAttribute('aria-expanded', String(willOpen));
      if (willOpen) open(body); else close(body);
      var dl = head.closest('.section__accordion');
      if (dl) dl.classList.toggle('is-active', !!dl.querySelector('.section__accordion-head.is-active'));
    });
  });

  var norm = function (u) { return u.replace(/[?#].*$/, '').replace(/index\.html$/, ''); };
  var here = norm(document.body.getAttribute('data-current-path') || location.pathname);
  var cur = [].find.call(document.querySelectorAll('.header__sp-menu .floating-menu__list-label > a'), function (a) {
    return norm(a.getAttribute('href') || '') === here;
  });
  if (cur) {
    var label = cur.parentElement;
    if (!label.classList.contains('floating-menu__list-acd-head')) label.classList.add('floating-menu__list-label--active');
    for (var body = label.closest('.floating-menu__list-acd-body'); body; body = body.parentElement.closest('.floating-menu__list-acd-body')) {
      body.classList.add('is-active');
      body.style.display = 'block';
      var b = body.previousElementSibling && body.previousElementSibling.querySelector('.floating-menu__list-acd-btn');
      if (b) { b.classList.add('is-active'); b.setAttribute('aria-expanded', 'true'); }
    }
    /* live scrolls the SP menu so the open top-level branch starts at the top of the menu */
    var menu = cur.closest('.header__sp-menu');
    var top = cur.closest('.floating-menu__list-wrap > .floating-menu__list > .floating-menu__list-item');
    if (menu && top) menu.scrollTop = top.offsetTop;
  }

  document.querySelectorAll('.section__tab').forEach(function (tab) {
    var items = tab.querySelectorAll('.section__tab-item');
    var bodies = tab.querySelectorAll('.section__tab-body');
    items.forEach(function (item, i) {
      var btn = item.querySelector('.section__tab-item-inner');
      if (!btn) return;
      btn.addEventListener('click', function () {
        items.forEach(function (x, j) { x.classList.toggle('is-active', j === i); });
        bodies.forEach(function (b, j) { b.classList.toggle('is-show', j === i); });
      });
    });
  });
})();
