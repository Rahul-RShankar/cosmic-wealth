import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { Visualizer } from './pages/Visualizer';
import { NewsPage } from './pages/News';
import { LoginPage } from './pages/Auth/LoginPage';
import { SignupPage } from './pages/Auth/SignupPage';
import { LandingPage } from './pages/LandingPage';
import { Sidebar } from './components/Navigation/Sidebar';
import { GlobalChat } from './components/Social/GlobalChat';
import { DiscoveryFeed } from './components/Social/DiscoveryFeed';
import { SocialDashboard } from './pages/Social/Dashboard';
import { Profile } from './pages/Social/Profile';
import { Messaging } from './pages/Social/Messages';
import { CryptoHub } from './pages/Ecosystem/CryptoHub';
import { ExperimentBoard } from './pages/Ecosystem/ExperimentBoard';
import { TournamentLobby } from './pages/Ecosystem/TournamentLobby';
import { StartupShowcase } from './pages/Ecosystem/StartupShowcase';
import { PredictionForm } from './components/Community/PredictionForm';
import { Leaderboard } from './components/Community/Leaderboard';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ProtectedRoute } from './components/Auth/ProtectedRoute';

const Navigation = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="flex gap-6 items-center">
      <Link to="/" className="text-slate-300 hover:text-white transition-colors font-medium">Feed</Link>
      <Link to="/visualizer" className="text-slate-300 hover:text-white transition-colors font-medium">Visualizer</Link>
      <Link to="/news" className="text-slate-300 hover:text-white transition-colors font-medium">News</Link>
      {user ? (
        <div className="flex items-center gap-4 ml-2 pl-4 border-l border-slate-800">
          <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] font-bold text-cosmic-accent uppercase tracking-tighter">
            {user.username.substring(0, 2)}
          </div>
          <button onClick={logout} className="text-slate-500 hover:text-rose-400 text-xs font-bold uppercase tracking-wider transition-colors">Logout</button>
        </div>
      ) : (
        <Link to="/login" className="ml-4 px-5 py-2 bg-white/5 border border-white/10 rounded-full text-sm font-bold hover:bg-white/10 transition-all text-white">Login</Link>
      )}
    </nav>
  );
};

const AppContent = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen flex bg-slate-950 text-slate-200 selection:bg-cosmic-accent selection:text-white">
      {user && (
        <Sidebar isCollapsed={sidebarCollapsed} toggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)} />
      )}

      <div className={`flex-1 flex flex-col transition-all duration-500 ${user ? (sidebarCollapsed ? 'ml-20' : 'ml-64') : 'ml-0'}`}>
        <header className="w-full max-w-6xl mx-auto flex justify-between items-center py-8 px-6 lg:px-12">
          <Link to="/" className={`flex items-center gap-3 group ${!user ? 'visible' : 'sm:invisible lg:visible'}`}>
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cosmic-glow to-purple-500 shadow-[0_0_20px_#38bdf8] flex items-center justify-center group-hover:shadow-[0_0_30px_#38bdf8] transition-all duration-300">
              <Sparkles size={20} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold tracking-tighter text-white">
              Cosmic Wealth
            </h1>
          </Link>
          <Navigation />
        </header>

        <main className="w-full max-w-6xl mx-auto flex-1 flex flex-col items-center justify-start px-6 lg:px-12 pb-32">
          {!user && location.pathname === '/' ? (
            <LandingPage />
          ) : (
            <Routes>
              <Route path="/" element={<ProtectedRoute><DiscoveryFeed /></ProtectedRoute>} />
              <Route path="/visualizer" element={<ProtectedRoute><Visualizer /></ProtectedRoute>} />
              <Route path="/tournaments" element={<ProtectedRoute>
                <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 animate-in fade-in duration-700">
                  <div className="lg:col-span-8">
                    <TournamentLobby />
                  </div>
                  <div className="lg:col-span-4 space-y-12">
                    <PredictionForm />
                    <Leaderboard />
                  </div>
                </div>
              </ProtectedRoute>} />
              <Route path="/news" element={<ProtectedRoute><NewsPage /></ProtectedRoute>} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/crypto" element={<ProtectedRoute><CryptoHub /></ProtectedRoute>} />
              <Route path="/experiments" element={<ProtectedRoute><ExperimentBoard /></ProtectedRoute>} />
              <Route path="/startups" element={<ProtectedRoute><StartupShowcase /></ProtectedRoute>} />
              <Route path="/dashboard" element={<ProtectedRoute><SocialDashboard /></ProtectedRoute>} />
              <Route path="/profile/:username" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
              <Route path="/messages" element={<ProtectedRoute><Messaging /></ProtectedRoute>} />
            </Routes>
          )}
        </main>
      </div>
      <GlobalChat />
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}
