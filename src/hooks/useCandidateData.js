// Sve što zasloni s kandidatima trebaju: kandidati + kategorije + instruktori, spojeni u jedno stanje.
// Koriste ga popis kandidata, detalji kandidata i obrazac kandidata.
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { combineStatuses, getVisibleStatus } from '../logic/requestState.js'
import { fetchCandidates } from '../store/candidatesSlice.js'
import { useLookups } from './useLookups.js'

export const useCandidateData = () => {
  const dispatch = useDispatch()
  const { items, status, error } = useSelector((state) => state.candidates)
  const lookups = useLookups()

  // Poslužitelj se ne pita ponovno ako je popis već u storeu (vidi condition u candidatesSlice).
  useEffect(() => {
    dispatch(fetchCandidates())
  }, [dispatch])

  const reload = () => {
    dispatch(fetchCandidates())
    lookups.reload()
  }

  return {
    candidates: items,
    categories: lookups.categories,
    instructors: lookups.instructors,
    // Dok se podaci osvježavaju u pozadini, a već ih imamo, ne prikazujemo učitavanje.
    status: getVisibleStatus(combineStatuses(status, lookups.status), items.length > 0),
    error: error ?? lookups.error,
    reload,
  }
}
