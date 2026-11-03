// Obavijest o uspjehu (npr. "Kandidat je dodan.") koju korisnik može zatvoriti.
export default function DismissibleNotice({ message, onDismiss }) {
  if (!message) return null
  return (
    <div className="alert alert-success d-flex justify-content-between align-items-center" role="status">
      <span>{message}</span>
      <button type="button" className="btn-close" aria-label="Zatvori obavijest" onClick={onDismiss} />
    </div>
  )
}
