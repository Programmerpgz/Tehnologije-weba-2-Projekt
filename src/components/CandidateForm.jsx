// Obrazac kandidata za unos i uređivanje (isti obrazac, različite početne vrijednosti).
import { Link } from 'react-router-dom'
import { useForm } from '../hooks/useForm.js'
import { validateCandidate } from '../logic/candidateForm.js'
import { categoryLabel, fullName } from '../logic/names.js'
import Alert from './Alert.jsx'
import FormField from './FormField.jsx'

export default function CandidateForm({ initialValues, categories, instructors, submitLabel, cancelTo, onSubmit }) {
  const { values, errors, formError, isSubmitting, handleChange, handleSubmit } = useForm({
    initialValues,
    validate: (formValues) => validateCandidate(formValues, new Date()),
    onSubmit,
  })

  const categoryOptions = categories.map((category) => ({ value: String(category.id), label: categoryLabel(category) }))
  const instructorOptions = instructors.map((instructor) => ({ value: String(instructor.id), label: fullName(instructor) }))

  return (
    <form onSubmit={handleSubmit} noValidate>
      {formError && <Alert variant="danger">{formError}</Alert>}

      <div className="row">
        <div className="col-md-6">
          <FormField name="firstName" label="Ime" value={values.firstName} error={errors.firstName} onChange={handleChange} required />
        </div>
        <div className="col-md-6">
          <FormField name="lastName" label="Prezime" value={values.lastName} error={errors.lastName} onChange={handleChange} required />
        </div>
        <div className="col-md-6">
          <FormField
            name="candidateNumber"
            label="Broj kandidata (AK-GGGG-NNN)"
            value={values.candidateNumber}
            error={errors.candidateNumber}
            onChange={handleChange}
            placeholder="AK-2026-001"
            required
          />
        </div>
        <div className="col-md-6">
          <FormField
            name="categoryId"
            label="Kategorija"
            as="select"
            options={categoryOptions}
            value={values.categoryId}
            error={errors.categoryId}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-6">
          <FormField
            name="instructorId"
            label="Instruktor"
            as="select"
            options={instructorOptions}
            placeholder="Bez instruktora"
            value={values.instructorId}
            error={errors.instructorId}
            onChange={handleChange}
          />
        </div>
        <div className="col-md-6">
          <FormField name="dateOfBirth" label="Datum rođenja" type="date" value={values.dateOfBirth} error={errors.dateOfBirth} onChange={handleChange} required />
        </div>
        <div className="col-md-6">
          <FormField name="email" label="E-pošta" type="email" value={values.email} error={errors.email} onChange={handleChange} />
        </div>
        <div className="col-md-6">
          <FormField name="phone" label="Telefon" type="tel" value={values.phone} error={errors.phone} onChange={handleChange} />
        </div>
        <div className="col-md-6">
          <FormField name="enrolledAt" label="Datum upisa" type="date" value={values.enrolledAt} error={errors.enrolledAt} onChange={handleChange} required />
        </div>
      </div>

      <FormField name="theoryPassed" label="Položen ispit iz propisa" type="checkbox" value={values.theoryPassed} onChange={handleChange} />

      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Spremanje…' : submitLabel}
        </button>
        <Link to={cancelTo} className="btn btn-outline-secondary">
          Odustani
        </Link>
      </div>
    </form>
  )
}
