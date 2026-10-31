import { post } from './http.js'

// Vraća { token, user }.
export const login = (credentials) => post('/login', credentials)
