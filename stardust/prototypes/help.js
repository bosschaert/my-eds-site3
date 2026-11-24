/* DAT replica — SUPPORT archetype behaviour (help → /support).
   Search form: empty submit shows the inline "Please enter a search term." error (live #search-error). */
(function () {
  const form = document.querySelector('.s-search');
  if (!form) return;
  const input = form.querySelector('input');
  const err = form.querySelector('.s-search__error');
  form.addEventListener('submit', (e) => {
    if (!input.value.trim()) { e.preventDefault(); err.hidden = false; err.style.display = 'block'; }
  });
}());
