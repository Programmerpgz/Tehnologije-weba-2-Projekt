// Podaci o kandidatu na zaslonu s detaljima.
import { formatDate } from '../logic/dates.js'
import Card from './Card.jsx'

const orDash = (value) => value || '—'

export default function CandidateInfo({ candidate }) {
  const items = [
    ['Broj kandidata', candidate.candidateNumber],
    ['Kategorija', orDash(candidate.categoryLabel)],
    ['Instruktor', orDash(candidate.instructorName)],
    ['Datum rođenja', formatDate(candidate.dateOfBirth)],
    ['Datum upisa', formatDate(candidate.enrolledAt)],
    ['E-pošta', orDash(candidate.email)],
    ['Telefon', orDash(candidate.phone)],
    ['Ispit iz prometnih propisa', candidate.theoryPassed ? 'Položen' : 'Nije položen'],
  ]

  return (
    <Card title="Podaci o kandidatu">
      <dl className="row mb-0">
        {items.map(([label, value]) => (
          <div key={label} className="col-sm-6 col-lg-3 mb-3">
            <dt className="text-muted small fw-normal">{label}</dt>
            <dd className="mb-0">{value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  )
}
