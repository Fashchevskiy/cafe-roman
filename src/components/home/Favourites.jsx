import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import Reveal from '../Reveal.jsx'
import DishCard from '../DishCard.jsx'
import { categories, menu } from '../../data/menu.js'

const filters = ['Усе', ...categories]

export default function Favourites() {
  const [active, setActive] = useState('Усе')
  const list = (active === 'Усе' ? menu : menu.filter((m) => m.cat === active)).slice(0, 8)

  return (
    <section className="relative mx-auto max-w-7xl px-6 py-28">
      <div className="grid items-end gap-10 lg:grid-cols-3">
        <Reveal className="order-1 text-center lg:order-2">
          <h2 className="font-display text-4xl uppercase leading-[1.05] tracking-wide text-caramel sm:text-5xl lg:text-6xl">
            Улюблене
            <br />
            клієнтів
          </h2>
        </Reveal>

        <div className="order-2 lg:order-1">
          <p className="text-xs uppercase tracking-[0.25em] text-cream/40">Фільтр</p>
          <div className="mt-4 flex flex-wrap gap-x-7 gap-y-3 lg:flex-col lg:gap-3">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setActive(f)}
                className={`relative w-fit text-sm font-semibold uppercase tracking-[0.15em] transition-colors ${
                  active === f ? 'text-caramel' : 'text-cream/55 hover:text-cream'
                }`}
              >
                {f}
                {active === f && (
                  <motion.span layoutId="filter-line" className="absolute -bottom-1 left-0 h-px w-full bg-caramel" />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="order-3 flex items-center gap-3 text-sm leading-snug text-caramel/90 lg:justify-end">
          <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
          <p className="max-w-[16rem]">Готуємо до вашого приходу. Замовляйте заздалегідь і забирайте без черги.</p>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {list.map((item, i) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.07, ease: [0.16, 1, 0.3, 1] }}
            >
              <DishCard item={item} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-14 flex justify-center">
        <Link to="/menu" className="btn-primary px-12">Дивитись усе</Link>
      </div>
    </section>
  )
}