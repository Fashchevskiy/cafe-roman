import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'

const Menu = lazy(() => import('./pages/Menu.jsx'))
const About = lazy(() => import('./pages/About.jsx'))
const Contacts = lazy(() => import('./pages/Contacts.jsx'))
const Checkout = lazy(() => import('./pages/Checkout.jsx'))
const Stub = lazy(() => import('./pages/Stub.jsx'))

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="menu" element={<Menu />} />
        <Route path="about" element={<About />} />
        <Route path="contacts" element={<Contacts />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="*" element={<Stub title="404" />} />
      </Route>
    </Routes>
  )
}