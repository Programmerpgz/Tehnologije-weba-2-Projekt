// Zajednička pravila provjere unosa. Svaka funkcija vraća poruku pogreške
// ili prazan tekst kada je vrijednost ispravna.

export const REQUIRED_MESSAGE = 'Obavezno polje.'

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
export const PHONE_PATTERN = /^\+?[0-9 ]{8,16}$/

export const isBlank = (value) => String(value ?? '').trim() === ''

// Obavezan tekst duljine od min do max znakova.
export const validateRequiredText = (value, min, max) => {
  if (isBlank(value)) return REQUIRED_MESSAGE
  const length = String(value).trim().length
  if (length < min || length > max) return `Unesite od ${min} do ${max} znakova.`
  return ''
}

// Neobavezno polje: prazno je u redu, a ako je popunjeno mora odgovarati obliku.
export const validateOptionalPattern = (value, pattern, message) => {
  if (isBlank(value)) return ''
  return pattern.test(String(value).trim()) ? '' : message
}

// Iz objekta pogrešaka izbacuje polja bez pogreške, pa prazan objekt znači "sve je u redu".
export const withoutEmpty = (errors) =>
  Object.fromEntries(Object.entries(errors).filter(([, message]) => message !== ''))
