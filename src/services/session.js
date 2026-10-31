// Spremanje prijave u localStorage, kako bi preživjela osvježavanje stranice.
const STORAGE_KEY = 'autoskola.session'

export const loadSession = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export const loadToken = () => loadSession()?.token ?? null

export const saveSession = (session) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
  } catch (error) {
    console.error('Prijavu nije moguće spremiti u preglednik.', error)
  }
}

export const clearSession = () => {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (error) {
    console.error('Prijavu nije moguće ukloniti iz preglednika.', error)
  }
}
