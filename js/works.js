const form = document.getElementById('works');
const list = document.getElementById('work-list');
const error = document.getElementById('works-error');

function showWorks() {
  showSummary();
  const adjectives = ['косметического', 'капитального', 'дизайнерского'];
  document.getElementById('repair-name').textContent = adjectives[repairIndex];

  for (const work of rates) {
    const label = document.createElement('label');
    label.className = 'work';
    label.innerHTML = `
      <input class="form-check-input" type="checkbox" value="${work.id}">
      <strong>${work.name}</strong>
      <span>${unitPrice(work)}</span>`;
    label.querySelector('input').checked = draft.works.includes(work.id);
    list.append(label);
  }
}

function readSelection() {
  const checked = list.querySelectorAll('input:checked');
  draft.works = Array.from(checked, input => input.value);
}

if (Object.keys(validate(draft)).length) {
  location.replace('calculator.html');
} else {
  showWorks();
}

list.addEventListener('change', () => {
  readSelection();
  error.textContent = '';
  saveDraft();
});

form.addEventListener('submit', event => {
  event.preventDefault();
  readSelection();
  if (draft.works.length === 0) {
    error.textContent = 'Выберите хотя бы одну работу.';
    list.querySelector('input').focus();
    return;
  }
  if (saveDraft()) location.href = 'estimate.html';
});
