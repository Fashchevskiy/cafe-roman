import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import Frame from '../components/Frame.jsx'
import Gallery from '../components/Gallery.jsx'
import Reviews from '../components/Reviews.jsx'
import Reveal from '../components/Reveal.jsx'
import CountUp from '../components/CountUp.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import { menu } from '../data/menu.js'
import { site } from '../data/site'
import { useSeo } from '../hooks/useSeo.js'

const stats = [
  { value: menu.length, label: 'позицій у меню' },
  { value: site.hours.close - site.hours.open, label: 'годин щодня' },
  { value: 7, label: 'днів на тиждень' },
]

const values = [
  { title: 'Кава', text: 'Готуємо кожну чашку вручну й не поспішаємо, бо смак любить увагу.' },
  { title: 'Випічка', text: 'Круасани, булочки й десерти, які виходять з печі щодня.' },
  { title: 'Атмосфера', text: 'Столик біля вікна, тепле світло й місце для довгих розмов.' },
]

export default function About() {
  useSeo({
    title: 'Про нас',
    description: 'Історія кафе «Роман»: місце, де кава не поспішає, а випічка щодня свіжа. Галерея та відгуки гостей.',
    path: '/about',
  })

  return (
    <>
      <section className="mx-auto max-w-7xl px-6 pb-10 pt-40">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-4 text-sm font-semibold uppercase tracking-[0.35em] text-caramel"
        >
          <span className="h-px w-12 bg-caramel" />
          Наша історія
        </motion.p>

        <h1 className="mt-6 font-display text-[clamp(3rem,8vw,7rem)] font-medium uppercase leading-[1.02] tracking-wide">
          {['Про', 'нас'].map((w, i) => (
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
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2">
        <Reveal>
          <Frame
            name="cafe2"
            alt="Тут варять із душею"
            sizes="(min-width: 1024px) 28rem, 90vw"
            className="mx-auto max-w-md -rotate-2"
          />
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="font-display text-4xl font-medium uppercase leading-tight tracking-wide sm:text-5xl">
            Місце, де кава <span className="italic text-caramel">не поспішає</span>
          </h2>
          <div className="mt-8 space-y-5 text-lg font-light leading-relaxed text-cream/75">
            <p>
              {site.fullName} починалось з простої ідеї: зробити куточок, куди хочеться повертатись. Тут варять каву з душею й
              печуть так, щоб запах зустрічав ще на порозі.
            </p>
            <p>
              Ми працюємо щодня й готуємо все свіжим. Заходьте поснідати, зустрітись з друзями або просто посидіти з
              книжкою. А якщо поспішаєте, замовте онлайн і забирайте без черги.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-3 border-y border-white/10 py-10 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-display text-5xl font-medium text-caramel sm:text-7xl">
                <CountUp to={s.value} />
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-cream/55 sm:text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-28">
        <SectionTitle kicker="Що для нас важливо">Наші цінності</SectionTitle>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.1}>
              <div className="h-full rounded-2xl border border-white/5 bg-roast p-8 transition-colors duration-500 hover:border-caramel/50">
                <h3 className="font-display text-2xl font-medium uppercase tracking-wide text-caramel">{v.title}</h3>
                <p className="mt-4 leading-relaxed text-cream/65">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Gallery />
      <Reviews />

      <section className="mx-auto max-w-7xl px-6 py-12">
        <Reveal className="glass rounded-3xl p-10 text-center sm:p-16">
          <h2 className="font-display text-4xl font-medium uppercase leading-tight tracking-wide sm:text-6xl">
            Заходьте <span className="italic text-caramel">на каву</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-cream/65">Ми поруч і чекаємо вас щодня.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/menu" className="btn-primary px-10 py-5 text-sm">Замовити</Link>
            <Link to="/contacts" className="btn-ghost px-10 py-5 text-sm">Як нас знайти</Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}