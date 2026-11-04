// Popis kandidata: pretraga, filtri, sortiranje, straničenje, brisanje uz potvrdu.
// Dostupan i neprijavljenom korisniku; gumbi za izmjene vide se samo prijavljenima.
import { useMemo } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import Alert from '../components/Alert.jsx'
import ConfirmDelete from '../components/ConfirmDelete.jsx'
import DataTable from '../components/DataTable.jsx'
import DismissibleNotice from '../components/DismissibleNotice.jsx'
import FilterSelect from '../components/FilterSelect.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Pagination from '../components/Pagination.jsx'
import RequestState from '../components/RequestState.jsx'
import SearchBox from '../components/SearchBox.jsx'
import { useCandidateData } from '../hooks/useCandidateData.js'
import { useDeleteCandidate } from '../hooks/useDeleteCandidate.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useFlashNotice } from '../hooks/useFlashNotice.js'
import { useTableControls } from '../hooks/useTableControls.js'
import { enrichCandidates } from '../logic/candidates.js'
import { formatDate } from '../logic/dates.js'
import { categoryLabel, fullName } from '../logic/names.js'
import { summarizeCandidates } from '../logic/stats.js'
import { selectIsAuthenticated } from '../store/authSlice.js'

const SEARCH_FIELDS = ['firstName', 'lastName', 'candidateNumber', 'email', 'instructorName']
const INITIAL_SORT = { key: 'lastName', direction: 'asc' }
const INITIAL_FILTERS = { categoryId: '', theoryPassed: '' }
const THEORY_OPTIONS = [
  { value: 'true', label: 'Položen' },
  { value: 'false', label: 'Nije položen' },
]

export default function CandidatesPage() {
  useDocumentTitle('Kandidati')
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const { candidates, categories, instructors, status, error, reload } = useCandidateData()
  const [notice, setNotice] = useFlashNotice()
  const remove = useDeleteCandidate({ onDeleted: () => setNotice('Kandidat je obrisan.') })

  // Kandidati s dodanim nazivom kategorije i instruktora; po njima se može pretraživati i sortirati.
  const rows = useMemo(() => enrichCandidates(candidates, categories, instructors), [candidates, categories, instructors])
  const table = useTableControls(rows, {
    searchFields: SEARCH_FIELDS,
    initialSort: INITIAL_SORT,
    initialFilters: INITIAL_FILTERS,
  })

  const summary = useMemo(() => summarizeCandidates(rows), [rows])
  const categoryOptions = categories.map((category) => ({ value: String(category.id), label: categoryLabel(category) }))
  // Ime kandidata kojeg se briše izračunava se iz id-a, ne sprema se posebno.
  const candidateToDelete = candidates.find((candidate) => candidate.id === remove.pendingId)

  const columns = [
    { key: 'candidateNumber', label: 'Broj' },
    {
      key: 'lastName',
      label: 'Prezime',
      render: (row) => <Link to={`/candidates/${row.id}`}>{row.lastName}</Link>,
    },
    { key: 'firstName', label: 'Ime' },
    { key: 'categoryCode', label: 'Kategorija' },
    { key: 'instructorName', label: 'Instruktor', render: (row) => row.instructorName || '—' },
    { key: 'enrolledAt', label: 'Upisan', render: (row) => formatDate(row.enrolledAt) },
    { key: 'theoryPassed', label: 'Propisi', render: (row) => (row.theoryPassed ? 'Da' : 'Ne') },
    ...(isAuthenticated
      ? [
          {
            key: 'actions',
            label: 'Radnje',
            sortable: false,
            render: (row) => (
              <div className="d-flex flex-wrap gap-1">
                <Link to={`/candidates/${row.id}/edit`} className="btn btn-outline-primary btn-sm">
                  Uredi
                </Link>
                <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => remove.requestDelete(row.id)}>
                  Obriši
                </button>
              </div>
            ),
          },
        ]
      : []),
  ]

  return (
    <div className="candidates-page">
      <PageHeader
        title="Kandidati"
        eyebrow="Autoškola · Evidencija"
        description="Pregled upisa, ispita i vožnji na jednom mjestu."
      >
        {isAuthenticated && (
          <Link to="/candidates/new" className="btn btn-primary">
            <span aria-hidden="true">+</span> Novi kandidat
          </Link>
        )}
      </PageHeader>

      <DismissibleNotice message={notice} onDismiss={() => setNotice('')} />
      {remove.error && <Alert variant="danger">{remove.error}</Alert>}
      {candidateToDelete && (
        <ConfirmDelete
          message={`Obrisati kandidata ${fullName(candidateToDelete)}? Obrisat će se i sve njegove vožnje.`}
          isBusy={remove.isDeleting}
          onConfirm={remove.confirm}
          onCancel={remove.cancel}
        />
      )}

      <RequestState
        status={status}
        error={error}
        isEmpty={candidates.length === 0}
        emptyMessage="U evidenciji još nema kandidata."
        onRetry={reload}
      >
        <section className="stats-grid" aria-label="Sažetak kandidata">
          <article className="stat-card stat-card-primary">
            <span className="stat-index">Ukupno</span>
            <strong>{summary.total}</strong>
            <span>kandidata</span>
          </article>
          <article className="stat-card">
            <span className="stat-index">Propisi</span>
            <strong>{summary.theoryPassed}</strong>
            <span>položen ispit</span>
          </article>
          <article className="stat-card">
            <span className="stat-index">U tijeku</span>
            <strong>{summary.total - summary.theoryPassed}</strong>
            <span>čeka ispit iz propisa</span>
          </article>
        </section>

        {Object.keys(summary.byCategory).length > 0 && (
          <div className="category-summary" aria-label="Kandidati po kategorijama">
            <span className="category-summary-label">Kategorije</span>
            {Object.entries(summary.byCategory).map(([code, count]) => (
              <span key={code} className="category-chip">
                <strong>{code}</strong> {count}
              </span>
            ))}
          </div>
        )}

        <section className="directory-panel">
          <div className="directory-heading">
            <div>
              <p className="section-eyebrow">Pregled</p>
              <h2>Popis kandidata</h2>
            </div>
            <span className="results-count">{table.totalItems} kandidata</span>
          </div>

          <div className="row g-3 directory-filters">
            <div className="col-md-6">
              <SearchBox id="candidates-search" label="Pretraži kandidate" value={table.query} onChange={table.changeQuery} />
            </div>
            <div className="col-6 col-md-3">
              <FilterSelect
                id="filter-category"
                label="Kategorija"
                value={table.filters.categoryId}
                options={categoryOptions}
                onChange={(value) => table.changeFilter('categoryId', value)}
              />
            </div>
            <div className="col-6 col-md-3">
              <FilterSelect
                id="filter-theory"
                label="Ispit iz propisa"
                value={table.filters.theoryPassed}
                options={THEORY_OPTIONS}
                onChange={(value) => table.changeFilter('theoryPassed', value)}
              />
            </div>
          </div>

          <DataTable
            caption="Popis kandidata"
            columns={columns}
            rows={table.pageRows}
            sort={table.sort}
            onSort={table.changeSort}
            emptyMessage="Nijedan kandidat ne odgovara pretrazi ili filtrima."
          />

          <Pagination
            page={table.page}
            totalPages={table.totalPages}
            totalItems={table.totalItems}
            perPage={table.perPage}
            onPageChange={table.changePage}
            onPerPageChange={table.changePerPage}
          />
        </section>
      </RequestState>
    </div>
  )
}
