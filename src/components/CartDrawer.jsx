import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { unitPrice, useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../data/menu.js'

function useWide() {
  const [wide, setWide] = useState(() => window.matchMedia('(min-width: 640px)').matches)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 640px)')
    const onChange = (e) => setWide(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return wide
}

function Stepper({ qty, onChange }) {
  return (
    <div className="flex items-center rounded-md border border-white/15">
      <button
        type="button"
        onClick={() => onChange(qty - 1)}
        aria-label="Менше"
        className="grid h-8 w-8 place-items-center text-cream/70 transition-colors hover:text-caramel"
      >
        −
      </button>
      <span className="w-6 text-center text-sm font-semibold">{qty}</span>
      <button
        type="button"
        onClick={() => onChange(qty + 1)}
        aria-label="Більше"
        className="grid h-8 w-8 place-items-center text-cream/70 transition-colors hover:text-caramel"
      >
        +
      </button>
    </div>
  )
}

export default function CartDrawer() {
  const { lines, total, count, isOpen, closeCart, setQty, remove, clear } = useCart()
  const wide = useWide()

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') closeCart()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, closeCart])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeCart}
            className="fixed inset-0 z-[60] bg-ink/75 backdrop-blur-sm"
          />

          <motion.aside
            key="panel"
            role="dialog"
            aria-modal="true"
            aria-label="Кошик"
            initial={wide ? { x: '100%' } : { y: '100%' }}
            animate={{ x: 0, y: 0 }}
            exit={wide ? { x: '100%' } : { y: '100%' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 bottom-0 z-[60] flex max-h-[88svh] flex-col rounded-t-3xl border border-white/10 bg-roast shadow-[0_-30px_100px_-20px_rgba(0,0,0,0.9)] sm:inset-y-0 sm:left-auto sm:right-0 sm:max-h-none sm:w-[26rem] sm:rounded-none sm:rounded-l-3xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div>
                <h2 className="font-display text-2xl font-medium uppercase tracking-wide">Кошик</h2>
                {count > 0 && <p className="mt-1 text-xs text-cream/50">Позицій: {count}</p>}
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Закрити"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-cream/80 transition-colors hover:border-caramel hover:text-caramel"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 py-16 text-center">
                <svg viewBox="0 0 24 24" className="h-14 w-14 text-caramel/70" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 8h12l-1 12H7L6 8Z" />
                  <path d="M9 8V6a3 3 0 0 1 6 0v2" />
                </svg>
                <p className="font-display text-2xl uppercase tracking-wide">Тут поки порожньо</p>
                <p className="text-sm text-cream/55">Додайте каву чи десерт з меню, і вони з’являться тут.</p>
                <Link to="/menu" onClick={closeCart} className="btn-primary mt-2">До меню</Link>
              </div>
            ) : (
              <>
                <ul data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto px-6">
                  <AnimatePresence initial={false} mode="popLayout">
                    {lines.map((line) => (
                      <motion.li
                        key={line.key}
                        layout
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 60 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="flex gap-4 border-b border-white/10 py-5"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="font-display text-lg font-semibold leading-tight">{line.name}</p>
                          {line.options.length > 0 && (
                            <p className="mt-1 text-xs leading-snug text-cream/50">
                              {line.options.map((o) => o.name).join(', ')}
                            </p>
                          )}
                          <p className="mt-2 text-sm text-cream/60">{formatPrice(unitPrice(line))} за шт.</p>
                        </div>

                        <div className="flex flex-col items-end justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => remove(line.key)}
                            aria-label={`Видалити ${line.name}`}
                            className="text-cream/40 transition-colors hover:text-caramel"
                          >
                            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
                            </svg>
                          </button>
                          <Stepper qty={line.qty} onChange={(q) => setQty(line.key, q)} />
                          <p className="text-sm font-bold">{formatPrice(unitPrice(line) * line.qty)}</p>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>

                <div className="border-t border-white/10 px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.25em] text-cream/55">Разом</span>
                    <span className="font-display text-3xl font-semibold text-caramel">{formatPrice(total)}</span>
                  </div>
                  <p className="mt-1 text-xs text-cream/45">Самовивіз із кафе. Оплата на місці або онлайн.</p>

                  <Link to="/checkout" onClick={closeCart} className="btn-primary mt-5 w-full py-4">
                    Оформити замовлення
                  </Link>
                  <button
                    type="button"
                    onClick={clear}
                    className="mt-3 w-full py-2 text-xs font-semibold uppercase tracking-[0.2em] text-cream/45 transition-colors hover:text-caramel"
                  >
                    Очистити кошик
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}