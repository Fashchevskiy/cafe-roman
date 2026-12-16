import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import Reveal from './Reveal.jsx'
import Frame from './Frame.jsx'
import SectionTitle from './SectionTitle.jsx'
import { gallery } from '../data/gallery.js'
import { imgSrc } from '../lib/img.js'

const ratios = ['aspect-[4/5]', 'aspect-square', 'aspect-square', 'aspect-[4/5]', 'aspect-[4/5]', 'aspect-square']

function Lightbox({ index, onClose, onStep }) {
  const item = gallery[index]

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onStep(1)
      if (e.key === 'ArrowLeft') onStep(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose, onStep])

  const arrow = 'absolute top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-ink/60 text-cream/80 transition-colors hover:border-caramel hover:text-caramel'

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
      className="fixed inset-0 z-[70] grid place-items-center bg-ink/95 p-4 backdrop-blur-md"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Закрити"
        className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-ink/60 text-cream/80 transition-colors hover:border-caramel hover:text-caramel"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onStep(-1)
        }}
        aria-label="Попереднє фото"
        className={`${arrow} left-3 sm:left-6`}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 6l-6 6 6 6" />
        </svg>
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onStep(1)
        }}
        aria-label="Наступне фото"
        className={`${arrow} right-3 sm:right-6`}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 6l6 6-6 6" />
        </svg>
      </button>

      <motion.figure
        key={index}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="max-w-5xl"
      >
        <img
          src={imgSrc(item.name, 1600)}
          alt={item.caption}
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
          className="mx-auto max-h-[76svh] w-auto rounded-sm border border-caramel/40 object-contain"
        />
        <figcaption className="mt-5 text-center font-display text-xl uppercase tracking-wide sm:text-2xl">
          {item.caption}
        </figcaption>
      </motion.figure>
    </motion.div>
  )
}

export default function Gallery() {
  const [index, setIndex] = useState(null)
  const close = useCallback(() => setIndex(null), [])
  const step = useCallback((d) => setIndex((i) => (i + d + gallery.length) % gallery.length), [])

  return (
    <section className="mx-auto max-w-7xl px-6 py-28">
      <SectionTitle kicker="Галерея">Затишок у кадрі</SectionTitle>

      <div className="mt-14 columns-2 gap-5 lg:columns-3">
        {gallery.map((g, i) => (
          <Reveal key={g.name} delay={(i % 3) * 0.08} className="mb-8 break-inside-avoid">
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Відкрити фото: ${g.caption}`}
              className="block w-full text-left"
            >
              <Frame name={g.name} alt={g.caption} ratio={ratios[i % ratios.length]} />
              <p className="mt-4 text-center text-xs font-semibold uppercase tracking-[0.25em] text-cream/60">
                {g.caption}
              </p>
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {index !== null && <Lightbox key="lightbox" index={index} onClose={close} onStep={step} />}
      </AnimatePresence>
    </section>
  )
}