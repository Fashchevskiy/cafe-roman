import { useEffect } from 'react'
import { site } from '../data/site'

const pad = (n) => String(n).padStart(2, '0')

export default function Schema() {
  useEffect(() => {
    const data = {
      '@context': 'https://schema.org',
      '@type': 'CafeOrCoffeeShop',
      name: site.fullName,
      url: site.url,
      image: `${site.url}/og-image.jpg`,
      telephone: site.phone,
      email: site.email,
      priceRange: '₴₴',
      servesCuisine: ['Кава', 'Випічка', 'Десерти'],
      hasMenu: `${site.url}/menu`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: site.street,
        addressLocality: site.city,
        addressCountry: 'UA',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: `${pad(site.hours.open)}:00`,
          closes: `${pad(site.hours.close)}:00`,
        },
      ],
    }

    const el = document.createElement('script')
    el.type = 'application/ld+json'
    el.text = JSON.stringify(data)
    document.head.appendChild(el)
    return () => el.remove()
  }, [])

  return null
}