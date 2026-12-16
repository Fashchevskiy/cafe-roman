export function formatPhone(value) {
  let d = value.replace(/\D/g, '')
  if (d.startsWith('0')) d = '38' + d
  else if (d === '8') d = '38'
  else if (d.startsWith('80')) d = '3' + d
  else if (d && !d.startsWith('3')) d = '380' + d
  d = d.slice(0, 12)
  const parts = [d.slice(0, 3), d.slice(3, 5), d.slice(5, 8), d.slice(8, 10), d.slice(10, 12)].filter(Boolean)
  return parts.length ? '+' + parts.join(' ') : ''
}

export const isValidPhone = (value) => value.replace(/\D/g, '').length === 12