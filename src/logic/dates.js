// Pomoćne funkcije za datume u obliku GGGG-MM-DD.
// Datumi se ne pretvaraju preko vremenskih zona, pa nema pomaka za jedan dan.

const pad = (number) => String(number).padStart(2, '0')

// Date -> "GGGG-MM-DD" po lokalnom vremenu.
export const toIsoDate = (date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

// "2026-03-05" -> "05.03.2026."
export const formatDate = (iso) => {
  if (!iso) return ''
  const [year, month, day] = iso.split('-')
  return `${day}.${month}.${year}.`
}

// Provjerava oblik i postojanje datuma (npr. 2026-02-31 nije ispravan).
export const isValidIsoDate = (value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const [year, month, day] = value.split('-').map(Number)
  const date = new Date(Date.UTC(year, month - 1, day))
  return (
    date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
  )
}

// Dob u punim godinama na dan "now".
export const calculateAge = (dateOfBirth, now) => {
  const [year, month, day] = dateOfBirth.split('-').map(Number)
  const currentMonth = now.getMonth() + 1
  const hadBirthday = currentMonth > month || (currentMonth === month && now.getDate() >= day)
  return now.getFullYear() - year - (hadBirthday ? 0 : 1)
}
