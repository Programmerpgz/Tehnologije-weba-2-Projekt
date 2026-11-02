// Prijavu sprema u preglednik čim se token promijeni (prijava ili odjava).
// Reduceri moraju biti čisti, pa se spremanje ne radi u njima nego ovdje.
import { clearSession, saveSession } from '../services/session.js'

export const persistSession = (store) => {
  let lastToken = store.getState().auth.token

  store.subscribe(() => {
    const { token, user } = store.getState().auth
    if (token === lastToken) return
    lastToken = token
    if (token) saveSession({ token, user })
    else clearSession()
  })
}
