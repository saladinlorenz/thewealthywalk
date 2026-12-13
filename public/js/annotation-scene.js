document.querySelectorAll('[data-scene-toggle]').forEach(button => {
  button.addEventListener('click', () => {
    const enabled = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(enabled));
    button.closest('.annotation-scene').classList.toggle('labels-hidden', !enabled);
  });
});
