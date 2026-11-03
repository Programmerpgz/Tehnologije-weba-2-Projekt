// Pet stanja zahtjeva na jednom mjestu:
// mirovanje (idle), učitavanje (loading), pogreška (failed), prazan rezultat (isEmpty) i uspjeh (children).
// Prazan rezultat NIJE pogreška: zahtjev je uspio, samo nema zapisa.
import Alert from './Alert.jsx'

export default function RequestState({ status, error, isEmpty = false, emptyMessage, onRetry, children }) {
  if (status === 'idle') {
    return <p className="text-muted">Podaci još nisu učitani.</p>
  }

  if (status === 'loading') {
    return (
      <div className="d-flex align-items-center gap-2 py-4" role="status">
        <div className="spinner-border spinner-border-sm" aria-hidden="true" />
        <span>Učitavanje…</span>
      </div>
    )
  }

  if (status === 'failed') {
    return (
      <Alert variant="danger">
        <p className="mb-2">{error?.message ?? 'Došlo je do pogreške.'}</p>
        {onRetry && (
          <button type="button" className="btn btn-outline-danger btn-sm" onClick={onRetry}>
            Pokušaj ponovno
          </button>
        )}
      </Alert>
    )
  }

  if (isEmpty) {
    return <Alert variant="info">{emptyMessage}</Alert>
  }

  return children
}
