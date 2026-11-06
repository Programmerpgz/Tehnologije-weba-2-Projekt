// Zakazivanje vožnje. Ugniježđena ruta unutar detalja kandidata: /candidates/:candidateId/lessons/new
import { useDispatch } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import Card from '../components/Card.jsx'
import LessonForm from '../components/LessonForm.jsx'
import RequestState from '../components/RequestState.jsx'
import { useLookups } from '../hooks/useLookups.js'
import { lessonValuesToPayload } from '../logic/lessonForm.js'
import { createLesson } from '../store/lessonsSlice.js'

export default function LessonFormPage() {
  const { candidateId } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { instructors, status, error, reload } = useLookups()

  const handleSubmit = async (values) => {
    await dispatch(createLesson(lessonValuesToPayload(values, Number(candidateId)))).unwrap()
    navigate(`/candidates/${candidateId}`, { state: { notice: 'Vožnja je zakazana.' } })
  }

  return (
    <Card title="Nova vožnja">
      <RequestState status={status} error={error} onRetry={reload}>
        <LessonForm instructors={instructors} cancelTo={`/candidates/${candidateId}`} onSubmit={handleSubmit} />
      </RequestState>
    </Card>
  )
}
