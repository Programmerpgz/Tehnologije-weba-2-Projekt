// Ulazna točka aplikacije: povezuje Redux store i router s komponentom App.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import './styles.css'
import App from './App.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import { setUnauthorizedHandler } from './services/http.js'
import { store } from './store/index.js'
import { logout } from './store/authSlice.js'
import { persistSession } from './store/persistSession.js'

// Istek tokena obrađuje se na jednom mjestu: svaki odgovor 401 odjavljuje korisnika,
// a ProtectedRoute ga zatim šalje na prijavu.
setUnauthorizedHandler(() => store.dispatch(logout()))
persistSession(store)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <ErrorBoundary>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ErrorBoundary>
    </Provider>
  </StrictMode>,
)
