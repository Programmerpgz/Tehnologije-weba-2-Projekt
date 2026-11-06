// Unos novog kandidata (/candidates/new) i uređivanje postojećeg (/candidates/:candidateId/edit).
// Isti obrazac, a razlikuju se početne vrijednosti i radnja pri predaji.
import { useDispatch } from 'react-redux'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Alert from '../components/Alert.jsx'
import CandidateForm from '../components/CandidateForm.jsx'
import PageHeader from '../components/PageHeader.jsx'
import RequestState from '../components/RequestState.jsx'
import { useCandidateData } from '../hooks/useCandidateData.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { candidateToFormValues, emptyCandidateForm, formValuesToPayload } from '../logic/candidateForm.js'
import { findById } from '../logic/collections.js'
import { createCandidate, updateCandidate } from '../store/candidatesSlice.js'

export default function CandidateFormPage() {
  const { candidateId } = useParams()
  const isEdit = candidateId !== undefined
  useDocumentTitle(isEdit ? 'Uređivanje kandidata' : 'Novi kandidat')

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { candidates, categories, instructors, status, error, reload } = useCandidateData()
  const candidate = isEdit ? findById(candidates, candidateId) : undefined

  // Greške (npr. 400 s poljima) bacaju se dalje: useForm ih prikazuje uz odgovarajuća polja.
  const handleSubmit = async (values) => {
    const payload = formValuesToPayload(values)
    if (isEdit) {
      await dispatch(updateCandidate({ id: candidate.id, data: payload })).unwrap()
      navigate(`/candidates/${candidate.id}`, { state: { notice: 'Promjene su spremljene.' } })
    } else {
      await dispatch(createCandidate(payload)).unwrap()
      navigate('/candidates', { state: { notice: 'Kandidat je dodan.' } })
    }
  }

  return (
    <>
      <PageHeader title={isEdit ? 'Uređivanje kandidata' : 'Novi kandidat'} />
      <RequestState status={status} error={error} onRetry={reload}>
        {isEdit && !candidate ? (
          <Alert variant="warning">
            Kandidat ne postoji. <Link to="/candidates">Natrag na popis</Link>
          </Alert>
        ) : (
          <CandidateForm
            initialValues={candidate ? candidateToFormValues(candidate) : emptyCandidateForm}
            categories={categories}
            instructors={instructors}
            submitLabel={isEdit ? 'Spremi promjene' : 'Dodaj kandidata'}
            cancelTo={isEdit ? `/candidates/${candidate.id}` : '/candidates'}
            onSubmit={handleSubmit}
          />
        )}
      </RequestState>
    </>
  )
}
