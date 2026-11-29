
import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

export const useFlashNotice = () => {
  const location = useLocation()
  const navigate = useNavigate()

  // Preuzmi obavijest odmah pri inicijalizaciji
  const [notice, setNotice] = useState(
    () => location.state?.notice || ''
  )

  // Očisti obavijest iz povijesti navigacije
  useEffect(() => {
    if (location.state?.notice) {
      navigate(
        `${location.pathname}${location.search}${location.hash}`,
        {
          replace: true,
          state: null
        }
      )
    }
  }, [location.pathname, location.search, location.hash, location.state, navigate])

  return [notice, setNotice]
}
