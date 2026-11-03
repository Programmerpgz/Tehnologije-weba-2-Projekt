// Upravlja obrascem: vrijednosti, pogreške, predaju i zaštitu od dvostruke predaje.
// Koriste ga obrasci za prijavu, kandidata i vožnju.
import { useRef, useState } from 'react'

export const useForm = ({ initialValues, validate, onSubmit }) => {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  // Ref se mijenja odmah (bez čekanja na ponovno iscrtavanje), pa drugi klik nikad ne prođe.
  const submittingRef = useRef(false)

  const handleChange = (event) => {
    const { name, type, value, checked } = event.target
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
    // Čim korisnik počne ispravljati polje, njegova se pogreška briše.
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (submittingRef.current) return

    const clientErrors = validate(values)
    setErrors(clientErrors)
    setFormError('')
    if (Object.keys(clientErrors).length > 0) return

    submittingRef.current = true
    setIsSubmitting(true)
    try {
      await onSubmit(values)
    } catch (error) {
      // Poslužitelj vraća { message, fields }: poruke za polja idu uz polja, opća poruka na vrh obrasca.
      setErrors(error.fields ?? {})
      setFormError(error.message ?? 'Spremanje nije uspjelo.')
    } finally {
      submittingRef.current = false
      setIsSubmitting(false)
    }
  }

  return { values, errors, formError, isSubmitting, handleChange, handleSubmit }
}
