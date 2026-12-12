const storageKey = 'remontpro.draft';

function readDraft() {
  try {
    const data = JSON.parse(sessionStorage.getItem(storageKey));
    if (data && Array.isArray(data.works) &&
        typeof data.area === 'string' && typeof data.rooms === 'string' &&
        typeof data.housing === 'string' && typeof data.repair === 'string') {
      return data;
    }
  } catch {
    // Если запись повреждена, начинаем с пустой формы.
  }
  return { area: '', rooms: '', housing: '', repair: '', works: [] };
}

const draft = readDraft();

function saveDraft() {
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(draft));
    return true;
  } catch {
    alert('Разрешите хранение данных в браузере, чтобы продолжить расчёт.');
    return false;
  }
}

// Этой же проверкой защищены прямые переходы к работам и смете.
function validate(data) {
  const errors = {};
  const area = String(data.area).trim().replace(',', '.');
  if (!/^\d+([.]\d)?$/.test(area)) {
    errors.area = 'Укажите площадь числом, не более одного знака после запятой.';
  } else if (Number(area) < 10 || Number(area) > 300) {
    errors.area = 'Введите от 10 до 300 м².';
  }
  if (!/^[1-8]$/.test(data.rooms)) errors.rooms = 'Выберите от 1 до 8 комнат.';
  if (!['new', 'old'].includes(data.housing)) errors.housing = 'Укажите тип жилья.';
  if (!repairs.includes(data.repair)) errors.repair = 'Выберите вид ремонта.';
  return errors;
}

const area = Number(String(draft.area).replace(',', '.'));
const rooms = Number(draft.rooms);
const repairIndex = repairs.indexOf(draft.repair);

function showSummary() {
  document.getElementById('flat-area').textContent = numberText(area) + ' м²';
  document.getElementById('flat-rooms').textContent = rooms;
  document.getElementById('flat-housing').textContent =
    draft.housing === 'new' ? 'Новостройка' : 'Вторичное';
  document.getElementById('flat-repair').textContent = draft.repair;
}

function unitPrice(work) {
  const unit = work.unit === 'точка' ? 'точку' : work.unit;
  return money(work.prices[repairIndex]) + '/' + unit;
}

// После возврата из кэша браузера проверяем актуальность черновика.
window.addEventListener('pageshow', event => {
  if (event.persisted) location.reload();
});
