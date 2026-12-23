(function () {
  const form = document.querySelector('[data-annotator-form]');
  const key = 'ww-recruit-session-v1';
  if (!form) {
    if (document.querySelector('[data-received]')) {
      try { sessionStorage.removeItem(key); } catch {}
    }
    return;
  }
  const fr = document.documentElement.lang === 'fr';
  const steps = [...form.querySelectorAll('[data-step]')];
  const list = form.querySelector('[data-language-list]');
  const feedback = form.querySelector('[data-feedback]');
  const fields = form.elements;
  const add = () => list.append(form.querySelector('template').content.cloneNode(true));
  const submit = form.querySelector('[type=submit]');
  const original = submit.textContent;
  let current = 0;
  let busy = false;
  function show(index, scroll = true) {
    current = index;
    feedback.hidden = true;
    steps.forEach((step, i) => {
      step.hidden = i !== index;
      step.classList.toggle('is-active', i === index);
    });
    form.querySelectorAll('[data-step-number]').forEach((el,i) => el.setAttribute('aria-current', i === index ? 'step' : 'false'));
    form.querySelector('progress').value = index + 1;
    form.querySelector('[data-progress-label]').textContent = (fr ? 'Étape ' : 'Step ') + (index + 1) + ' / ' + steps.length;
    if (index === 5) {
      form.querySelector('[data-review]').textContent = [fields.namedItem('name').value,fields.email.value,fields.country.value,
        ...new FormData(form).getAll('language'),fields.primarySpecialty.selectedOptions[0]?.textContent,fields.hours.value + (fr ? ' h / semaine' : ' h / week')].join(' · ');
    }
    if (scroll) {
      const legend = steps[index].querySelector('legend');
      legend.tabIndex = -1;
      legend.focus({preventScroll:true});
      form.scrollIntoView({block:'start'});
    }
  }
  function validate(i) {
    for (const el of steps[i].querySelectorAll('input,select,textarea')) {
      let msg = '';
      const value = el.value.trim();
      if (el.required && !value) msg = fr ? 'Remplissez ce champ.' : 'Complete this field.';
      if (['name','language'].includes(el.name) && value.length < 2) msg = fr ? 'Entrez au moins deux caractères.' : 'Enter at least two characters.';
      if (el.name === 'adult' && value === 'no') msg = fr ? 'Vous devez avoir au moins 18 ans.' : 'You must be at least 18.';
      if (el.name === 'skill' && !form.querySelector('[name=skill]:checked')) msg = fr ? 'Cochez au moins une tâche.' : 'Select at least one task.';
      if (el.name === 'cv' && el.files.length) {
        if (el.files[0].size > 5242880) msg = form.dataset.fileTooLarge;
        else if (!/\.(pdf|docx)$/i.test(value)) msg = fr ? 'Joignez un PDF ou DOCX.' : 'Attach a PDF or DOCX.';
      }
      if (el.name === 'password' && (value !== el.value || value.length < 12 || !/[a-z]/.test(value) || !/[A-Z]/.test(value) || !/\d/.test(value) || !/[^a-z0-9]/i.test(value))) msg = document.querySelector('#candidate-password-rules').textContent;
      if (el.name === 'passwordConfirmation' && el.value !== fields.password.value) msg = fr ? 'Les mots de passe diffèrent.' : 'Passwords do not match.';
      el.setCustomValidity(msg);
      if (!el.checkValidity()) {
        if (current !== i) show(i);
        if (el.closest('details')) el.closest('details').open = true;
        feedback.textContent = msg || el.validationMessage;
        feedback.hidden = false;
        el.focus();
        el.reportValidity();
        return false;
      }
    }
    return true;
  }
  // Keep only non-secret fields in this tab, never passwords, attachments or consent.
  const draftFields = () => [...form.querySelectorAll('fieldset:not(:last-of-type) input,fieldset:not(:last-of-type) select,fieldset:not(:last-of-type) textarea')]
    .filter(el => !['file','password','hidden'].includes(el.type) && !el.name.includes('onsent'));
  function save() {
    try {
      sessionStorage.setItem(key, JSON.stringify({time:Date.now(),current, rows:list.children.length,
        entries:draftFields().map(el => [el.name,el.type === 'checkbox' ? el.checked : el.value])}));
    } catch {}
  }
  let start = 0;
  const error = document.querySelector('.form-error');
  if (error) error.scrollIntoView({block:'center'});
  try {
    const draft = JSON.parse(sessionStorage.getItem(key));
    if (draft && Date.now()-draft.time < 3600000 && draft.rows <= 20) {
      if (!error || !fields.email.value) {
        while (list.children.length < draft.rows) add();
        draftFields().forEach((el,i) => {
          const entry = draft.entries[i];
          if (entry?.[0] === el.name) {
            if (el.type === 'checkbox') el.checked = entry[1];
            else el.value = entry[1];
          }
        });
      }
      start = draft.current;
    } else sessionStorage.removeItem(key);
  } catch {}
  if (!fields.timezone.value) fields.timezone.value = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  function languages() {
    [...list.children].forEach((row,i)=>{
      row.querySelectorAll('.form-group').forEach(group=>{
        const field=group.querySelector('input,select');
        const label=group.querySelector('label');
        if (!field || !label) return;
        field.id='language-'+i+'-'+field.name;
        label.htmlFor=field.id;
      });
    });
    list.querySelectorAll('[data-remove-language]').forEach(b => b.hidden = list.children.length === 1);
    form.querySelector('[data-add-language]').disabled = list.children.length >= 20;
  }
  if (fields.city.value || fields.whatsapp.value) fields.city.closest('details').open = true;
  for (const input of form.querySelectorAll('input[type=password]')) {
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'see-password';
    toggle.textContent = fr ? 'Afficher' : 'Show';
    toggle.setAttribute('aria-controls',input.id);
    toggle.addEventListener('click',()=>{
      const reveal = input.type === 'password';
      input.type = reveal ? 'text' : 'password';
      toggle.textContent = reveal ? (fr ? 'Masquer' : 'Hide') : (fr ? 'Afficher' : 'Show');
    });
    input.after(toggle);
  }
  languages();
  show(start,false);
  form.addEventListener('input', e => {
    e.target.setCustomValidity?.('');
    feedback.hidden = true;
    save();
  });
  form.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (!btn || busy) return;
    if (btn.hasAttribute('data-next') && validate(current)) show(current+1);
    if (btn.hasAttribute('data-back')) show(current-1);
    if (btn.hasAttribute('data-add-language')) {
      add();
      list.lastElementChild.querySelector('input').focus();
    }
    if (btn.hasAttribute('data-remove-language') && list.children.length > 1) btn.closest('.language-row').remove();
    languages();
    save();
  });
  form.addEventListener('submit', e => {
    if (busy || current !== steps.length-1) {
      e.preventDefault();
      if (!busy && validate(current)) { show(current+1); save(); }
      return;
    }
    for (let i=0; i<steps.length; i++) if (!validate(i)) { e.preventDefault(); return; }
    save();
    busy = true;
    submit.disabled = true;
    submit.textContent = fr ? 'Envoi en cours…' : 'Sending…';
  });
  window.addEventListener('pageshow', () => {
    busy = false;
    submit.disabled = false;
    submit.textContent = original;
  });
}());
