// Prikazuje se za svaku adresu koja ne postoji.
import { Link } from 'react-router-dom'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

export default function NotFoundPage() {
  useDocumentTitle('Stranica ne postoji')
  return (
    <div className="text-center py-5">
      <h1 className="h3">Stranica ne postoji</h1>
      <p className="text-muted">Adresa koju ste upisali ne postoji.</p>
      <Link to="/candidates" className="btn btn-primary">
        Natrag na kandidate
      </Link>
    </div>
  )
}
