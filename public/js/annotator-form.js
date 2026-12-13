(function () {
  const form = document.querySelector('[data-annotator-form]');
  if (!form) return;
  const steps = Array.from(form.querySelectorAll('[data-step]'));
  const progress = form.querySelector('[data-progress]');
  const languageList = form.querySelector('[data-language-list]');
  const languageTemplate = form.querySelector('[data-language-template]');
  let current = 0;

  function showStep(index) {
    current = index;
    steps.forEach((step, i) => {
      step.hidden = i !== current;
      step.classList.toggle('is-active', i === current);
    });
    form.querySelectorAll('[data-step-number]').forEach((item, i) => item.setAttribute('aria-current', i === current ? 'step' : 'false'));
    progress.value = current + 1;
    progress.max = steps.length;
    const label = form.querySelector('[data-progress-label]');
    if (label) label.textContent = (current + 1) + ' / ' + steps.length;
  }

  function validateStep() {
    const fields = steps[current].querySelectorAll('input, select, textarea');
    for (const field of fields) {
      if (!field.checkValidity()) {
        field.reportValidity();
        return false;
      }
    }
    if (current === 1 && !languageList.querySelector('[name="language"]')) {
      languageList.querySelector('input')?.reportValidity();
      return false;
    }
    if (current === 2 && !steps[current].querySelector('input[name="skill"]:checked')) {
      steps[current].querySelector('input[name="skill"]')?.focus();
      return false;
    }
    return true;
  }

  form.addEventListener('click', event => {
    const next = event.target.closest('[data-next]');
    const back = event.target.closest('[data-back]');
    if (next) {
      event.preventDefault();
      if (validateStep() && current < steps.length - 1) showStep(current + 1);
    }
    if (back) {
      event.preventDefault();
      if (current > 0) showStep(current - 1);
    }
    const addLanguage = event.target.closest('[data-add-language]');
    if (addLanguage) {
      event.preventDefault();
      const fragment = languageTemplate.content.cloneNode(true);
      languageList.appendChild(fragment);
    }
    const removeLanguage = event.target.closest('[data-remove-language]');
    if (removeLanguage) {
      event.preventDefault();
      const rows = languageList.querySelectorAll('.language-row');
      if (rows.length > 1) removeLanguage.closest('.language-row').remove();
    }
  });

  form.addEventListener('submit', event => {
    if (!validateStep()) event.preventDefault();
    const file = form.querySelector('input[type="file"]')?.files[0];
    if (file && file.size > 5 * 1024 * 1024) {
      event.preventDefault();
      file.setCustomValidity(form.dataset.fileTooLarge || 'File too large');
      file.reportValidity();
    }
  });

  form.addEventListener('change', event => {
    if (event.target.name === 'skill') {
      const required = form.querySelector('[name="skillsRequired"]');
      if (required) required.value = form.querySelectorAll('input[name="skill"]:checked').length ? 'selected' : '';
    }
  });

  showStep(0);
}());
