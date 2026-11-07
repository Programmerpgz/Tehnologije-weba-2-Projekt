// Zaštićena ruta: neprijavljenog korisnika šalje na prijavu i pamti traženu adresu (state.from),
// kako ga prijava može vratiti točno na nju.
import { useSelector } from 'react-redux'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { selectIsAuthenticated } from '../store/authSlice.js'

export default function ProtectedRoute() {
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }
  return <Outlet />
}
