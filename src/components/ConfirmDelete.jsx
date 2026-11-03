// Potvrda brisanja. Fokus je na gumbu "Odustani", pa se slučajan Enter ne briše zapis.
export default function ConfirmDelete({ message, isBusy, onConfirm, onCancel }) {
  return (
    <div className="alert alert-warning" role="alertdialog" aria-label="Potvrda brisanja">
      <p className="mb-3">{message}</p>
      <div className="d-flex gap-2">
        <button type="button" className="btn btn-danger btn-sm" disabled={isBusy} onClick={onConfirm}>
          {isBusy ? 'Brisanje…' : 'Obriši'}
        </button>
        <button type="button" className="btn btn-outline-secondary btn-sm" autoFocus onClick={onCancel}>
          Odustani
        </button>
      </div>
    </div>
  )
}
