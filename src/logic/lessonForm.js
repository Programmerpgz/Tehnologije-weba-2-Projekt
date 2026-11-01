// Obrazac vožnje: početne vrijednosti, provjera unosa i pretvorba u oblik koji prima API.
// Preklapanje termina provjerava samo poslužitelj (klijent nema sve vožnje instruktora).
import { isValidIsoDate, toIsoDate } from './dates.js'
import { REQUIRED_MESSAGE, isBlank, withoutEmpty } from './validators.js'

const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/
const FIRST_HOUR = 7
const LAST_HOUR = 20

export const emptyLessonForm = {
  instructorId: '',
  date: '',
  startTime: '',
  durationMinutes: '45',
  note: '',
}

const toMinutes = (time) => {
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}

const validateDate = (value, now) => {
  if (isBlank(value)) return REQUIRED_MESSAGE
  if (!isValidIsoDate(value)) return 'Neispravan datum.'
  if (value < toIsoDate(now)) return 'Vožnja se ne može zakazati u prošlosti.'
  return ''
}

const validateStartTime = (time, date, durationMinutes, now) => {
  if (isBlank(time)) return REQUIRED_MESSAGE
  if (!TIME_PATTERN.test(time)) return 'Unesite vrijeme u obliku HH:MM.'
  const minutes = toMinutes(time)
  if (minutes < FIRST_HOUR * 60 || minutes > LAST_HOUR * 60) {
    return `Vožnja mora početi između ${FIRST_HOUR}:00 i ${LAST_HOUR}:00 sati.`
  }
  if (['45', '90'].includes(durationMinutes) && minutes + Number(durationMinutes) > LAST_HOUR * 60) {
    return `Vožnja mora završiti najkasnije u ${LAST_HOUR}:00 sati.`
  }
  const isToday = date === toIsoDate(now)
  if (isToday && minutes <= now.getHours() * 60 + now.getMinutes()) return 'Vrijeme početka već je prošlo.'
  return ''
}

export const validateLesson = (values, now) =>
  withoutEmpty({
    instructorId: isBlank(values.instructorId) ? 'Odaberite instruktora.' : '',
    date: validateDate(values.date, now),
    startTime: validateStartTime(values.startTime, values.date, values.durationMinutes, now),
    durationMinutes: ['45', '90'].includes(values.durationMinutes) ? '' : 'Odaberite 45 ili 90 minuta.',
    note: String(values.note).length > 300 ? 'Napomena može imati najviše 300 znakova.' : '',
  })

export const lessonValuesToPayload = (values, candidateId) => ({
  candidateId,
  instructorId: Number(values.instructorId),
  date: values.date,
  startTime: values.startTime,
  durationMinutes: Number(values.durationMinutes),
  ...(values.note.trim() !== '' && { note: values.note.trim() }),
})
