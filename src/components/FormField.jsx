// Jedno polje obrasca: oznaka (label) povezana s poljem, te poruka pogreške uz to isto polje.
// as: 'input' (zadano), 'select' ili 'textarea'. Za type="checkbox" prikazuje se kvačica.
export default function FormField({
  name,
  label,
  value,
  onChange,
  error,
  type = 'text',
  as = 'input',
  options = [],
  placeholder,
  required = false,
}) {
  const errorId = `${name}-error`
  // Zajednički atributi svih vrsta polja. aria-describedby povezuje polje s porukom pogreške.
  const common = {
    id: name,
    name,
    onChange,
    required,
    'aria-invalid': error ? 'true' : undefined,
    'aria-describedby': error ? errorId : undefined,
  }
  const errorMessage = error && (
    <div id={errorId} className="invalid-feedback d-block">
      {error}
    </div>
  )

  if (type === 'checkbox') {
    return (
      <div className="form-check mb-3">
        <input {...common} type="checkbox" className="form-check-input" checked={value} />
        <label htmlFor={name} className="form-check-label">
          {label}
        </label>
        {errorMessage}
      </div>
    )
  }

  const controlClass = `${as === 'select' ? 'form-select' : 'form-control'} ${error ? 'is-invalid' : ''}`

  return (
    <div className="mb-3">
      <label htmlFor={name} className="form-label">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {as === 'select' && (
        <select {...common} className={controlClass} value={value}>
          <option value="">{placeholder ?? 'Odaberite…'}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )}
      {as === 'textarea' && <textarea {...common} className={controlClass} rows={3} value={value} />}
      {as === 'input' && (
        <input {...common} type={type} className={controlClass} value={value} placeholder={placeholder} />
      )}
      {errorMessage}
    </div>
  )
}
