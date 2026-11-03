// Jednokratna obavijest nakon preusmjeravanja, npr. navigate('/candidates', { state: { notice: '...' } }).
// Obavijest se prenese u stanje, a zapis u povijesti preglednika briše, pa se ne vraća pri osvježavanju.
import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

export const useFlashNotice = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [notice, setNotice] = useState('')

  useEffect(() => {
    if (location.state?.notice) {
      setNotice(location.state.notice)
      navigate(location.pathname, { replace: true, state: null })
    }
  }, [location, navigate])

  return [notice, setNotice]
}
