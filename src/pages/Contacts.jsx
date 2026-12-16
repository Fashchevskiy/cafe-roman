import { useState } from 'react'
import { motion } from 'motion/react'
import Reveal from '../components/Reveal.jsx'
import OpenStatus from '../components/OpenStatus.jsx'
import { formatHours, site } from '../data/site'
import { kyivWeekday } from '../lib/time.js'
import { useSeo } from '../hooks/useSeo.js'

const days = ['Понеділок', 'Вівторок', 'Середа', 'Четвер', 'П’ятниця', 'Субота', 'Неділя']

const icons = {
  pin: (
    <>
      <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </>
  ),
  insta: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" />
    </>
  ),
}

function Row({ icon, label, href, external, children }) {
  return (
    <div className="flex items-start gap-4 py-5">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-caramel/40 text-caramel">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {icon}
        </svg>
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cream/45">{label}</p>
        <p className="mt-1 text-lg">
          {href ? (
            <a
              href={href}
              {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
              className="transition-colors hover:text-caramel"
            >
              {children}
            </a>
          ) : (
            children
          )}
        </p>
      </div>
    </div>
  )
}

export default function Contacts() {
      useSeo({
    title: 'Контакти',
    description: 'Адреса, телефон і години роботи кафе «Роман». Карта та маршрут.',
    path: '/contacts',
  })
  const [today] = useState(kyivWeekday)
  const encoded = encodeURIComponent(site.address)
  const mapSrc = `https://www.google.com/maps?q=${encoded}&output=embed`
  const routeHref = `https://www.google.com/maps/dir/?api=1&destination=${encoded}`

  return (
    <section className="mx-auto max-w-7xl px-6 pb-8 pt-40">
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex items-center gap-4 text-sm font-semibold uppercase tracking-[0.35em] text-caramel"
      >
        <span className="h-px w-12 bg-caramel" />
        Як нас знайти
      </motion.p>

      <h1 className="mt-6 font-display text-[clamp(3rem,8vw,7rem)] font-medium uppercase leading-[1.02] tracking-wide">
        {['Завітайте', 'до нас'].map((w, i) => (
          <span key={w} className="mr-[0.25em] inline-block overflow-hidden pb-2 align-bottom">
            <motion.span
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className={`inline-block ${i === 1 ? 'italic text-caramel' : ''}`}
            >
              {w}
            </motion.span>
          </span>
        ))}
      </h1>

      <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6">
          <Reveal className="glass divide-y divide-white/10 rounded-3xl px-6 sm:px-8">
            <Row icon={icons.pin} label="Адреса">{site.address}</Row>
            <Row icon={icons.phone} label="Телефон" href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</Row>
            <Row icon={icons.mail} label="Пошта" href={`mailto:${site.email}`}>{site.email}</Row>
            <Row icon={icons.insta} label="Instagram" href={site.instagram} external>Слідкуйте за новинами</Row>
          </Reveal>

          <Reveal delay={0.1} className="glass rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-2xl font-medium uppercase tracking-wide">Години роботи</h2>
              <OpenStatus className="text-sm text-cream/70" />
            </div>
            <ul className="mt-5 divide-y divide-white/10">
              {days.map((d, i) => (
                <li
                  key={d}
                  className={`flex items-center justify-between py-3 text-sm ${
                    i === today ? 'font-semibold text-caramel' : 'text-cream/70'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    {d}
                    {i === today && (
                      <span className="rounded-full bg-caramel/15 px-2 py-0.5 text-[10px] uppercase tracking-wider">
                        сьогодні
                      </span>
                    )}
                  </span>
                  <span>{formatHours(site.hours)}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="flex flex-col gap-5">
          <div className="min-h-[26rem] flex-1 overflow-hidden rounded-3xl border border-white/10 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] lg:min-h-[34rem]">
            <iframe
              title="Карта: де знаходиться кафе"
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[26rem] w-full border-0 [filter:invert(92%)_hue-rotate(180deg)_contrast(0.9)_saturate(0.6)] lg:min-h-[34rem]"
            />
          </div>
          <div className="flex flex-wrap gap-4">
            <a href={routeHref} target="_blank" rel="noreferrer" className="btn-primary flex-1 px-8 py-5 text-sm">
              Прокласти маршрут
            </a>
            <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="btn-ghost flex-1 px-8 py-5 text-sm">
              Подзвонити
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}