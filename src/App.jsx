import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { GlobalProvider } from './context/GlobalContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import AICompanion from './pages/AICompanion';
import SchemeFinder from './pages/SchemeFinder';
import ComplaintPortal from './pages/ComplaintPortal';
import ComplaintTracker from './pages/ComplaintTracker';
import DocumentGuide from './pages/DocumentGuide';

export default function App() {
  return (
    <GlobalProvider>
      <Router>
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-50 font-sans transition-colors duration-300">
          <Navbar />
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/assistant" element={<AICompanion />} />
              <Route path="/schemes" element={<SchemeFinder />} />
              <Route path="/complaints" element={<ComplaintPortal />} />
              <Route path="/documents" element={<DocumentGuide />} />
              <Route path="/tracker" element={<ComplaintTracker />} />
            </Routes>
          </main>
        </div>
      </Router>
    </GlobalProvider>
  );
}
