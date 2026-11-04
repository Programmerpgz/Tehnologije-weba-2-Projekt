// Navigacija. Gumb za otvaranje izbornika na uskim zaslonima je obični React state,
// pa ne treba Bootstrapov JavaScript.
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, NavLink } from 'react-router-dom'
import { logout, selectIsAuthenticated, selectUser } from '../store/authSlice.js'

export default function Navbar() {
  const dispatch = useDispatch()
  const user = useSelector(selectUser)
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => setIsOpen(false)
  const linkClass = ({ isActive }) => `nav-link ${isActive ? 'active' : ''}`

  return (
    <nav className="navbar navbar-expand-md app-navbar" aria-label="Glavna navigacija">
      <div className="container app-navbar-inner">
        <Link className="navbar-brand app-brand" to="/" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">A</span>
          <span>
            <strong>Autoškola</strong>
            <small>Projekt iz kolegija Tehnologije weba 2</small>
          </span>
        </Link>
        <button
          type="button"
          className="navbar-toggler app-navbar-toggler"
          aria-controls="main-menu"
          aria-expanded={isOpen}
          aria-label="Prikaži ili sakrij izbornik"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div id="main-menu" className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`}>
          <ul className="navbar-nav app-nav-links">
            <li className="nav-item">
              <NavLink className={linkClass} to="/candidates" end onClick={closeMenu}>
                Kandidati
              </NavLink>
            </li>
            {isAuthenticated && (
              <li className="nav-item">
                <NavLink className={linkClass} to="/candidates/new" onClick={closeMenu}>
                  <span aria-hidden="true">+</span> Novi kandidat
                </NavLink>
              </li>
            )}
          </ul>

          <div className="d-flex align-items-center gap-2 app-account">
            {isAuthenticated ? (
              <>
                <span className="account-name">{user?.name}</span>
                <button
                  type="button"
                  className="btn btn-outline-light btn-sm app-account-button"
                  onClick={() => {
                    closeMenu()
                    dispatch(logout())
                  }}
                >
                  Odjava
                </button>
              </>
            ) : (
              <Link className="btn btn-light btn-sm app-login-button" to="/login" onClick={closeMenu}>
                Prijava
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
