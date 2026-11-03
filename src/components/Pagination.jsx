// Straničenje: izbor broja zapisa po stranici (10, 20, 50) i prelazak između stranica.
import { PER_PAGE_OPTIONS } from '../logic/tableData.js'

export default function Pagination({ page, totalPages, totalItems, perPage, onPageChange, onPerPageChange }) {
  // [1, 2, 3, ...] do ukupnog broja stranica. Broj stranice je stalni identifikator, pa služi kao key.
  const pages = Array.from({ length: totalPages }, (_, position) => position + 1)

  return (
    <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
      <div className="d-flex align-items-center gap-2">
        <label htmlFor="per-page" className="form-label mb-0">
          Zapisa po stranici
        </label>
        <select
          id="per-page"
          className="form-select form-select-sm w-auto"
          value={perPage}
          onChange={(event) => onPerPageChange(Number(event.target.value))}
        >
          {PER_PAGE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <span className="text-muted small">Ukupno: {totalItems}</span>
      </div>

      <nav aria-label="Stranice">
        <ul className="pagination pagination-sm mb-0 flex-wrap">
          <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
            <button type="button" className="page-link" disabled={page === 1} onClick={() => onPageChange(page - 1)}>
              Prethodna
            </button>
          </li>
          {pages.map((number) => (
            <li key={number} className={`page-item ${number === page ? 'active' : ''}`}>
              <button
                type="button"
                className="page-link"
                aria-current={number === page ? 'page' : undefined}
                onClick={() => onPageChange(number)}
              >
                {number}
              </button>
            </li>
          ))}
          <li className={`page-item ${page === totalPages ? 'disabled' : ''}`}>
            <button
              type="button"
              className="page-link"
              disabled={page === totalPages}
              onClick={() => onPageChange(page + 1)}
            >
              Sljedeća
            </button>
          </li>
        </ul>
      </nav>
    </div>
  )
}
