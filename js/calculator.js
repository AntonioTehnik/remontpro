const form = document.getElementById('parameters');
const areaField = document.getElementById('area');
const roomField = document.getElementById('rooms');
const repairField = document.getElementById('repair');

for (const name of repairs) {
  repairField.add(new Option(name, name));
}

function restoreForm() {
  areaField.value = draft.area;
  roomField.value = draft.rooms;
  form.elements.housing.value = draft.housing;
  repairField.value = draft.repair;
}

function readForm() {
  draft.area = areaField.value.trim();
  draft.rooms = roomField.value;
  draft.housing = form.elements.housing.value;
  draft.repair = repairField.value;
}

function showError(key, message) {
  document.getElementById(key + '-error').textContent = message;
  const fields = key === 'housing' ? form.elements.housing : [document.getElementById(key)];
  for (const field of fields) {
    field.setAttribute('aria-invalid', String(Boolean(message)));
  }
}

restoreForm();
form.addEventListener('input', event => {
  readForm();
  showError(event.target.id || event.target.name, '');
  saveDraft();
});

form.addEventListener('submit', event => {
  event.preventDefault();
  readForm();
  const errors = validate(draft);
  for (const key of ['area', 'rooms', 'housing', 'repair']) {
    showError(key, errors[key] || '');
  }
  const invalid = form.querySelector('[aria-invalid="true"]');
  if (invalid) {
    invalid.focus();
    return;
  }
  if (saveDraft()) location.href = 'works.html';
});
