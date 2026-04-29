import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { IPLProvider } from './context/IPLContext';

// Layout components
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

// Pages
import Home from './pages/Home';
import Teams from './pages/Teams';
import TeamDetail from './pages/TeamDetail';
import Players from './pages/Players';
import PlayerDetail from './pages/PlayerDetail';
import PointsTablePage from './pages/PointsTablePage';
import Leaderboards from './pages/Leaderboards';
import AskAI from './pages/AskAI';

/**
 * Main Application Component with Router and Context
 */
const App = () => {
  return (
    <IPLProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 transition-colors duration-200">
          <Navbar />
          
          <div className="flex flex-1">
            <Sidebar />
            
            <main className="flex-1 p-4 md:p-8 lg:p-10 max-w-7xl mx-auto w-full">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/teams" element={<Teams />} />
                <Route path="/teams/:teamSlug" element={<TeamDetail />} />
                <Route path="/players" element={<Players />} />
                <Route path="/players/:playerSlug" element={<PlayerDetail />} />
                <Route path="/points-table" element={<PointsTablePage />} />
                <Route path="/leaderboards" element={<Leaderboards />} />
                <Route path="/ask" element={<AskAI />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
          </div>

          {/* Mobile Bottom Nav (Mockup) */}
          <div className="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 flex items-center justify-around z-50">
            <button className="flex flex-col items-center gap-1 text-blue-600">
              <div className="w-1 h-1 rounded-full bg-blue-600"></div>
              <span className="text-[10px] font-bold uppercase">Home</span>
            </button>
            {/* Other items would be added here in a real app */}
          </div>
        </div>
      </Router>
    </IPLProvider>
  );
};

export default App;
