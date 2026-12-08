// Brisanje kandidata uz potvrdu. Koriste ga popis kandidata i detalji kandidata.
// U stanju se čuva samo id kandidata kojeg se briše; ime se uzima iz storea kad zatreba.
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteCandidate } from '../store/candidatesSlice.js'

export const useDeleteCandidate = ({ onDeleted = () => {} } = {}) => {
  const dispatch = useDispatch()
  const saveStatus = useSelector((state) => state.candidates.saveStatus)
  const [pendingId, setPendingId] = useState(null)
  const [error, setError] = useState('')

  const requestDelete = (id) => {
    setError('')
    setPendingId(id)
  }

  const cancel = () => setPendingId(null)

  const confirm = async () => {
    try {
      await dispatch(deleteCandidate(pendingId)).unwrap()
    } catch (rejection) {
      setPendingId(null)
      setError(rejection.message)
      return
    }
    setPendingId(null)
    onDeleted()
  }

  return { pendingId, error, isDeleting: saveStatus === 'saving', requestDelete, cancel, confirm }
}