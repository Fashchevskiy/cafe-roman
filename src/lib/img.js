const widths = [480, 960, 1600]
const base = import.meta.env.BASE_URL

export const imgSrc = (name, w = 960) => `${base}images/${name}-${w}.webp`

export const imgSrcSet = (name) => widths.map((w) => `${imgSrc(name, w)} ${w}w`).join(', ')