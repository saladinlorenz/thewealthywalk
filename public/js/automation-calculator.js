const calculator = document.querySelector('[data-automation-calculator]');
const fields = calculator.querySelectorAll('input');
const result = calculator.querySelector('output');
const formatter = new Intl.NumberFormat(document.documentElement.lang, {
  maximumFractionDigits: 1
});

function updateEstimate() {
  const [hours, share] = fields;
  if ([hours, share].some(field => !field.validity.valid || field.value === '')) {
    result.value = '—';
    return;
  }
  result.value = formatter.format(hours.valueAsNumber * share.valueAsNumber / 100 * 52 / 12);
}

calculator.addEventListener('input', updateEstimate);
updateEstimate();
