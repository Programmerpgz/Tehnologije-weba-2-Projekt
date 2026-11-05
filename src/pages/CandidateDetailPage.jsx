// Detalji kandidata s njegovim vožnjama. Nadređena ruta: ugniježđena ruta "lessons/new"
// (obrazac za zakazivanje vožnje) prikazuje se unutar ovog zaslona preko <Outlet />.
import { useSelector } from 'react-redux'
import { Link, Outlet, useNavigate, useParams } from 'react-router-dom'
import Alert from '../components/Alert.jsx'
import CandidateInfo from '../components/CandidateInfo.jsx'
import CandidateLessons from '../components/CandidateLessons.jsx'
import ConfirmDelete from '../components/ConfirmDelete.jsx'
import DismissibleNotice from '../components/DismissibleNotice.jsx'
import PageHeader from '../components/PageHeader.jsx'
import RequestState from '../components/RequestState.jsx'
import { useCandidateData } from '../hooks/useCandidateData.js'
import { useDeleteCandidate } from '../hooks/useDeleteCandidate.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useFlashNotice } from '../hooks/useFlashNotice.js'
import { enrichCandidates } from '../logic/candidates.js'
import { findById } from '../logic/collections.js'
import { fullName } from '../logic/names.js'
import { selectIsAuthenticated } from '../store/authSlice.js'

export default function CandidateDetailPage() {
  const { candidateId } = useParams()
  const navigate = useNavigate()
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const { candidates, categories, instructors, status, error, reload } = useCandidateData()
  const [notice, setNotice] = useFlashNotice()
  const remove = useDeleteCandidate({
    onDeleted: () => navigate('/candidates', { state: { notice: 'Kandidat je obrisan.' } }),
  })

  const found = findById(candidates, candidateId)
  const candidate = found ? enrichCandidates([found], categories, instructors)[0] : undefined
  useDocumentTitle(candidate ? fullName(candidate) : 'Kandidat')

  return (
    <RequestState status={status} error={error} onRetry={reload}>
      {!candidate ? (
        <Alert variant="warning">
          Kandidat ne postoji. <Link to="/candidates">Natrag na popis</Link>
        </Alert>
      ) : (
        <>
          <PageHeader title={fullName(candidate)}>
            <Link to="/candidates" className="btn btn-outline-secondary">
              Natrag na popis
            </Link>
            {isAuthenticated && (
              <>
                <Link to="lessons/new" className="btn btn-primary">
                  Zakaži vožnju
                </Link>
                <Link to={`/candidates/${candidate.id}/edit`} className="btn btn-outline-primary">
                  Uredi
                </Link>
                <button type="button" className="btn btn-outline-danger" onClick={() => remove.requestDelete(candidate.id)}>
                  Obriši
                </button>
              </>
            )}
          </PageHeader>

          <DismissibleNotice message={notice} onDismiss={() => setNotice('')} />
          {remove.error && <Alert variant="danger">{remove.error}</Alert>}
          {remove.pendingId !== null && (
            <ConfirmDelete
              message={`Obrisati kandidata ${fullName(candidate)}? Obrisat će se i sve njegove vožnje.`}
              isBusy={remove.isDeleting}
              onConfirm={remove.confirm}
              onCancel={remove.cancel}
            />
          )}

          <CandidateInfo candidate={candidate} />
          <Outlet />
          <CandidateLessons candidateId={candidateId} canEdit={isAuthenticated} />
        </>
      )}
    </RequestState>
  )
}
