import { EMAIL_PATTERN, REQUIRED_MESSAGE, isBlank, withoutEmpty } from './validators.js'

export const emptyLoginForm = { email: '', password: '' }

const validateEmail = (value) => {
  if (isBlank(value)) return REQUIRED_MESSAGE
  return EMAIL_PATTERN.test(value.trim()) ? '' : 'Unesite ispravnu adresu e-pošte.'
}

export const validateLogin = (values) =>
  withoutEmpty({
    email: validateEmail(values.email),
    password: isBlank(values.password) ? REQUIRED_MESSAGE : '',
  })

export const loginValuesToPayload = (values) => ({
  email: values.email.trim(),
  password: values.password,
})
