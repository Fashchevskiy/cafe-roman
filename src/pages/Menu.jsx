import { useCallback, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import DishCard from '../components/DishCard.jsx'
import DishDialog from '../components/DishDialog.jsx'
import Reveal from '../components/Reveal.jsx'
import { categories, menu } from '../data/menu.js'
import { useSeo } from '../hooks/useSeo.js'

const filters = ['Усе', ...categories]

const countFor = (c) => (c === 'Усе' ? menu.length : menu.filter((m) => m.cat === c).length)

export default function Menu() {
      useSeo({
    title: 'Меню',
    description: 'Меню кафе «Роман»: кава, напої та свіжа випічка. Оберіть страву, додайте молоко чи сироп і заберіть без черги.',
    path: '/menu',
  })
  const [active, setActive] = useState('Усе')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)
  const close = useCallback(() => setSelected(null), [])
  const q = query.trim().toLowerCase()

  const groups = useMemo(
    () =>
      categories
        .filter((c) => active === 'Усе' || c === active)
        .map((cat) => ({
          cat,
          items: menu.filter(
            (m) => m.cat === cat && (!q || `${m.name} ${m.ingredients}`.toLowerCase().includes(q))
          ),
        }))
        .filter((g) => g.items.length),
    [active, q]
  )

  const reset = () => {
    setActive('Усе')
    setQuery('')
  }

  return (
    <>
      <section className="relative mx-auto max-w-7xl px-6 pb-14 pt-40">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-4 text-sm font-semibold uppercase tracking-[0.35em] text-caramel"
        >
          <span className="h-px w-12 bg-caramel" />
          Кав’ярня · Пекарня
        </motion.div>

        <h1 className="mt-6 font-display text-[clamp(3rem,8vw,7rem)] font-medium uppercase leading-[1.02] tracking-wide">
          {['Наше', 'меню'].map((w, i) => (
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

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-6 max-w-xl text-lg font-light leading-relaxed text-cream/70"
        >
          Оберіть страву, додайте молоко, сироп чи топінг і заберіть гарячим без черги.
        </motion.p>
      </section>

      <div className="sticky top-24 z-30 border-y border-white/10 bg-ink/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 sm:mx-0 sm:px-0">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setActive(f)}
                className={`relative isolate shrink-0 whitespace-nowrap rounded-full border px-5 py-2.5 text-xs font-bold uppercase tracking-[0.15em] transition-colors ${
                  active === f
                    ? 'border-transparent text-ink'
                    : 'border-white/15 text-cream/70 hover:border-caramel hover:text-caramel'
                }`}
              >
                {active === f && (
                  <motion.span
                    layoutId="menu-cat"
                    className="absolute inset-0 -z-10 rounded-full bg-caramel"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {f}
                <sup className="ml-1.5 opacity-60">{countFor(f)}</sup>
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-cream/45" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Пошук страви"
              className="w-full rounded-full border border-white/10 bg-white/5 py-3 pl-11 pr-10 text-sm text-cream outline-none transition-colors placeholder:text-cream/40 focus:border-caramel"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Очистити пошук"
                className="absolute right-3 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full text-cream/60 transition-colors hover:text-caramel"
              >
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-6 pb-8 pt-12">
        <p className="text-sm text-cream/45">Натисніть на страву, щоб обрати додатки.</p>

        {groups.map((g) => (
          <div key={g.cat} className="mt-12">
            <Reveal className="mb-8 flex items-center gap-5">
              <h2 className="font-display text-2xl font-medium uppercase tracking-wide text-caramel sm:text-3xl">
                {g.cat}
              </h2>
              <span className="h-px flex-1 bg-white/10" />
            </Reveal>

            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {g.items.map((item, i) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.6, delay: (i % 4) * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <DishCard item={item} onOpen={setSelected} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        ))}

        {!groups.length && (
          <div className="py-24 text-center">
            <p className="font-display text-3xl uppercase tracking-wide">Нічого не знайшли</p>
            <p className="mt-3 text-cream/55">Спробуйте іншу назву або скиньте фільтри.</p>
            <button type="button" onClick={reset} className="btn-ghost mt-8">Скинути</button>
          </div>
        )}
      </section>

      <DishDialog item={selected} onClose={close} />
    </>
  )
}