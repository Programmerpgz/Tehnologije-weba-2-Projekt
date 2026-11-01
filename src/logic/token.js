// JWT ima tri dijela odvojena točkom; srednji dio je JSON s podacima (payload).
const decodePayload = (token) => {
  try {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    return JSON.parse(atob(base64))
  } catch {
    return null
  }
}

// Token koji se ne može pročitati smatra se isteklim. Ako nema polje exp, odluku prepuštamo poslužitelju.
export const isTokenExpired = (token, nowMs) => {
  const payload = decodePayload(token)
  if (!payload) return true
  if (typeof payload.exp !== 'number') return false
  return payload.exp * 1000 <= nowMs
}
