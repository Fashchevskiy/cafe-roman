import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { motion } from 'motion/react'
import Aurora from './Aurora.jsx'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import CartBar from './CartBar.jsx'
import CartDrawer from './CartDrawer.jsx'
import Schema from './Schema.jsx'
import { useLenis } from '../hooks/useLenis.js'

export default function Layout() {
  useLenis()
  const { pathname } = useLocation()

  return (
    <>
      <Schema />
      <Aurora />
      <Header />
      <motion.main
        key={pathname}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="min-h-screen"
      >
        <Suspense fallback={null}>
          <Outlet />
        </Suspense>
      </motion.main>
      <Footer />
      <div className="h-24 md:hidden" aria-hidden="true" />
      <CartBar />
      <CartDrawer />
    </>
  )
}