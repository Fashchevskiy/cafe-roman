export const categories = ['Кава', 'Напої', 'Десерти']

export const menu = [
  { id: 'espresso', cat: 'Кава', name: 'Еспресо', size: '30 мл', price: 45, icon: 'small', ingredients: 'Свіжомелена арабіка, вода' },
  { id: 'americano', cat: 'Кава', name: 'Американо', size: '200 мл', price: 55, icon: 'cup', ingredients: 'Еспресо, гаряча вода' },
  { id: 'cappuccino', cat: 'Кава', name: 'Капучино', size: '250 мл', price: 75, icon: 'cup', badge: 'Хіт', ingredients: 'Еспресо, молоко, молочна піна' },
  { id: 'latte', cat: 'Кава', name: 'Лате', size: '300 мл', price: 85, icon: 'glass', ingredients: 'Еспресо, молоко, легка піна' },
  { id: 'raf', cat: 'Кава', name: 'Раф ванільний', size: '300 мл', price: 95, icon: 'glass', badge: 'Нове', ingredients: 'Еспресо, вершки, ванільний цукор' },
  { id: 'cacao', cat: 'Напої', name: 'Какао', size: '300 мл', price: 80, icon: 'cup', ingredients: 'Какао, молоко, маршмелоу' },
  { id: 'tea', cat: 'Напої', name: 'Чай листовий', size: '400 мл', price: 60, icon: 'pot', ingredients: 'Листовий чай на вибір, гаряча вода' },
  { id: 'lemonade', cat: 'Напої', name: 'Лимонад', size: '350 мл', price: 70, icon: 'lemon', ingredients: 'Лимон, м’ята, цукор, содова' },
  { id: 'croissant', cat: 'Десерти', name: 'Круасан', size: '90 г', price: 65, icon: 'croissant', ingredients: 'Борошно, масло, дріжджі, цукор, сіль' },
  { id: 'cheesecake', cat: 'Десерти', name: 'Чизкейк', size: '130 г', price: 120, icon: 'cake', badge: 'Хіт', ingredients: 'Вершковий сир, печиво, масло, яйця, цукор' },
  { id: 'tiramisu', cat: 'Десерти', name: 'Тірамісу', size: '140 г', price: 130, icon: 'cake', ingredients: 'Маскарпоне, савоярді, еспресо, какао' },
  { id: 'bun', cat: 'Десерти', name: 'Булочка з корицею', size: '110 г', price: 70, icon: 'bun', ingredients: 'Борошно, масло, кориця, цукор, глазур' },
]

export const formatPrice = (n) => `${n} ₴`

export const extras = {
  'Кава': [
    { id: 'plant-milk', name: 'Рослинне молоко', price: 20 },
    { id: 'vanilla-syrup', name: 'Ванільний сироп', price: 15 },
    { id: 'double-shot', name: 'Подвійний шот', price: 20 },
  ],
  'Напої': [
    { id: 'honey', name: 'Мед', price: 15 },
    { id: 'lemon', name: 'Лимон', price: 5 },
    { id: 'ginger', name: 'Імбир', price: 10 },
  ],
  'Десерти': [
    { id: 'ice-cream', name: 'Кулька морозива', price: 35 },
    { id: 'choc-topping', name: 'Шоколадний топінг', price: 15 },
    { id: 'berries', name: 'Свіжі ягоди', price: 30 },
  ],
}