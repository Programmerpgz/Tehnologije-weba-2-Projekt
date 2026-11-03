// Naslov zaslona s mjestom za gumbe s desne strane (children).
export default function PageHeader({ title, eyebrow = 'Autoškola', description, children }) {
  return (
    <header className="page-heading">
      <div>
        <p className="page-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {description && <p className="page-description">{description}</p>}
      </div>
      <div className="page-heading-actions">{children}</div>
    </header>
  )
}
