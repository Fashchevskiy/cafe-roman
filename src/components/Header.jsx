import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { site } from '../data/site'
import { useCart } from '../context/CartContext.jsx'

const links = [
  { to: '/menu', label: 'Меню' },
  { to: '/about', label: 'Про нас' },
  { to: '/contacts', label: 'Контакти' },
]

export default function Header() {
  const { count: cartCount, openCart: onCartClick } = useCart()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()
  const { pathname } = useLocation()

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 24)
        setHidden(y > prev && y > 200 && !open && pathname !== '/menu')
  })

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <motion.header
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${
          scrolled ? 'glass rounded-none border-x-0 border-t-0' : 'border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-6">
          <Link to="/" className="font-script text-5xl leading-none">
            <span className="text-gradient">Роман</span>
          </Link>

          <nav className="hidden items-center gap-10 md:flex">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `group relative py-2 text-sm font-semibold uppercase tracking-[0.2em] transition-colors ${
                    isActive ? 'text-caramel' : 'text-cream/75 hover:text-cream'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    <span
                      className={`absolute bottom-0 left-0 h-px w-full origin-left bg-caramel transition-transform duration-500 ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${site.phone.replace(/\s/g, '')}`}
              className="hidden text-[13px] font-semibold tracking-[0.12em] text-cream/70 transition-colors hover:text-caramel lg:block"
            >
              {site.phone}
            </a>

            <button
              type="button"
              onClick={onCartClick}
              aria-label="Кошик"
              className="relative grid h-11 w-11 place-items-center rounded-full border border-white/15 transition-colors hover:border-caramel hover:text-caramel"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 8h12l-1 12H7L6 8Z" />
                <path d="M9 8V6a3 3 0 0 1 6 0v2" />
              </svg>
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-caramel px-1 text-[11px] font-bold text-ink"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="Меню"
              aria-expanded={open}
              className="relative grid h-11 w-11 place-items-center rounded-full border border-white/15 md:hidden"
            >
              <span className="relative block h-3.5 w-5">
                <motion.span
                  animate={open ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }}
                  className="absolute left-0 top-0 h-0.5 w-5 rounded bg-cream"
                />
                <motion.span
                  animate={open ? { y: -6, rotate: -45 } : { y: 0, rotate: 0 }}
                  className="absolute bottom-0 left-0 h-0.5 w-5 rounded bg-cream"
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            data-lenis-prevent
                        className="fixed inset-0 z-[39] flex flex-col justify-center gap-3 bg-ink/95 px-8 backdrop-blur-2xl md:hidden"
          >
            {[{ to: '/', label: 'Головна' }, ...links].map((l, i) => (
              <motion.div
                key={l.to}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.08 * i + 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link to={l.to} className="font-display text-5xl uppercase tracking-wide text-cream/90 transition-colors hover:text-caramel">
                  {l.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}