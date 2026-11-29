// Vožnje jednog kandidata: tablica s pretragom, filtrom, sortiranjem i straničenjem
// te promjenom statusa (zakazana -> odrađena ili otkazana) za prijavljene korisnike.
import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useLookups } from '../hooks/useLookups.js'
import { useTableControls } from '../hooks/useTableControls.js'
import { formatDate } from '../logic/dates.js'
import { enrichLessons } from '../logic/lessons.js'
import { LESSON_STATUSES, getAllowedTransitions, lessonStatusLabel } from '../logic/lessonStatus.js'
import { combineStatuses, getVisibleStatus } from '../logic/requestState.js'
import { changeLessonStatus, fetchLessons } from '../store/lessonsSlice.js'
import Alert from './Alert.jsx'
import Card from './Card.jsx'
import DataTable from './DataTable.jsx'
import FilterSelect from './FilterSelect.jsx'
import Pagination from './Pagination.jsx'
import RequestState from './RequestState.jsx'
import SearchBox from './SearchBox.jsx'

// Polja po kojima pretraga traži. Konstanta izvan komponente, pa se pri svakom iscrtavanju ne izrađuje novo polje.
const SEARCH_FIELDS = ['instructorName', 'note']
const INITIAL_SORT = { key: 'startsAt', direction: 'desc' }
const INITIAL_FILTERS = { status: '' }
const STATUS_OPTIONS = LESSON_STATUSES.map((status) => ({ value: status.value, label: status.label }))

export default function CandidateLessons({ candidateId, canEdit }) {
  const dispatch = useDispatch()
  const lessons = useSelector((state) => state.lessons)
  const lookups = useLookups()
  const [actionError, setActionError] = useState('')

  // U storeu mogu stajati vožnje prethodnog kandidata dok se nove ne dohvate; njih ne prikazujemo.
  const isLoadedForThisCandidate = lessons.candidateId === candidateId
  const items = useMemo( () => (isLoadedForThisCandidate ? lessons.items : []), [isLoadedForThisCandidate, lessons.items]);
  const lessonsStatus = isLoadedForThisCandidate ? lessons.status : 'idle'

  // Dohvat pri otvaranju zaslona te ponovno kad izmjena poništi keš (isStale).
  useEffect(() => {
    dispatch(fetchLessons(candidateId))
  }, [dispatch, candidateId, lessons.isStale])

  const rows = useMemo(() => enrichLessons(items, lookups.instructors), [items, lookups.instructors])
  const table = useTableControls(rows, {
    searchFields: SEARCH_FIELDS,
    initialSort: INITIAL_SORT,
    initialFilters: INITIAL_FILTERS,
  })

  const status = getVisibleStatus(combineStatuses(lessonsStatus, lookups.status), items.length > 0)
  const error = lessons.error ?? lookups.error

  const handleStatusChange = async (id, newStatus) => {
    setActionError('')
    try {
      await dispatch(changeLessonStatus({ id, status: newStatus })).unwrap()
    } catch (rejection) {
      setActionError(rejection.message)
    }
  }

  const columns = [
    { key: 'startsAt', label: 'Termin', render: (row) => `${formatDate(row.date)} ${row.startTime}` },
    { key: 'instructorName', label: 'Instruktor' },
    { key: 'durationMinutes', label: 'Trajanje', render: (row) => `${row.durationMinutes} min` },
    { key: 'status', label: 'Status', render: (row) => lessonStatusLabel(row.status) },
    { key: 'note', label: 'Napomena', render: (row) => row.note || '—' },
    ...(canEdit
      ? [
          {
            key: 'actions',
            label: 'Radnje',
            sortable: false,
            render: (row) => (
              <div className="d-flex flex-wrap gap-1">
                {getAllowedTransitions(row.status).map((nextStatus) => (
                  <button
                    key={nextStatus}
                    type="button"
                    className="btn btn-outline-secondary btn-sm"
                    disabled={lessons.saveStatus === 'saving'}
                    onClick={() => handleStatusChange(row.id, nextStatus)}
                  >
                    {lessonStatusLabel(nextStatus)}
                  </button>
                ))}
              </div>
            ),
          },
        ]
      : []),
  ]

  const reload = () => {
    dispatch(fetchLessons(candidateId))
    lookups.reload()
  }

  return (
    <Card title="Vožnje">
      {actionError && <Alert variant="danger">{actionError}</Alert>}

      <RequestState
        status={status}
        error={error}
        isEmpty={items.length === 0}
        emptyMessage="Kandidat još nema zakazanih vožnji."
        onRetry={reload}
      >
        <div className="row g-3 mb-3">
          <div className="col-md-6">
            <SearchBox id="lessons-search" label="Pretraga vožnji" value={table.query} onChange={table.changeQuery} />
          </div>
          <div className="col-md-6">
            <FilterSelect
              id="lessons-status"
              label="Status"
              value={table.filters.status}
              options={STATUS_OPTIONS}
              onChange={(value) => table.changeFilter('status', value)}
            />
          </div>
        </div>

        <DataTable
          caption="Vožnje kandidata"
          columns={columns}
          rows={table.pageRows}
          sort={table.sort}
          onSort={table.changeSort}
          emptyMessage="Nijedna vožnja ne odgovara pretrazi."
        />

        <Pagination
          page={table.page}
          totalPages={table.totalPages}
          totalItems={table.totalItems}
          perPage={table.perPage}
          onPageChange={table.changePage}
          onPerPageChange={table.changePerPage}
        />
      </RequestState>
    </Card>
  )
}
