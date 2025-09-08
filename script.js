const toggle = document.getElementById('billing');
const plans = document.querySelectorAll('#plans .card');

function updatePrices() {
  const yearly = toggle.checked;
  plans.forEach(card => {
    const amountEl = card.querySelector('.amount');
    const periodEl = card.querySelector('.period');
    const month = +card.dataset.month;
    const year = +card.dataset.year;
    amountEl.textContent = yearly ? year.toLocaleString('en-IN') : month.toLocaleString('en-IN');
    periodEl.textContent = yearly ? 'year' : 'month';
  });
  document.getElementById('save-pill').style.opacity = yearly ? 1 : 0.4;
}

toggle.addEventListener('change', updatePrices);
updatePrices();
