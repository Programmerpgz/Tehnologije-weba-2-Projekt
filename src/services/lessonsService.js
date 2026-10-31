import { get, patch, post } from './http.js'

export const getByCandidate = (candidateId) => get(`/candidates/${candidateId}/lessons`)

export const create = (data) => post('/lessons', data)

// PATCH mijenja samo poslana polja (ovdje status).
export const update = (id, changes) => patch(`/lessons/${id}`, changes)
