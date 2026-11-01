import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  compareValues,
  filterRows,
  getTotalPages,
  paginateRows,
  processRows,
  searchRows,
  sortRows,
  toggleSort,
} from '../src/logic/tableData.js'
import { normalizeText } from '../src/logic/text.js'

const rows = [
  { id: 1, lastName: 'Čorić', firstName: 'Ana', categoryId: 2, theoryPassed: true },
  { id: 2, lastName: 'Horvat', firstName: 'Ivan', categoryId: 1, theoryPassed: false },
  { id: 3, lastName: 'Babić', firstName: 'Marko', categoryId: 2, theoryPassed: false },
]

test('normalizeText uklanja dijakritike i đ', () => {
  assert.equal(normalizeText('Čorić Đuro Šime Žaja'), 'coric duro sime zaja')
})

test('searchRows ne razlikuje velika slova ni dijakritike', () => {
  const found = searchRows(rows, 'CORIC', ['lastName', 'firstName'])
  assert.deepEqual(found.map((row) => row.id), [1])
})

test('searchRows s praznim upitom vraća sve zapise', () => {
  assert.equal(searchRows(rows, '   ', ['lastName']).length, 3)
})

test('filterRows uspoređuje vrijednosti kao tekst, a prazan filter propušta sve', () => {
  assert.deepEqual(filterRows(rows, { categoryId: '2', theoryPassed: '' }).map((row) => row.id), [1, 3])
  assert.deepEqual(filterRows(rows, { theoryPassed: 'false' }).map((row) => row.id), [2, 3])
})

test('sortRows sortira u oba smjera i ne mijenja ulazno polje', () => {
  const before = rows.map((row) => row.id)
  const ascending = sortRows(rows, { key: 'lastName', direction: 'asc' })
  const descending = sortRows(rows, { key: 'lastName', direction: 'desc' })
  assert.deepEqual(ascending.map((row) => row.id), [3, 1, 2])
  assert.deepEqual(descending.map((row) => row.id), [2, 1, 3])
  assert.deepEqual(rows.map((row) => row.id), before)
})

test('compareValues poštuje hrvatski abecedni redoslijed i brojeve', () => {
  assert.ok(compareValues('Čorić', 'Dujmović') < 0)
  assert.ok(compareValues(2, 10) < 0)
  assert.ok(compareValues(false, true) < 0)
})

test('toggleSort: novi stupac uzlazno, isti stupac mijenja smjer', () => {
  assert.deepEqual(toggleSort({ key: 'a', direction: 'desc' }, 'b'), { key: 'b', direction: 'asc' })
  assert.deepEqual(toggleSort({ key: 'b', direction: 'asc' }, 'b'), { key: 'b', direction: 'desc' })
  assert.deepEqual(toggleSort({ key: 'b', direction: 'desc' }, 'b'), { key: 'b', direction: 'asc' })
})

test('straničenje: broj stranica i isječak zapisa', () => {
  assert.equal(getTotalPages(46, 10), 5)
  assert.equal(getTotalPages(0, 10), 1)
  assert.deepEqual(paginateRows([1, 2, 3, 4, 5], 2, 2), [3, 4])
})

test('processRows spaja korake i ograničava stranicu na postojeći raspon', () => {
  const options = {
    query: '',
    searchFields: ['lastName'],
    filters: { categoryId: '2' },
    sort: { key: 'lastName', direction: 'asc' },
    page: 9,
    perPage: 1,
  }
  const result = processRows(rows, options)
  assert.equal(result.totalItems, 2)
  assert.equal(result.totalPages, 2)
  assert.equal(result.page, 2)
  assert.deepEqual(result.rows.map((row) => row.id), [1])
})
