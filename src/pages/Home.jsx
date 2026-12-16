import Hero from '../components/home/Hero.jsx'
import Favourites from '../components/home/Favourites.jsx'
import HowItWorks from '../components/home/HowItWorks.jsx'
import Gallery from '../components/Gallery.jsx'
import Reviews from '../components/Reviews.jsx'
import { useSeo } from '../hooks/useSeo.js'

export default function Home() {
  useSeo({
    description: 'Кафе «Роман»: свіжа кава, випічка з печі та довгі розмови. Замовляйте онлайн і забирайте без черги.',
    path: '/',
  })

  return (
    <>
      <Hero />
      <Favourites />
      <HowItWorks />
      <Gallery />
      <Reviews />
    </>
  )
}