// Bootstrap kartica s naslovom. Sadržaj dolazi kao children.
export default function Card({ title, children }) {
  return (
    <section className="card app-card mb-4">
      <div className="card-body">
        {title && <h2 className="h5 card-title mb-3">{title}</h2>}
        {children}
      </div>
    </section>
  )
}
