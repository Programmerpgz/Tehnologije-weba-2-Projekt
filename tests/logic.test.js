import { test } from 'node:test'
import { Buffer } from 'node:buffer'
import assert from 'node:assert/strict'
import { enrichCandidates } from '../src/logic/candidates.js'
import { enrichLessons } from '../src/logic/lessons.js'
import { findById, indexById } from '../src/logic/collections.js'
import { combineStatuses, getVisibleStatus } from '../src/logic/requestState.js'
import { countBy, summarizeCandidates } from '../src/logic/stats.js'
import { getAllowedTransitions, lessonStatusLabel } from '../src/logic/lessonStatus.js'
import { isTokenExpired } from '../src/logic/token.js'
import { ApiError, errorFromResponse, networkError } from '../src/services/apiError.js'

const categories = [{ id: 1, code: 'A', name: 'Motocikl' }, { id: 2, code: 'B', name: 'Osobni automobil' }]
const instructors = [{ id: 10, firstName: 'Petar', lastName: 'Perić' }]

test('collections: indexById i findById (id iz adrese je tekst)', () => {
  assert.equal(indexById(categories)[2].code, 'B')
  assert.equal(findById(categories, '2').code, 'B')
  assert.equal(findById(categories, 'abc'), undefined)
})

test('enrichCandidates dodaje nazive i ne mijenja ulazne zapise', () => {
  const candidates = [
    { id: 1, firstName: 'Ana', lastName: 'Horvat', categoryId: 2, instructorId: 10 },
    { id: 2, firstName: 'Ivo', lastName: 'Ivić', categoryId: 1 },
  ]
  const result = enrichCandidates(candidates, categories, instructors)
  assert.equal(result[0].categoryCode, 'B')
  assert.equal(result[0].categoryLabel, 'B – Osobni automobil')
  assert.equal(result[0].instructorName, 'Petar Perić')
  assert.equal(result[1].instructorName, '')
  assert.equal('categoryCode' in candidates[0], false)
})

test('enrichLessons dodaje termin i instruktora', () => {
  const [lesson] = enrichLessons([{ id: 1, instructorId: 10, date: '2026-10-20', startTime: '14:30' }], instructors)
  assert.equal(lesson.startsAt, '2026-10-20 14:30')
  assert.equal(lesson.instructorName, 'Petar Perić')
})

test('statistika: grupiranje i zbrojevi', () => {
  assert.deepEqual(countBy(['a', 'b', 'a'], (item) => item), { a: 2, b: 1 })
  const summary = summarizeCandidates([
    { categoryCode: 'B', theoryPassed: true },
    { categoryCode: 'B', theoryPassed: false },
    { categoryCode: 'A', theoryPassed: true },
  ])
  assert.deepEqual(summary, { total: 3, theoryPassed: 2, byCategory: { B: 2, A: 1 } })
})

test('stanje zahtjeva: vidljivo stanje i spajanje', () => {
  assert.equal(getVisibleStatus('loading', true), 'succeeded')
  assert.equal(getVisibleStatus('loading', false), 'loading')
  assert.equal(getVisibleStatus('failed', true), 'failed')
  assert.equal(combineStatuses('succeeded', 'loading'), 'loading')
  assert.equal(combineStatuses('loading', 'failed'), 'failed')
  assert.equal(combineStatuses('succeeded', 'succeeded'), 'succeeded')
  assert.equal(combineStatuses('idle', 'succeeded'), 'idle')
})

test('statusi vožnje: prijelazi i nazivi', () => {
  assert.deepEqual(getAllowedTransitions('scheduled'), ['completed', 'cancelled'])
  assert.deepEqual(getAllowedTransitions('completed'), [])
  assert.equal(lessonStatusLabel('cancelled'), 'Otkazana')
})

const makeToken = (payload) => {
  const encode = (object) => Buffer.from(JSON.stringify(object)).toString('base64url')
  return `${encode({ alg: 'HS256' })}.${encode(payload)}.potpis`
}

test('token: istek se čita iz polja exp', () => {
  const now = Date.UTC(2026, 9, 15)
  assert.equal(isTokenExpired(makeToken({ exp: now / 1000 + 60 }), now), false)
  assert.equal(isTokenExpired(makeToken({ exp: now / 1000 - 60 }), now), true)
  assert.equal(isTokenExpired(makeToken({ sub: 1 }), now), false)
  assert.equal(isTokenExpired('nije-token', now), true)
})

test('pogreške API-ja: nedostupan poslužitelj, 401, 5xx i 400 s poljima', () => {
  assert.equal(networkError().kind, 'network')
  assert.ok(networkError() instanceof ApiError)

  const unauthorized = errorFromResponse(401, null)
  assert.equal(unauthorized.kind, 'unauthorized')
  assert.match(unauthorized.message, /Prijavite se/)

  const server = errorFromResponse(500, { message: 'tehnički tekst' })
  assert.equal(server.kind, 'server')
  assert.doesNotMatch(server.message, /tehnički/)

  const validation = errorFromResponse(400, { message: 'Podaci nisu ispravni.', fields: { email: 'Neispravno.' } })
  assert.equal(validation.kind, 'validation')
  assert.deepEqual(validation.fields, { email: 'Neispravno.' })

  assert.equal(errorFromResponse(409, { message: 'Ne može se obrisati.' }).message, 'Ne može se obrisati.')
})
