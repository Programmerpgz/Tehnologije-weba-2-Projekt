// Dohvaća kategorije i instruktore u store (ako već nisu dohvaćeni) i vraća ih zaslonu.
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchLookups } from '../store/lookupsSlice.js'

export const useLookups = () => {
  const dispatch = useDispatch()
  const { categories, instructors, status, error } = useSelector((state) => state.lookups)

  useEffect(() => {
    dispatch(fetchLookups())
  }, [dispatch])

  const reload = () => dispatch(fetchLookups())

  return { categories, instructors, status, error, reload }
}
