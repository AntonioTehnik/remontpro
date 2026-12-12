const selected = rates.filter(work => draft.works.includes(work.id));

function volume(id) {
  switch (id) {
    case 'demolition': return draft.housing === 'new' ? area * 0.2 : area;
    case 'walls': return area * 2;
    case 'floor':
    case 'ceiling': return area;
    case 'electric': return 4 * rooms + 2;
    case 'plumbing': return 1;
  }
}

function quantityText(work, quantity) {
  let unit = work.unit;
  // Возможные количества точек: 6, 10, 14, 18, 22, 26, 30, 34.
  if (unit === 'точка') {
    unit = quantity === 22 || quantity === 34 ? 'точки' : 'точек';
  }
  return numberText(quantity) + ' ' + unit;
}

function addRow(work, quantity, cost) {
  const row = document.getElementById('lines').insertRow();
  row.innerHTML = `
    <th scope="row">${work.name}</th>
    <td>${quantityText(work, quantity)}</td>
    <td>${unitPrice(work)}</td>
    <td>${money(cost)}</td>`;
}

function showEstimate() {
  let totalKopecks = 0;
  for (const work of selected) {
    const quantity = volume(work.id);
    const price = work.prices[repairIndex];
    const kopecks = Math.round(quantity * price * 100);
    totalKopecks += kopecks;
    addRow(work, quantity, kopecks / 100);
  }
  document.getElementById('total').textContent = money(totalKopecks / 100);
}

if (Object.keys(validate(draft)).length) {
  location.replace('calculator.html');
} else if (selected.length === 0) {
  location.replace('works.html');
} else {
  showSummary();
  showEstimate();
}

document.getElementById('reset').addEventListener('click', () => {
  sessionStorage.removeItem(storageKey);
  location.replace('calculator.html');
});
