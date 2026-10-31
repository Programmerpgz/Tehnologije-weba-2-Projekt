import { get, post, put, remove as httpRemove } from './http.js'

export const getAll = () => get('/candidates')

export const create = (data) => post('/candidates', data)

// PUT zamjenjuje cijeli zapis.
export const replace = (id, data) => put(`/candidates/${id}`, data)

export const remove = (id) => httpRemove(`/candidates/${id}`)
