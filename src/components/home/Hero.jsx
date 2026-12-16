import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'motion/react'
import { formatHours, site } from '../../data/site'

const lines = ['Свіжа кава', 'та випічка', 'з душею']

export default function Hero() {
  const ref = useRef(null)
  const [failed, setFailed] = useState(false)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%'])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.2])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%'])
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  return (
    <section ref={ref} className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <motion.div
        style={{ y: imgY, scale: imgScale }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-y-0 right-0 w-full lg:w-[68%]"
      >
        {!failed ? (
          <img
            src="/images/cafe.jpg"
            alt="Інтер’єр кафе Роман"
            fetchPriority="high"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(circle_at_60%_40%,#6b4a2e,#141415_70%)]" />
        )}
      </motion.div>

      <div className="absolute inset-0 bg-ink/65 lg:bg-transparent lg:bg-gradient-to-r lg:from-ink lg:via-ink/55 lg:to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />
      <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-ink/85 to-transparent" />

      <motion.div
        style={{ y: textY, opacity: fade }}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-6 pb-16 pt-36"
      >
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex items-center gap-4 text-sm font-semibold uppercase tracking-[0.35em] text-caramel"
          >
            <span className="h-px w-12 bg-caramel" />
            Кав’ярня · Пекарня
          </motion.div>

          <h1 className="mt-8 font-display text-[clamp(2.9rem,7.4vw,7.2rem)] font-medium uppercase leading-[1.02] tracking-wide">
            {lines.map((l, i) => (
              <span key={l} className="block overflow-hidden pb-2">
                <motion.span
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.25 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className={`block ${i === lines.length - 1 ? 'italic text-caramel' : ''}`}
                >
                  {l}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-8 max-w-xl text-lg font-light leading-relaxed text-cream/80 lg:text-xl"
          >
            {site.slogan}. Готуємо щодня з якісних інгредієнтів. Замовляйте онлайн і забирайте гарячим без черги.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.95 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Link to="/menu" className="btn-primary px-10 py-5 text-sm">Замовити</Link>
            <Link to="/menu" className="btn-ghost px-10 py-5 text-sm">Меню</Link>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-28 right-6 z-10 hidden h-36 w-36 text-cream/80 sm:block lg:right-16 lg:h-44 lg:w-44"
        aria-hidden="true"
      >
        <svg viewBox="0 0 200 200" className="h-full w-full animate-[spin_24s_linear_infinite]">
          <defs>
            <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
          </defs>
          <text fill="currentColor" fontSize="14" fontWeight="600" letterSpacing="3" textLength="478" lengthAdjust="spacing">
            <textPath href="#badge-circle">СВІЖА КАВА • ВИПІЧКА • ЩОДНЯ • </textPath>
          </text>
        </svg>
        <div className="absolute inset-0 grid place-items-center">
          <svg viewBox="0 0 64 64" className="h-1/3 w-1/3 fill-none stroke-caramel" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 26h30v12a15 15 0 01-30 0zM44 29q12 1 0 14M10 58h40M23 19q-4-5 0-11M35 19q-4-5 0-11" />
          </svg>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-6 text-sm text-cream/70">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
            <span className="flex items-center gap-2">
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-caramel" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
              {site.address}
            </span>
            <span className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-vine opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-vine" />
              </span>
              Щодня {formatHours(site.hours)}
            </span>
          </div>

          <Link to="/menu" className="group flex items-center gap-3 font-semibold uppercase tracking-[0.18em] text-cream transition-colors hover:text-caramel">
            Дивитись меню
            <span className="grid h-10 w-10 place-items-center rounded-full border border-white/25 transition-all duration-500 group-hover:border-caramel group-hover:bg-caramel group-hover:text-ink">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </Link>
        </div>
      </motion.div>
    </section>
  )
}