// Postavlja naslov kartice preglednika (važno i čitačima zaslona).
import { useEffect } from 'react'

export const useDocumentTitle = (title) => {
  useEffect(() => {
    document.title = `${title} · Autoškola`
  }, [title])
}
