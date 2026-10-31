import { get } from './http.js'

export const getCategories = () => get('/categories')

export const getInstructors = () => get('/instructors')
