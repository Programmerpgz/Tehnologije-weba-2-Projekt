import { Navigate, Route, Routes } from "react-router-dom";

import Layout from "./components/Layout";
import CandidatesPage from "./pages/CandidatesPage";
import NotFoundPage from "./pages/NotFoundPage";
import CandidateDetailPage from "./pages/CandidateDetailPage";

export default function App() {
  return (
    <Layout>
      <Routes>
        {/* Početna stranica */}
        <Route path="/" element={<Navigate to="/candidates" replace />} />

        {/* Popis kandidata */}
        <Route path="/candidates" element={<CandidatesPage />} />

        <Route path="*" element={<NotFoundPage />} />

        {/* Detalji kandidata */}
        <Route
          path="/candidates/:candidateId"
          element={<CandidateDetailPage />}
        />
      </Routes>
    </Layout>
  );
}
