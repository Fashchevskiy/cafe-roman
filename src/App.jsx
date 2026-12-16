import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Menu from './pages/Menu.jsx'
import Stub from './pages/Stub.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="menu" element={<Menu />} />
        <Route path="about" element={<Stub title="Про нас" />} />
        <Route path="contacts" element={<Stub title="Контакти" />} />
         <Route path="checkout" element={<Stub title="Оформлення" />} />
        <Route path="*" element={<Stub title="404" />} />
      </Route>
    </Routes>
  )
}