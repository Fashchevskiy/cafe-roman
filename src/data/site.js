export const site = {
  name: 'Роман',
  fullName: 'Кафе «Роман»',
  slogan: 'Кава, випічка і довгі розмови',
  address: 'м. Київ, вул. Приклад',
  street: 'вул. Приклад',
  city: 'Київ',
  url: 'https://cafe-roman.example',
  phone: '+380 00 000 00 00',
  email: 'hello@cafe-roman.ua',
  timezone: 'Europe/Kyiv',
  hours: { open: 8, close: 21 },
  instagram: 'https://instagram.com/',
  demo: true,
}

export const formatHours = ({ open, close }) =>
  `${String(open).padStart(2, '0')}:00–${String(close).padStart(2, '0')}:00`
