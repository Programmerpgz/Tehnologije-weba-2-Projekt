// Zajednički raspored svih zaslona: navigacija gore, sadržaj ruta (Outlet) ispod.
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar.jsx'

export default function Layout() {
  return (
    <>
      <a className="visually-hidden-focusable" href="#content">
        Preskoči na sadržaj
      </a>
      <Navbar />
      <main id="content" className="container app-main">
        <Outlet />
      </main>
    </>
  )
}
