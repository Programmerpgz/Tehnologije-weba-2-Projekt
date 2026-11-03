// Polje za pretragu s povezanom oznakom.
export default function SearchBox({ id, label, value, onChange }) {
  return (
    <div>
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      <input
        id={id}
        type="search"
        className="form-control"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}
