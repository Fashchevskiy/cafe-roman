import Reveal from './Reveal.jsx'

export default function SectionTitle({ kicker, children, align = 'left' }) {
  const center = align === 'center'

  return (
    <Reveal className={center ? 'text-center' : ''}>
      <p
        className={`flex items-center gap-4 text-sm font-semibold uppercase tracking-[0.35em] text-caramel ${
          center ? 'justify-center' : ''
        }`}
      >
        <span className="h-px w-12 bg-caramel" />
        {kicker}
      </p>
      <h2 className="mt-5 font-display text-[clamp(2.2rem,5vw,4.5rem)] font-medium uppercase leading-[1.05] tracking-wide">
        {children}
      </h2>
    </Reveal>
  )
}