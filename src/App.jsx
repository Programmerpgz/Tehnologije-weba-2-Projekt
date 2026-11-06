import { Navigate, Route, Routes } from "react-router-dom";

import Layout from "./components/Layout";
import CandidatesPage from "./pages/CandidatesPage";
import NotFoundPage from "./pages/NotFoundPage";
import CandidateDetailPage from "./pages/CandidateDetailPage";
import CandidateForm from "./pages/CandidateFormPage";
import LessonForm from "./components/LessonsForm";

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
        <Route path="/candidates/new" element={<CandidateForm />} />
<Route path="/candidates/:candidateId/edit" element={<CandidateForm />} />

  <Route path="lessons/new" element={<LessonForm />} />
      </Routes>
    </Layout>
  );
}
