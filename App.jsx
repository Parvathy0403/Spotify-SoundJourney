import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { PlayerProvider } from './context/PlayerContext';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import CreateJourneyPage from './pages/CreateJourneyPage';
import VisualJourneyEditorPage from './pages/VisualJourneyEditorPage';
import PersonalMusicNotesPage from './pages/PersonalMusicNotesPage';
import JourneyPreviewPage from './pages/JourneyPreviewPage';
import ComparisonPage from './pages/ComparisonPage';

export default function App() {
  return (
    <ToastProvider>
      <PlayerProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/create" element={<CreateJourneyPage />} />
            <Route path="/journeys/:id/edit" element={<VisualJourneyEditorPage />} />
            <Route path="/journeys/:id/preview" element={<JourneyPreviewPage />} />
            <Route path="/notes" element={<PersonalMusicNotesPage />} />
            <Route path="/comparison" element={<ComparisonPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </PlayerProvider>
    </ToastProvider>
  );
}
