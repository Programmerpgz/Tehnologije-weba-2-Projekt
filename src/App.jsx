
import { Navigate, Route, Routes, Link } from 'react-router-dom';

// Početna stranica
function HomePage() {
  return <h2>Početna stranica</h2>;
}

// Popis kandidata
function CandidatesPage() {
  return <h2>Popis kandidata</h2>;
}

// Detalji kandidata
function CandidateDetailPage() {
  return <h2>Detalji kandidata</h2>;
}

// Obrazac kandidata
function CandidateFormPage() {
  return <h2>Obrazac kandidata</h2>;
}

// Zakazivanje vožnje
function LessonFormPage() {
  return <h2>Zakazivanje vožnje</h2>;
}

// Prijava
function LoginPage() {
  return <h2>Prijava korisnika</h2>;
}

// Stranica nije pronađena
function NotFoundPage() {
  return <h2>404 - Stranica nije pronađena</h2>;
}

// Glavna aplikacija
export default function App() {
  return (
    <div className="app">

      {/* Zaglavlje */}
      <header>
        <h1>Autoškola</h1>

        <nav>
          <Link to="/">Početna</Link> |{' '}
          <Link to="/candidates">Kandidati</Link> |{' '}
          <Link to="/login">Prijava</Link>
        </nav>
      </header>

      {/* Glavni sadržaj */}
      <main>
        <Routes>

          <Route
            path="/"
            element={<Navigate to="/candidates" replace />}
          />

          <Route
            path="/candidates"
            element={<CandidatesPage />}
          />

          <Route
            path="/candidates/:candidateId"
            element={<CandidateDetailPage />}
          />

          <Route
            path="/candidates/new"
            element={<CandidateFormPage />}
          />

          <Route
            path="/candidates/:candidateId/edit"
            element={<CandidateFormPage />}
          />

          <Route
            path="/candidates/:candidateId/lessons/new"
            element={<LessonFormPage />}
          />

          <Route
            path="/login"
            element={<LoginPage />}
          />

          <Route
            path="*"
            element={<NotFoundPage />}
          />

        </Routes>
      </main>

      {/* Podnožje */}
      <footer>
        <p>© 2026 Autoškola</p>
      </footer>

    </div>
  );
}