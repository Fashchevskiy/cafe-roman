import { site } from '../data/site'

const pad = (n) => String(n).padStart(2, '0')
const toHHMM = (m) => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`

export function minutesNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: site.timezone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date())
  const get = (type) => Number(parts.find((p) => p.type === type).value)
  return get('hour') * 60 + get('minute')
}

export function getPickupSlots(step = 15, lead = 20) {
  const open = site.hours.open * 60
  const close = site.hours.close * 60
  const now = minutesNow()
  const first = Math.ceil(Math.max(now + lead, open) / step) * step

  const build = (from) => {
    const out = []
    for (let t = from; t <= close - step; t += step) out.push(toHHMM(t))
    return out
  }

  const today = build(first)
  if (today.length) return { day: 'today', slots: today, openNow: now >= open && now < close }
  return { day: 'tomorrow', slots: build(Math.ceil(open / step) * step), openNow: false }
}