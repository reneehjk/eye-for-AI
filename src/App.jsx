import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { GameProvider, useGame } from './context/GameContext';
import Landing from './pages/Landing';
import GamePage from './pages/GamePage';
import EnterName from './pages/EnterName';
import Results from './pages/Results';
import Leaderboard from './pages/Leaderboard';
import './index.css';

function SessionGuard({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { resetGame } = useGame();

  useEffect(() => {
    const hasSession = sessionStorage.getItem('gameStarted');
    if (!hasSession) {
      resetGame();
      if (location.pathname !== '/') {
        navigate('/', { replace: true });
      }
    }
  }, [location.pathname, navigate, resetGame]);

  return children;
}

function App() {
  return (
    <GameProvider>
      <BrowserRouter>
        <SessionGuard>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/game/:questionId" element={<GamePage />} />
            <Route path="/enter-name" element={<EnterName />} />
            <Route path="/results" element={<Results />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
          </Routes>
        </SessionGuard>
      </BrowserRouter>
    </GameProvider>
  );
}

export default App;
