const demo = document.querySelector('[data-quality-demo]');
const rows = [...demo.querySelectorAll('[data-sample-email]')];
const labels = demo.querySelector('[data-demo-labels]').dataset;
const controls = demo.querySelector('.demo-controls');
const run = demo.querySelector('[data-run]');
const reset = demo.querySelector('[data-reset]');
const filter = demo.querySelector('[data-filter]');
const note = demo.querySelector('[data-note]');
const filterLabel = filter.closest('label');

function applyFilter() {
  for (const row of rows) row.hidden = filter.checked && row.dataset.issue === 'false';
}

run.addEventListener('click', () => {
  const seen = new Set();
  let issues = 0;
  for (const row of rows) {
    const email = row.dataset.sampleEmail.trim().toLowerCase();
    let status = 'valid';
    if (!email) status = 'missing';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) status = 'invalid';
    else if (seen.has(email)) status = 'duplicate';
    else seen.add(email);

    const issue = status !== 'valid';
    row.dataset.issue = String(issue);
    row.querySelector('[data-status]').textContent = labels[status];
    if (issue) issues++;
  }
  reset.hidden = false;
  filterLabel.hidden = false;
  note.textContent = note.dataset.result.replace('{issues}', issues).replace('{total}', rows.length);
  applyFilter();
});

filter.addEventListener('change', applyFilter);
reset.addEventListener('click', () => {
  for (const row of rows) {
    row.hidden = false;
    delete row.dataset.issue;
    row.querySelector('[data-status]').textContent = labels.pending;
  }
  filter.checked = false;
  filterLabel.hidden = true;
  reset.hidden = true;
  note.textContent = '';
  run.focus();
});

controls.hidden = false;
