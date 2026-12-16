import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import DishArt from './DishArt.jsx'
import { useCart } from '../context/CartContext.jsx'
import { extras, formatPrice } from '../data/menu.js'

function Panel({ item, onClose }) {
  const { add } = useCart()
  const [chosen, setChosen] = useState([])
  const [qty, setQty] = useState(1)

  const list = extras[item.cat] ?? []
  const options = list.filter((e) => chosen.includes(e.id))
  const unit = item.price + options.reduce((s, o) => s + o.price, 0)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const toggle = (id) =>
    setChosen((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]))

  const submit = () => {
    add({ id: item.id, name: item.name, price: item.price }, options, qty)
    onClose()
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6"
    >
      <div onClick={onClose} className="absolute inset-0 bg-ink/80 backdrop-blur-sm" />

      <motion.div
        data-lenis-prevent
        role="dialog"
        aria-modal="true"
        aria-label={item.name}
        initial={{ y: 60, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 60, opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-h-[92svh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-white/10 bg-roast shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] sm:rounded-3xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрити"
          className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-ink/60 text-cream/80 transition-colors hover:border-caramel hover:text-caramel"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div className="grid sm:grid-cols-[1fr_1.1fr]">
          <div className="relative grid place-items-center bg-[radial-gradient(circle_at_50%_40%,rgba(240,151,74,0.3),transparent_70%)] px-8 pb-2 pt-12 sm:p-10">
            <DishArt item={item} className="aspect-square w-full max-w-[11rem] sm:max-w-[18rem]" />
            {item.badge && (
              <span className="absolute left-5 top-5 grid h-12 w-12 place-items-center rounded-full border border-caramel/70 text-[10px] font-bold uppercase text-caramel">
                {item.badge}
              </span>
            )}
          </div>

          <div className="p-6 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-caramel">{item.cat}</p>
            <h2 className="mt-3 font-display text-3xl font-medium uppercase leading-tight tracking-wide sm:text-4xl">
              {item.name}
            </h2>
            <p className="mt-3 text-sm text-cream/55">
              {item.size} · {formatPrice(item.price)}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-cream/75">
              <span className="font-semibold text-cream">Склад: </span>
              {item.ingredients}
            </p>

            {list.length > 0 && (
              <fieldset className="mt-7">
                <legend className="text-xs font-semibold uppercase tracking-[0.25em] text-cream/45">
                  Додайте до смаку
                </legend>
                <div className="mt-3 space-y-2">
                  {list.map((e) => {
                    const on = chosen.includes(e.id)
                    return (
                      <label
                        key={e.id}
                        className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm transition-colors focus-within:border-caramel ${
                          on ? 'border-caramel bg-caramel/10' : 'border-white/10 hover:border-white/30'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <input type="checkbox" checked={on} onChange={() => toggle(e.id)} className="sr-only" />
                          <span
                            className={`grid h-5 w-5 place-items-center rounded-md border transition-colors ${
                              on ? 'border-caramel bg-caramel text-ink' : 'border-white/30'
                            }`}
                          >
                            {on && (
                              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12.5l4.5 4.5L19 7.5" />
                              </svg>
                            )}
                          </span>
                          {e.name}
                        </span>
                        <span className="font-semibold text-cream/70">+{formatPrice(e.price)}</span>
                      </label>
                    )
                  })}
                </div>
              </fieldset>
            )}

            <div className="mt-8 flex items-stretch gap-3">
              <div className="flex items-center rounded-md border border-white/15">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Менше"
                  className="grid h-full w-11 place-items-center text-lg text-cream/70 transition-colors hover:text-caramel"
                >
                  −
                </button>
                <span className="w-8 text-center font-semibold">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  aria-label="Більше"
                  className="grid h-full w-11 place-items-center text-lg text-cream/70 transition-colors hover:text-caramel"
                >
                  +
                </button>
              </div>
              <button type="button" onClick={submit} className="btn-primary flex-1 py-4">
                В кошик · {formatPrice(unit * qty)}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function DishDialog({ item, onClose }) {
  return <AnimatePresence>{item && <Panel key={item.id} item={item} onClose={onClose} />}</AnimatePresence>
}