import { useState } from 'react'

const icons = {
  small: '<path d="M20 30h20v8a10 10 0 01-20 0zM40 32q9 1 0 10M14 52h32M26 22q-4-5 0-10M34 22q-4-5 0-10"/>',
  cup: '<path d="M14 26h30v12a15 15 0 01-30 0zM44 29q12 1 0 14M10 58h40M23 19q-4-5 0-11M35 19q-4-5 0-11"/>',
  glass: '<path d="M18 14h26l-4 44H22zM20 27h22M22 38q9 5 18 0"/>',
  pot: '<path d="M16 28h28v16a12 12 0 01-12 12h-4a12 12 0 01-12-12zM44 32q14-2 8 12l-8 4M16 36L6 24M22 28q8-10 16 0M30 18v-4"/>',
  lemon: '<path d="M18 22h24l-3 36H21zM34 22l8-16M20 34h20"/><circle cx="18" cy="20" r="9"/><path d="M18 11v18M9 20h18"/>',
  croissant: '<path d="M6 44q4-24 26-24t26 24q-10-10-18-6-8-4-16 0-8-4-18 6zM24 22l-4 18M40 22l4 18"/>',
  cake: '<path d="M10 30l40-10v34H10zM10 30h40M10 42h40"/><circle cx="34" cy="17" r="5"/>',
  bun: '<path d="M8 44q0-24 24-24t24 24q0 8-8 8H16q-8 0-8-8zM32 40q6 0 4-5-4-6-11-1-6 9 4 13 14 3 18-10"/>',
}

const palette = {
  'Кава': ['#2e1d12', '#a9713b'],
  'Напої': ['#17261f', '#6f9a63'],
  'Десерти': ['#2f1824', '#c9745a'],
}

export default function DishArt({ item, className = '' }) {
  const [loaded, setLoaded] = useState(false)
  const [broken, setBroken] = useState(false)
  const [from, to] = palette[item.cat]

  return (
    <div className={`relative ${className}`}>
      {!loaded && (
        <div
          className="absolute inset-[6%] animate-[float_6s_ease-in-out_infinite] rounded-full"
          style={{
            background: `radial-gradient(circle at 35% 30%, ${to}, ${from} 75%)`,
            boxShadow: '0 30px 50px -20px rgba(0,0,0,0.8), inset 0 0 0 1px rgba(255,255,255,0.1)',
          }}
        >
          <svg
            viewBox="0 0 64 64"
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[46%] w-[46%] -translate-x-1/2 -translate-y-1/2 fill-none stroke-cream/85"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            dangerouslySetInnerHTML={{ __html: icons[item.icon] }}
          />
        </div>
      )}
      {!broken && (
        <img
            src={`${import.meta.env.BASE_URL}images/menu/${item.id}.webp`}
          alt={item.name}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setBroken(true)}
          className={`absolute inset-0 h-full w-full object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.55)] transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  )
}