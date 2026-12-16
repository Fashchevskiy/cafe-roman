import Hero from '../components/home/Hero.jsx'
import Favourites from '../components/home/Favourites.jsx'
import HowItWorks from '../components/home/HowItWorks.jsx'
import Gallery from '../components/Gallery.jsx'
import Reviews from '../components/Reviews.jsx'

export default function Home() {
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