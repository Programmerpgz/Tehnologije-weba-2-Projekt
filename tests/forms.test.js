import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  candidateToFormValues,
  emptyCandidateForm,
  formValuesToPayload,
  validateCandidate,
} from '../src/logic/candidateForm.js'
import { emptyLessonForm, lessonValuesToPayload, validateLesson } from '../src/logic/lessonForm.js'
import { validateLogin } from '../src/logic/loginForm.js'
import { calculateAge, formatDate, isValidIsoDate, toIsoDate } from '../src/logic/dates.js'

// Fiksni "danas" čini testove ponovljivima: 15. 10. 2026. u 10:00.
const now = new Date(2026, 9, 15, 10, 0)

const validCandidate = {
  ...emptyCandidateForm,
  firstName: 'Ana',
  lastName: 'Horvat',
  candidateNumber: 'AK-2026-001',
  categoryId: '2',
  dateOfBirth: '2000-05-01',
  enrolledAt: '2026-09-01',
}

test('datumi: oblik, postojanje, dob i prikaz', () => {
  assert.equal(isValidIsoDate('2026-02-28'), true)
  assert.equal(isValidIsoDate('2026-02-31'), false)
  assert.equal(isValidIsoDate('05.03.2026'), false)
  assert.equal(formatDate('2026-03-05'), '05.03.2026.')
  assert.equal(toIsoDate(now), '2026-10-15')
  assert.equal(calculateAge('2010-10-16', now), 15)
  assert.equal(calculateAge('2010-10-15', now), 16)
})

test('ispravan kandidat nema pogrešaka', () => {
  assert.deepEqual(validateCandidate(validCandidate, now), {})
})

test('prazan obrazac kandidata javlja sva obavezna polja', () => {
  const errors = validateCandidate(emptyCandidateForm, now)
  assert.deepEqual(
    Object.keys(errors).sort(),
    ['candidateNumber', 'categoryId', 'dateOfBirth', 'enrolledAt', 'firstName', 'lastName'].sort(),
  )
})

test('kandidat: broj, dob, e-pošta i telefon', () => {
  const errors = validateCandidate(
    { ...validCandidate, candidateNumber: 'AK-26-1', dateOfBirth: '2012-01-01', email: 'abc', phone: '12' },
    now,
  )
  assert.ok(errors.candidateNumber)
  assert.match(errors.dateOfBirth, /16 godina/)
  assert.ok(errors.email)
  assert.ok(errors.phone)
})

test('kandidat: pretvorba u tijelo zahtjeva izostavlja prazna neobavezna polja i pretvara brojeve', () => {
  const payload = formValuesToPayload({ ...validCandidate, firstName: '  Ana ', instructorId: '3', phone: '' })
  assert.equal(payload.firstName, 'Ana')
  assert.equal(payload.categoryId, 2)
  assert.equal(payload.instructorId, 3)
  assert.equal('phone' in payload, false)
  assert.equal('email' in payload, false)
})

test('kandidat: zapis s poslužitelja puni obrazac (null postaje prazan tekst)', () => {
  const values = candidateToFormValues({ ...validCandidate, id: 7, categoryId: 2, instructorId: null, email: undefined })
  assert.equal(values.categoryId, '2')
  assert.equal(values.instructorId, '')
  assert.equal(values.email, '')
})

const validLesson = { ...emptyLessonForm, instructorId: '1', date: '2026-10-20', startTime: '14:30' }

test('ispravna vožnja nema pogrešaka', () => {
  assert.deepEqual(validateLesson(validLesson, now), {})
})

test('vožnja: prošlost, radno vrijeme i trajanje', () => {
  assert.match(validateLesson({ ...validLesson, date: '2026-10-14' }, now).date, /prošlosti/)
  assert.match(validateLesson({ ...validLesson, startTime: '06:30' }, now).startTime, /7:00/)
  assert.match(validateLesson({ ...validLesson, startTime: '20:30' }, now).startTime, /20:00/)
  assert.deepEqual(validateLesson({ ...validLesson, startTime: '18:30', durationMinutes: '90' }, now), {})
  assert.deepEqual(validateLesson({ ...validLesson, startTime: '19:15', durationMinutes: '45' }, now), {})
  assert.match(
    validateLesson({ ...validLesson, startTime: '18:31', durationMinutes: '90' }, now).startTime,
    /završiti najkasnije u 20:00/,
  )
  assert.match(
    validateLesson({ ...validLesson, startTime: '19:16', durationMinutes: '45' }, now).startTime,
    /završiti najkasnije u 20:00/,
  )
  assert.ok(validateLesson({ ...validLesson, date: '2026-10-15', startTime: '09:00' }, now).startTime)
  assert.deepEqual(validateLesson({ ...validLesson, date: '2026-10-15', startTime: '11:00' }, now), {})
  assert.ok(validateLesson({ ...validLesson, durationMinutes: '60' }, now).durationMinutes)
})

test('vožnja: pretvorba u tijelo zahtjeva', () => {
  const payload = lessonValuesToPayload({ ...validLesson, durationMinutes: '90', note: ' ' }, 5)
  assert.deepEqual(payload, {
    candidateId: 5,
    instructorId: 1,
    date: '2026-10-20',
    startTime: '14:30',
    durationMinutes: 90,
  })
})

test('prijava: obavezna polja i oblik e-pošte', () => {
  assert.deepEqual(Object.keys(validateLogin({ email: '', password: '' })).sort(), ['email', 'password'])
  assert.ok(validateLogin({ email: 'nije-adresa', password: 'x' }).email)
  assert.deepEqual(validateLogin({ email: 'test@autoskola.hr', password: 'lozinka123' }), {})
})
