// Okvir s porukom. Prima children, pa se unutra može staviti tekst, veza ili gumb.
// Pogreške se čitačima zaslona najavljuju odmah (role="alert"), ostalo uljudno (role="status").
export default function Alert({ variant = 'info', children }) {
  const role = variant === 'danger' ? 'alert' : 'status'
  return (
    <div className={`alert alert-${variant}`} role={role}>
      {children}
    </div>
  )
}
