// Jedino mjesto u aplikaciji na kojem se poziva fetch.
// Komponente i store koriste servise (candidatesService.js i ostale), a oni ovaj modul.
import { ApiError, errorFromResponse, networkError } from './apiError.js'
import { loadToken } from './session.js'

// Bazna adresa dolazi iz datoteke .env (VITE_API_URL), a ne iz koda.
const BASE_URL = import.meta.env.VITE_API_URL

// Što učiniti kada poslužitelj odbije token (401). Postavlja se jednom pri pokretanju (main.jsx),
// pa se istek prijave obrađuje na jednom mjestu, a ovaj modul ne mora znati ništa o storeu.
let onUnauthorized = () => {}
export const setUnauthorizedHandler = (handler) => {
  onUnauthorized = handler
}

const request = async (method, path, body) => {
  if (!BASE_URL) {
    throw new ApiError({
      kind: 'config',
      message: 'Adresa poslužitelja nije postavljena. Provjerite VITE_API_URL u datoteci .env.',
    })
  }

  const token = loadToken()
  const headers = {
    ...(body !== undefined && { 'Content-Type': 'application/json' }),
    ...(token && { Authorization: `Bearer ${token}` }),
  }

  let response
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch (error) {
    console.error(`${method} ${path}: poslužitelj nije dostupan`, error)
    throw networkError()
  }

  if (response.status === 204) return null

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    console.error(`${method} ${path}: status ${response.status}`, data)
    const error = errorFromResponse(response.status, data)
    if (error.kind === 'unauthorized' && token) onUnauthorized()
    throw error
  }

  return data
}

export const get = (path) => request('GET', path)
export const post = (path, body) => request('POST', path, body)
export const put = (path, body) => request('PUT', path, body)
export const patch = (path, body) => request('PATCH', path, body)
export const remove = (path) => request('DELETE', path)
