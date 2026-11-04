import { Navigate, Route, Routes } from 'react-router-dom';

import Layout from './components/Layout';
import CandidatesPage from './pages/CandidatesPage';

export default function App() {
  return (
    <Layout>
      <Routes>
        {/* Početna stranica */}
        <Route
          path="/"
          element={<Navigate to="/candidates" replace />}
        />

        {/* Popis kandidata */}
        <Route
          path="/candidates"
          element={<CandidatesPage />}
        />
      </Routes>
    </Layout>
  );
}