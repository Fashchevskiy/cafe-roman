import { useState } from 'react'
import { imgSrc, imgSrcSet } from '../lib/img.js'

export default function Frame({
  name,
  alt,
  className = '',
  ratio = 'aspect-[4/5]',
  sizes = '(min-width: 1024px) 33vw, 50vw',
}) {
  const [broken, setBroken] = useState(false)

  return (
    <div
      className={`group relative rounded-sm border border-caramel/50 bg-ink p-2 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] ${className}`}
    >
      <div className="pointer-events-none absolute inset-1 z-10 border border-caramel/20" />
      <div className={`relative overflow-hidden bg-roast ${ratio}`}>
        {!broken ? (
          <img
            src={imgSrc(name, 960)}
            srcSet={imgSrcSet(name)}
            sizes={sizes}
            alt={alt}
            loading="lazy"
            decoding="async"
            onError={() => setBroken(true)}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_25%,#6b4a2e,#1b1b1c_70%)] text-xs uppercase tracking-[0.25em] text-cream/40">
            Фото
          </div>
        )}
      </div>
    </div>
  )
}