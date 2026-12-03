/* index.js — home behaviour of the mizuhobank.co.jp replica (no dependencies).
   Re-implements what the source ran through Swiper 8 + /top/js/script.js:
   - key-visual carousel: autoplay 5000ms, speed 500ms, loop, bullets, pause/play
   - campaign carousel: autoplay 5000ms, speed 300ms, loop, centred slides, prev/next, bullets, pause/play
   - news tabs (.section__tab-item.is-active / .section__tab-body.is-show)
   - blue-link background: .top-bg.is-show once .top-pickupservice passes the
     viewport top (rect1 swaps out), as /top/js/script.js. */
(function () {
  'use strict';

  function carousel(root, o) {
    var track = root.querySelector(o.track);
    if (!track) return;
    var slides = [].slice.call(track.querySelectorAll(o.slide + ':not(.' + o.cloneClass + ')'));
    var bullets = [].slice.call(root.querySelectorAll(o.bullet));
    var pause = root.querySelector(o.pause);
    var n = slides.length, i = 0, timer = null, running = true;
    // presentational loop clones (no text, no links): one trailing copy of the first slides
    if (o.trailingClones) {
      for (var k = 0; k < o.trailingClones; k++) {
        var c = document.createElement('div');
        c.className = slides[0].className.replace(/\bis-active\b/, '') + ' ' + o.cloneClass;
        c.setAttribute('aria-hidden', 'true');
        var img = slides[k % n].querySelector('img');
        if (img) { var ci = document.createElement('img'); ci.src = img.getAttribute('src'); ci.alt = ''; c.appendChild(ci); }
        track.appendChild(c);
      }
    }
    var lead = track.querySelectorAll(o.slide + '.' + o.cloneClass).length - (o.trailingClones || 0);
    function step() { var s = slides[0]; var cs = getComputedStyle(s); return s.getBoundingClientRect().width + parseFloat(cs.marginRight || 0); }
    function base() { return o.centered ? (root.clientWidth - slides[0].getBoundingClientRect().width) / 2 - lead * step() : 0; }
    function place(idx, animate) {
      track.style.transitionDuration = animate ? o.speed + 'ms' : '0ms';
      track.style.transform = 'translateX(' + (base() - idx * step()) + 'px)';
    }
    function go(next) {
      var wrapped = next === n;               // last → first: slide to the trailing clone, then snap back
      var target = next < 0 ? n - 1 : next;
      if (next < 0) place(n, false), track.offsetWidth;
      slides[i].classList.remove('is-active');
      i = wrapped ? 0 : target;
      slides[i].classList.add('is-active');
      bullets.forEach(function (b, bi) { b.classList.toggle('is-active', bi === i); if (bi === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      place(wrapped ? n : i, true);
      if (wrapped) setTimeout(function () { place(0, false); }, o.speed);
    }
    function start() { stop(); timer = setInterval(function () { go(i + 1); }, o.delay); running = true; if (pause) { pause.classList.remove('is-stop'); pause.setAttribute('aria-label', '自動再生を停止'); } }
    function stop() { clearInterval(timer); timer = null; }
    bullets.forEach(function (b, bi) { b.addEventListener('click', function () { go(bi); if (running) start(); }); });
    var prev = root.querySelector(o.prev), next = root.querySelector(o.next);
    if (prev) prev.addEventListener('click', function () { go(i - 1); if (running) start(); });
    if (next) next.addEventListener('click', function () { go(i + 1); if (running) start(); });
    if (pause) pause.addEventListener('click', function () {
      if (running) { stop(); running = false; pause.classList.add('is-stop'); pause.setAttribute('aria-label', '自動再生を開始'); } else start();
    });
    window.addEventListener('resize', function () { place(i, false); });
    if (o.centered) place(0, false); else track.style.transform = '';
    start();
  }

  window.addEventListener('load', function () {
    var kv = document.querySelector('.top-keyvisual-carousel');
    if (kv) carousel(kv, { track: '.top-keyvisual-carousel__inner', slide: '.top-keyvisual-content', bullet: '.top-keyvisual-carousel__bullet',
      pause: '.top-keyvisual-carousel__button-pouse', prev: '.top-keyvisual-carousel__button-prev', next: '.top-keyvisual-carousel__button-next',
      cloneClass: 'top-keyvisual-content--clone', trailingClones: 0, centered: false, speed: 500, delay: 5000 });
    var cp = document.querySelector('.campaign-carousel');
    if (cp) carousel(cp, { track: '.campaign-carousel__inner', slide: '.campaign-carousel__item', bullet: '.campaign-carousel__bullet',
      pause: '.campaign-carousel__button-pouse', prev: '.campaign-carousel__button-prev', next: '.campaign-carousel__button-next',
      cloneClass: 'campaign-carousel__item--clone', trailingClones: 2, centered: true, speed: 300, delay: 5000 });
  });

  /* news tabs */
  document.querySelectorAll('.top-news__tab').forEach(function (tab) {
    var btns = tab.querySelectorAll('.section__tab-item-inner');
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        btns.forEach(function (b) {
          var on = b === btn;
          b.parentElement.classList.toggle('is-active', on);
          b.setAttribute('aria-selected', String(on));
          var panel = document.getElementById(b.getAttribute('aria-controls'));
          if (panel) panel.classList.toggle('is-show', on);
        });
      });
    });
  });

  /* blue-link background layers */
  var bg = document.querySelector('.top-bg'), pick = document.querySelector('.top-pickupservice'), rect1 = document.querySelector('.top-rect1');
  if (bg && pick && rect1) {
    window.addEventListener('scroll', function () {
      if (pick.getBoundingClientRect().top < 0) {
        bg.classList.add('is-show'); bg.classList.remove('hide-immd'); rect1.classList.remove('is-show');
      } else {
        if (bg.classList.contains('is-show')) bg.classList.add('hide-immd');
        bg.classList.remove('is-show'); rect1.classList.add('is-show');
      }
    }, { passive: true });
  }
})();
