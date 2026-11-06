// Obrazac za zakazivanje vožnje. Preklapanje termina javlja poslužitelj uz polje startTime.
import { Link } from 'react-router-dom'
import { useForm } from '../hooks/useForm.js'
import { emptyLessonForm, validateLesson } from '../logic/lessonForm.js'
import { fullName } from '../logic/names.js'
import Alert from './Alert.jsx'
import FormField from './FormField.jsx'

const DURATION_OPTIONS = [
  { value: '45', label: '45 minuta' },
  { value: '90', label: '90 minuta' },
]

export default function LessonForm({ instructors, cancelTo, onSubmit }) {
  const { values, errors, formError, isSubmitting, handleChange, handleSubmit } = useForm({
    initialValues: emptyLessonForm,
    validate: (formValues) => validateLesson(formValues, new Date()),
    onSubmit,
  })

  const instructorOptions = instructors.map((instructor) => ({ value: String(instructor.id), label: fullName(instructor) }))

  return (
    <form onSubmit={handleSubmit} noValidate>
      {formError && <Alert variant="danger">{formError}</Alert>}

      <div className="row">
        <div className="col-md-6">
          <FormField name="instructorId" label="Instruktor" as="select" options={instructorOptions} value={values.instructorId} error={errors.instructorId} onChange={handleChange} required />
        </div>
        <div className="col-md-6">
          <FormField name="durationMinutes" label="Trajanje" as="select" options={DURATION_OPTIONS} value={values.durationMinutes} error={errors.durationMinutes} onChange={handleChange} required />
        </div>
        <div className="col-md-6">
          <FormField name="date" label="Datum" type="date" value={values.date} error={errors.date} onChange={handleChange} required />
        </div>
        <div className="col-md-6">
          <FormField name="startTime" label="Vrijeme početka" type="time" value={values.startTime} error={errors.startTime} onChange={handleChange} required />
        </div>
      </div>

      <FormField name="note" label="Napomena" as="textarea" value={values.note} error={errors.note} onChange={handleChange} />

      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Spremanje…' : 'Zakaži vožnju'}
        </button>
        <Link to={cancelTo} className="btn btn-outline-secondary">
          Odustani
        </Link>
      </div>
    </form>
  )
}
