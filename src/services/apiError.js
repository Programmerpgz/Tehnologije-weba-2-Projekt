// Pogreška API-ja s vrstom (kind) po kojoj sučelje razlikuje slučajeve:
// 'network' (poslužitelj nedostupan), 'unauthorized' (401), 'server' (5xx),
// 'validation' (400), 'client' (ostalo, npr. 403, 404, 409) i 'config' (nedostaje postavka).
export class ApiError extends Error {
  constructor({ kind, status = null, message, fields = {} }) {
    super(message)
    this.name = 'ApiError'
    this.kind = kind
    this.status = status
    this.fields = fields
  }
}

export const networkError = () =>
  new ApiError({
    kind: 'network',
    message: 'Poslužitelj nije dostupan. Provjerite je li pokrenut i pokušajte ponovno.',
  })

// Iz statusa i tijela odgovora izrađuje pogrešku s porukom razumljivom korisniku.
// Tehnički detalji ne ulaze u poruku, njih http.js ispisuje u konzolu.
export const errorFromResponse = (status, body) => {
  const serverMessage = typeof body?.message === 'string' ? body.message : ''
  const fields = body?.fields && typeof body.fields === 'object' ? body.fields : {}

  if (status === 401) {
    return new ApiError({
      kind: 'unauthorized',
      status,
      message: serverMessage || 'Prijava je istekla. Prijavite se ponovno.',
    })
  }
  if (status >= 500) {
    return new ApiError({
      kind: 'server',
      status,
      message: 'Na poslužitelju je došlo do pogreške. Pokušajte ponovno kasnije.',
    })
  }
  return new ApiError({
    kind: status === 400 ? 'validation' : 'client',
    status,
    message: serverMessage || 'Zahtjev nije uspio.',
    fields,
  })
}
