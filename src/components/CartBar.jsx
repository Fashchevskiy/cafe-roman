import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../data/menu.js'

export default function CartBar() {
  const { count, total, isOpen, openCart } = useCart()
  const { pathname } = useLocation()
  const show = count > 0 && !isOpen && pathname !== '/checkout'

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          key="cart-bar"
          type="button"
          onClick={openCart}
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 30 }}
          className="fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[45] flex items-center justify-between rounded-2xl bg-caramel px-5 py-4 text-ink shadow-[0_20px_50px_-10px_rgba(240,151,74,0.65)] md:hidden"
        >
          <span className="flex items-center gap-3 text-sm font-extrabold uppercase tracking-wider">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 8h12l-1 12H7L6 8Z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            Кошик
            <span className="grid h-6 min-w-6 place-items-center rounded-full bg-ink px-1.5 text-xs text-caramel">
              {count}
            </span>
          </span>
          <span className="font-extrabold">{formatPrice(total)}</span>
        </motion.button>
      )}
    </AnimatePresence>
  )
}