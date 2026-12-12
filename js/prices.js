const header = document.getElementById('price-head');
const table = document.getElementById('price-list');

for (const name of repairs) {
  const cell = document.createElement('th');
  cell.textContent = name;
  header.append(cell);
}

for (const work of rates) {
  const row = table.insertRow();
  const unit = work.unit.endsWith('.') ? work.unit : work.unit + '.';
  row.innerHTML = `
    <th scope="row">${work.name}
      <small>${work.description} <span>Единица — ${unit}</span></small>
    </th>
    <td>${work.unit}</td>`;

  for (let i = 0; i < repairs.length; i++) {
    const cell = row.insertCell();
    cell.dataset.repair = repairs[i];
    cell.textContent = money(work.prices[i]);
  }
}
