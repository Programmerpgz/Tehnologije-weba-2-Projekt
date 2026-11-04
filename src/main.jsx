// Ulazna točka aplikacije: povezuje Redux store i router s komponentom App.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { setUnauthorizedHandler } from './services/http.js'
import { store } from './store/index.js'
import { logout } from './store/authSlice.js'
import { persistSession } from './store/persistSession.js'

// Obrada isteka tokena
setUnauthorizedHandler(() => store.dispatch(logout()))

// Vraćanje spremljene sesije
persistSession(store)

// Pokretanje aplikacije
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </StrictMode>,
)