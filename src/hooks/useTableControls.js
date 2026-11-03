// Stanje tablice: pretraga, filtri, sortiranje i straničenje. Samu obradu podataka
// radi čista funkcija processRows. Koriste ga popis kandidata i popis vožnji.
import { useMemo, useState } from 'react'
import { processRows, toggleSort } from '../logic/tableData.js'

export const useTableControls = (rows, { searchFields = [], initialSort, initialFilters = {}, initialPerPage = 10 }) => {
  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState(initialFilters)
  const [sort, setSort] = useState(initialSort ?? { key: null, direction: 'asc' })
  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(initialPerPage)

  // Ono što se prikazuje (stranica zapisa, broj stranica) izračunava se, a ne sprema.
  const result = useMemo(
    () => processRows(rows, { query, searchFields, filters, sort, page, perPage }),
    [rows, query, searchFields, filters, sort, page, perPage],
  )

  // Svaka promjena upita, filtra ili veličine stranice vraća prikaz na prvu stranicu.
  const changeQuery = (value) => {
    setQuery(value)
    setPage(1)
  }
  const changeFilter = (field, value) => {
    setFilters((current) => ({ ...current, [field]: value }))
    setPage(1)
  }
  const changePerPage = (value) => {
    setPerPage(value)
    setPage(1)
  }
  const changeSort = (key) => setSort((current) => toggleSort(current, key))

  return {
    query,
    filters,
    sort,
    perPage,
    page: result.page,
    pageRows: result.rows,
    totalItems: result.totalItems,
    totalPages: result.totalPages,
    changeQuery,
    changeFilter,
    changePerPage,
    changeSort,
    changePage: setPage,
  }
}
