// Порядок цен в каждой строке совпадает с порядком видов ремонта.
const repairs = ['Косметический', 'Капитальный', 'Дизайнерский'];
const rates = [
  {
    id: 'demolition', name: 'Демонтажные работы', unit: 'м²',
    description: 'Удаление прежних покрытий.',
    prices: [250, 250, 250]
  },
  {
    id: 'walls', name: 'Отделка стен', unit: 'м²',
    description: 'Подготовка и отделка стен.',
    prices: [450, 650, 900]
  },
  {
    id: 'floor', name: 'Ремонт пола', unit: 'м²',
    description: 'Устройство покрытия пола.',
    prices: [500, 700, 1000]
  },
  {
    id: 'ceiling', name: 'Отделка потолка', unit: 'м²',
    description: 'Отделочные работы на потолке.',
    prices: [300, 500, 750]
  },
  {
    id: 'electric', name: 'Электромонтажные работы', unit: 'точка',
    description: 'Монтаж электрических точек.',
    prices: [550, 750, 950]
  },
  {
    id: 'plumbing', name: 'Сантехнические работы', unit: 'компл.',
    description: 'Подключение мойки, умывальника и унитаза.',
    prices: [4500, 6500, 8500]
  }
];

function numberText(value) {
  return value.toLocaleString('ru-RU', { maximumFractionDigits: 2 });
}

function money(value) {
  return numberText(value) + ' ₽';
}
