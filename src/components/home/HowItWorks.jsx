import Reveal from '../Reveal.jsx'
import SectionTitle from '../SectionTitle.jsx'

const steps = [
  { n: '01', title: 'Оберіть', text: 'Зберіть замовлення з меню. До кави можна додати молоко, сироп чи десерт.' },
  { n: '02', title: 'Оформіть', text: 'Вкажіть ім’я, телефон і зручний час. Оплата на місці при отриманні.' },
  { n: '03', title: 'Забирайте', text: 'Ми приготуємо до вашого приходу. Без черги й очікування.' },
]

export default function HowItWorks() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionTitle kicker="Три кроки">Як це працює</SectionTitle>

      <div className="mt-14 grid gap-10 md:grid-cols-3">
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.12}>
            <div className="border-t border-white/15 pt-8">
              <span className="font-display text-8xl font-medium text-transparent [-webkit-text-stroke:1.5px_var(--color-caramel)]">
                {s.n}
              </span>
              <h3 className="mt-6 font-display text-2xl font-medium uppercase tracking-wide">{s.title}</h3>
              <p className="mt-3 max-w-xs leading-relaxed text-cream/60">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}