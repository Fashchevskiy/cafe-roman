import { useEffect } from 'react'
import { site } from '../data/site'

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export function useSeo({ title, description, path = '/', noindex = false }) {
  useEffect(() => {
    const full = title ? `${title} — ${site.fullName}` : `${site.fullName} — ${site.slogan}`
    const url = `${site.url}${path}`

    document.title = full
    setMeta('name', 'description', description)
    setMeta('name', 'robots', noindex || site.demo ? 'noindex, nofollow' : 'index, follow')
    setMeta('property', 'og:title', full)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)

    let link = document.head.querySelector('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    link.href = url
  }, [title, description, path, noindex])
}