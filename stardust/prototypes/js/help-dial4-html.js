/* help-dial4-html.js — video thumbnail → modal (observed on live: the J-Stream thumbnail opens an
   .eqp-modal overlay whose content zooms in). Esc, backdrop click and the close button dismiss it. */
(function () {
  'use strict';
  document.querySelectorAll('.movie-player').forEach(function (player) {
    var thumb = player.querySelector('.movie-player__thumb');
    var dlg = document.createElement('dialog');
    dlg.className = 'movie-modal';
    dlg.setAttribute('aria-label', '動画');
    dlg.innerHTML = '<div class="movie-modal__content"><button class="movie-modal__close" type="button" aria-label="閉じる">×</button><img alt=""></div>';
    dlg.querySelector('img').src = thumb ? thumb.src : '';
    document.body.appendChild(dlg);
    var open = function () { if (!dlg.open) dlg.showModal(); };
    player.addEventListener('click', open);
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg || e.target.closest('.movie-modal__close')) dlg.close();
    });
  });
})();
