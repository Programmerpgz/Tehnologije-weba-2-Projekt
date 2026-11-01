// Čiste funkcije za pretragu, filtriranje, sortiranje i straničenje.
// Nijedna funkcija ne mijenja ulazno polje: uvijek se vraća novo polje.
import { normalizeText } from './text.js'

export const PER_PAGE_OPTIONS = [10, 20, 50]

// Usporedba dviju vrijednosti za sortiranje (brojevi, da/ne, tekst s hrvatskim pravilima).
export const compareValues = (a, b) => {
  if (typeof a === 'number' && typeof b === 'number') return a - b
  if (typeof a === 'boolean' && typeof b === 'boolean') return Number(a) - Number(b)
  return String(a ?? '').localeCompare(String(b ?? ''), 'hr')
}

// Pretraga: zapis ostaje ako upit sadrži barem jedno od zadanih polja.
export const searchRows = (rows, query, fields) => {
  const needle = normalizeText(query).trim()
  if (needle === '') return rows
  return rows.filter((row) => fields.some((field) => normalizeText(row[field]).includes(needle)))
}

// Filtriranje: filters je objekt oblika { polje: 'vrijednost' }, a prazan tekst znači "sve".
export const filterRows = (rows, filters) =>
  rows.filter((row) =>
    Object.entries(filters).every(([field, wanted]) => wanted === '' || String(row[field]) === wanted),
  )

// Sortiranje radi na kopiji polja ([...rows]), pa original ostaje nepromijenjen.
export const sortRows = (rows, { key, direction }) => {
  if (!key) return rows
  const factor = direction === 'desc' ? -1 : 1
  return [...rows].sort((a, b) => factor * compareValues(a[key], b[key]))
}

// Klik na isti stupac mijenja smjer, klik na novi stupac kreće uzlazno.
export const toggleSort = (sort, key) => {
  if (sort.key !== key) return { key, direction: 'asc' }
  return { key, direction: sort.direction === 'asc' ? 'desc' : 'asc' }
}

export const getTotalPages = (totalItems, perPage) => Math.max(1, Math.ceil(totalItems / perPage))

export const paginateRows = (rows, page, perPage) => rows.slice((page - 1) * perPage, page * perPage)

// Cijeli postupak: pretraga -> filtri -> sortiranje -> stranica.
// Trenutna stranica se ograničava na postojeći raspon (npr. nakon brisanja zadnjeg zapisa).
export const processRows = (rows, { query, searchFields, filters, sort, page, perPage }) => {
  const matching = sortRows(filterRows(searchRows(rows, query, searchFields), filters), sort)
  const totalPages = getTotalPages(matching.length, perPage)
  const currentPage = Math.min(Math.max(page, 1), totalPages)
  return {
    rows: paginateRows(matching, currentPage, perPage),
    totalItems: matching.length,
    totalPages,
    page: currentPage,
  }
}
