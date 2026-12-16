import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Menu from './pages/Menu.jsx'
import Checkout from './pages/Checkout.jsx'
import About from './pages/About.jsx'
import Contacts from './pages/Contacts.jsx'
import Stub from './pages/Stub.jsx'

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