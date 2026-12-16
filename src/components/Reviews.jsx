import { useRef } from 'react'
import SectionTitle from './SectionTitle.jsx'
import Reveal from './Reveal.jsx'
import { reviews } from '../data/reviews.js'

function Stars({ n }) {
  return (
    <div className="flex gap-1 text-caramel" role="img" aria-label={`Оцінка ${n} з 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className={`h-4 w-4 stroke-current ${i < n ? 'fill-current' : 'fill-none opacity-30'}`}
          strokeWidth="1.5"
          strokeLinejoin="round"
        >
          <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" />
        </svg>
      ))}
    </div>
  )
}

export default function Reviews() {
  const track = useRef(null)
  const avg = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)

  const scroll = (dir) => {
    const el = track.current
    if (!el) return
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 420), behavior: 'smooth' })
  }

  const btn = 'grid h-12 w-12 place-items-center rounded-full border border-white/20 text-cream/80 transition-colors hover:border-caramel hover:text-caramel'

  return (
    <section className="mx-auto max-w-7xl px-6 py-28">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <SectionTitle kicker="Відгуки">Що кажуть гості</SectionTitle>

        <Reveal className="flex items-center gap-6">
          <div>
            <p className="font-display text-4xl font-semibold leading-none text-caramel">{avg}</p>
            <div className="mt-2">
              <Stars n={5} />
            </div>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => scroll(-1)} aria-label="Назад" className={btn}>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 6l-6 6 6 6" />
              </svg>
            </button>
            <button type="button" onClick={() => scroll(1)} aria-label="Далі" className={btn}>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </Reveal>
      </div>

      <div
        ref={track}
        className="no-scrollbar -mx-6 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4"
      >
        {reviews.map((r) => (
          <article
            key={r.name}
            className="glass relative w-[85%] shrink-0 snap-start rounded-2xl p-7 sm:w-[26rem]"
          >
            <span className="pointer-events-none absolute right-6 top-2 font-display text-8xl leading-none text-caramel/20">
              “
            </span>
            <Stars n={r.rating} />
            <p className="mt-5 text-[15px] leading-relaxed text-cream/80">{r.text}</p>
            <div className="mt-6 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-caramel/15 font-display text-lg text-caramel">
                {r.name[0]}
              </span>
              <div>
                <p className="text-sm font-semibold">{r.name}</p>
                <p className="text-xs text-cream/45">{r.source}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}