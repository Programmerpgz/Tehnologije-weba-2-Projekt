// Obrazac kandidata: početne vrijednosti, provjera unosa i pretvorba u oblik koji prima API.
// Vrijednosti u obrascu su uvijek tekst (ili da/ne za kvačicu), a API traži brojeve.
import { calculateAge, isValidIsoDate } from './dates.js'
import {
  EMAIL_PATTERN,
  PHONE_PATTERN,
  REQUIRED_MESSAGE,
  isBlank,
  validateOptionalPattern,
  validateRequiredText,
  withoutEmpty,
} from './validators.js'

const CANDIDATE_NUMBER_PATTERN = /^AK-\d{4}-\d{3}$/
const MINIMUM_AGE = 16

export const emptyCandidateForm = {
  firstName: '',
  lastName: '',
  candidateNumber: '',
  categoryId: '',
  instructorId: '',
  dateOfBirth: '',
  email: '',
  phone: '',
  enrolledAt: '',
  theoryPassed: false,
}

// Zapis s poslužitelja -> vrijednosti za obrazac (null i undefined postaju prazan tekst).
export const candidateToFormValues = (candidate) => ({
  firstName: candidate.firstName ?? '',
  lastName: candidate.lastName ?? '',
  candidateNumber: candidate.candidateNumber ?? '',
  categoryId: String(candidate.categoryId ?? ''),
  instructorId: String(candidate.instructorId ?? ''),
  dateOfBirth: candidate.dateOfBirth ?? '',
  email: candidate.email ?? '',
  phone: candidate.phone ?? '',
  enrolledAt: candidate.enrolledAt ?? '',
  theoryPassed: Boolean(candidate.theoryPassed),
})

const validateCandidateNumber = (value) => {
  if (isBlank(value)) return REQUIRED_MESSAGE
  return CANDIDATE_NUMBER_PATTERN.test(value.trim()) ? '' : 'Oblik mora biti AK-GGGG-NNN, npr. AK-2026-001.'
}

const validateDateOfBirth = (value, now) => {
  if (isBlank(value)) return REQUIRED_MESSAGE
  if (!isValidIsoDate(value)) return 'Neispravan datum.'
  if (calculateAge(value, now) < MINIMUM_AGE) return `Kandidat mora imati najmanje ${MINIMUM_AGE} godina.`
  return ''
}

const validateEnrolledAt = (value) => {
  if (isBlank(value)) return REQUIRED_MESSAGE
  return isValidIsoDate(value) ? '' : 'Neispravan datum.'
}

// Vraća objekt { polje: 'poruka' } samo za neispravna polja; prazan objekt znači da je sve u redu.
export const validateCandidate = (values, now) =>
  withoutEmpty({
    firstName: validateRequiredText(values.firstName, 2, 40),
    lastName: validateRequiredText(values.lastName, 2, 40),
    candidateNumber: validateCandidateNumber(values.candidateNumber),
    categoryId: isBlank(values.categoryId) ? 'Odaberite kategoriju.' : '',
    dateOfBirth: validateDateOfBirth(values.dateOfBirth, now),
    email: validateOptionalPattern(values.email, EMAIL_PATTERN, 'Unesite ispravnu adresu e-pošte.'),
    phone: validateOptionalPattern(values.phone, PHONE_PATTERN, 'Telefon: 8 do 16 znamenki, smije počinjati s +.'),
    enrolledAt: validateEnrolledAt(values.enrolledAt),
  })

// Vrijednosti iz obrasca -> tijelo zahtjeva. Prazna neobavezna polja se izostavljaju.
export const formValuesToPayload = (values) => ({
  firstName: values.firstName.trim(),
  lastName: values.lastName.trim(),
  candidateNumber: values.candidateNumber.trim(),
  categoryId: Number(values.categoryId),
  dateOfBirth: values.dateOfBirth,
  enrolledAt: values.enrolledAt,
  theoryPassed: values.theoryPassed,
  ...(values.instructorId !== '' && { instructorId: Number(values.instructorId) }),
  ...(values.email.trim() !== '' && { email: values.email.trim() }),
  ...(values.phone.trim() !== '' && { phone: values.phone.trim() }),
})
