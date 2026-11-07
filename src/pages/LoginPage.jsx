// Prijava. Nakon uspjeha korisnik se vraća na adresu koju je tražio (state.from iz ProtectedRoute).
import { useDispatch, useSelector } from 'react-redux'
import { Navigate, useLocation } from 'react-router-dom'
import Alert from '../components/Alert.jsx'
import Card from '../components/Card.jsx'
import FormField from '../components/FormField.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useForm } from '../hooks/useForm.js'
import { emptyLoginForm, loginValuesToPayload, validateLogin } from '../logic/loginForm.js'
import { loginUser, selectIsAuthenticated } from '../store/authSlice.js'

export default function LoginPage() {
  useDocumentTitle('Prijava')
  const dispatch = useDispatch()
  const location = useLocation()
  const isAuthenticated = useSelector(selectIsAuthenticated)

  const { values, errors, formError, isSubmitting, handleChange, handleSubmit } = useForm({
    initialValues: emptyLoginForm,
    validate: validateLogin,
    onSubmit: (formValues) => dispatch(loginUser(loginValuesToPayload(formValues))).unwrap(),
  })

  // Adresa na koju se vraćamo: ona koju je korisnik tražio, a inače popis kandidata.
  const from = location.state?.from
  const target = from ? `${from.pathname}${from.search}` : '/candidates'

  if (isAuthenticated) {
    return <Navigate to={target} replace />
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-6 col-lg-5">
        <Card title="Prijava">
          {from && <Alert variant="info">Za ovu radnju potrebna je prijava.</Alert>}
          {formError && <Alert variant="danger">{formError}</Alert>}
          <form onSubmit={handleSubmit} noValidate>
            <FormField name="email" label="E-pošta" type="email" value={values.email} error={errors.email} onChange={handleChange} required />
            <FormField name="password" label="Lozinka" type="password" value={values.password} error={errors.password} onChange={handleChange} required />
            <button type="submit" className="btn btn-primary w-100" disabled={isSubmitting}>
              {isSubmitting ? 'Prijava…' : 'Prijavi se'}
            </button>
          </form>
        </Card>
      </div>
    </div>
  )
}
