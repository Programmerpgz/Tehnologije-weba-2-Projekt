// Sve rute aplikacije. Svi zasloni dijele isti raspored (Layout).
//   /                                     -> preusmjerenje na popis
//   /candidates                           popis kandidata (javno)
//   /candidates/:candidateId              detalji kandidata (parametrizirana ruta, javno)
//     └─ lessons/new                      zakazivanje vožnje (ugniježđena ruta, samo prijavljeni)
//   /candidates/new, .../:candidateId/edit  obrasci (samo prijavljeni)
//   /login                                prijava
//   *                                     nepostojeća adresa
import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import CandidateDetailPage from './pages/CandidateDetailPage.jsx'
import CandidateFormPage from './pages/CandidateFormPage.jsx'
import CandidatesPage from './pages/CandidatesPage.jsx'
import LessonFormPage from './pages/LessonFormPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/candidates" replace />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="candidates" element={<CandidatesPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="candidates/new" element={<CandidateFormPage />} />
          <Route path="candidates/:candidateId/edit" element={<CandidateFormPage />} />
        </Route>

        <Route path="candidates/:candidateId" element={<CandidateDetailPage />}>
          <Route element={<ProtectedRoute />}>
            <Route path="lessons/new" element={<LessonFormPage />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
