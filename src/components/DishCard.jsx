import { useState } from 'react'
import { motion } from 'motion/react'
import DishArt from './DishArt.jsx'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../data/menu.js'

export default function DishCard({ item, onOpen }) {
  const { add } = useCart()
  const [added, setAdded] = useState(false)
  const [info, setInfo] = useState(false)

  const onAdd = () => {
    add({ id: item.id, name: item.name, price: item.price })
    setAdded(true)
    setTimeout(() => setAdded(false), 1400)
  }

  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl p-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] transition-colors duration-500 sm:p-4 ${
        info ? 'bg-[#b0662c]' : 'bg-roast hover:bg-[#b0662c]'
      }`}
    >
      {item.badge && (
        <span className="absolute left-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full border border-caramel/70 text-[10px] font-bold uppercase text-caramel transition-colors group-hover:border-cream/70 group-hover:text-cream">
          {item.badge}
        </span>
      )}

      <button
        type="button"
        onClick={() => setInfo((v) => !v)}
        aria-label="Склад"
        aria-pressed={info}
        className="absolute right-3 top-3 z-20 grid h-8 w-8 place-items-center rounded-full border border-white/20 text-xs font-bold italic text-cream/70 transition-colors hover:border-cream hover:text-cream"
      >
        i
      </button>

            <div
        onClick={onOpen ? () => onOpen(item) : undefined}
        className={`mx-auto mt-4 w-[82%] ${onOpen ? 'cursor-pointer' : ''}`}
      >
        <DishArt item={item} className="aspect-square w-full" />
      </div>

      <div
        className={`pointer-events-none absolute inset-x-3 top-[16%] z-10 rounded-xl bg-ink/75 p-4 text-xs leading-relaxed text-cream/85 backdrop-blur-md transition-all duration-500 sm:text-[13px] ${
          info ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100'
        }`}
      >
        <span className="font-bold text-cream">Склад: </span>
        {item.ingredients}
      </div>

      <div className="mt-5 flex items-baseline justify-between text-sm">
        <span className="font-semibold">{formatPrice(item.price)}</span>
        <span className="text-cream/45 transition-colors group-hover:text-cream/80">{item.size}</span>
      </div>

      <div className="mt-3 flex items-end justify-between gap-2">
        <h3 className="font-display text-base font-semibold leading-tight sm:text-lg">{item.name}</h3>
        <motion.button
          type="button"
          onClick={onAdd}
          whileTap={{ scale: 0.9 }}
          aria-label={`Додати ${item.name} у кошик`}
          className="grid min-w-[4.6rem] shrink-0 place-items-center rounded-md bg-caramel px-3 py-2 text-[11px] font-extrabold uppercase tracking-wider text-ink transition-colors group-hover:bg-ink group-hover:text-caramel"
        >
          {added ? (
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          ) : (
            'Додати'
          )}
        </motion.button>
      </div>
    </motion.article>
  )
}