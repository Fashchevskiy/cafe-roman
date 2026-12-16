import { Link } from 'react-router-dom'
import { formatHours, site } from '../data/site'

export default function Footer() {
  return (
    <footer className="relative mt-32 px-4 pb-8 sm:px-6">
      <div className="glass mx-auto grid max-w-6xl gap-10 rounded-3xl p-8 sm:p-12 md:grid-cols-3">
        <div>
          <p className="font-script text-4xl text-gradient">{site.name}</p>
          <p className="mt-3 max-w-xs text-sm text-cream/60">{site.slogan}</p>
        </div>

        <div className="space-y-3 text-sm text-cream/70">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-caramel">Де нас знайти</p>
          <p>{site.address}</p>
          <p>Щодня {formatHours(site.hours)}</p>
          <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="block transition-colors hover:text-caramel">
            {site.phone}
          </a>
          <a href={`mailto:${site.email}`} className="block transition-colors hover:text-caramel">
            {site.email}
          </a>
        </div>

        <div className="space-y-3 text-sm text-cream/70">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-caramel">Навігація</p>
          <Link to="/menu" className="block transition-colors hover:text-caramel">Меню</Link>
          <Link to="/about" className="block transition-colors hover:text-caramel">Про нас</Link>
          <Link to="/contacts" className="block transition-colors hover:text-caramel">Контакти</Link>
          <a href={site.instagram} target="_blank" rel="noreferrer" className="block transition-colors hover:text-caramel">
            Instagram
          </a>
        </div>
      </div>

      <p className="mt-6 text-center text-xs text-cream/40">
        © {new Date().getFullYear()} {site.fullName}
      </p>
    </footer>
  )
}