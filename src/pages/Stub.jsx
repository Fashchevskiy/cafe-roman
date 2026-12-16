import { useSeo } from '../hooks/useSeo.js'

export default function Stub({ title }) {
  useSeo({ title, description: 'Сторінку не знайдено.', path: '/404', noindex: true })

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-6xl items-center px-6 pt-24">
      <h1 className="font-display text-6xl text-gradient sm:text-7xl">{title}</h1>
    </section>
  )
}