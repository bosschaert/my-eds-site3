// Team tabs — mirrors the source script.js: a click activates its button and panel.
document.querySelectorAll('.tabs-section').forEach((section) => {
  const buttons = [...section.querySelectorAll('.tab-buttons button')];
  const panels = [...section.querySelectorAll('.tab-content')];
  buttons.forEach((button, idx) => {
    button.addEventListener('click', () => {
      buttons.forEach((b, i) => b.classList.toggle('active', i === idx));
      panels.forEach((p, i) => p.classList.toggle('active', i === idx));
    });
  });
});
