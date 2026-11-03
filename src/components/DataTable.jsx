// Vlastita tablica (bez gotovih tabličnih biblioteka).
// columns: [{ key, label, sortable (zadano true), render(row) (neobavezno) }]
// Redovi imaju key = row.id (stalni identifikator), a ne index u polju.

const getAriaSort = (sort, column) => {
  if (sort.key !== column.key) return 'none'
  return sort.direction === 'asc' ? 'ascending' : 'descending'
}

const getIndicator = (sort, column) => {
  if (sort.key !== column.key) return ''
  return sort.direction === 'asc' ? ' ▲' : ' ▼'
}

export default function DataTable({ caption, columns, rows, sort, onSort, emptyMessage }) {
  if (rows.length === 0) {
    return <p className="text-muted py-3">{emptyMessage}</p>
  }

  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover align-middle">
        <caption className="visually-hidden">{caption}</caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                aria-sort={column.sortable === false ? undefined : getAriaSort(sort, column)}
              >
                {column.sortable === false ? (
                  column.label
                ) : (
                  // Gumb u zaglavlju omogućuje sortiranje i tipkovnicom (Tab, Enter).
                  <button
                    type="button"
                    className="btn btn-link p-0 fw-bold text-decoration-none text-nowrap"
                    onClick={() => onSort(column.key)}
                  >
                    {column.label}
                    <span aria-hidden="true">{getIndicator(sort, column)}</span>
                  </button>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((column) => (
                <td key={column.key}>{column.render ? column.render(row) : row[column.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
