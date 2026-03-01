import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { calculateTotalScore } from '../utils/scoring';

const GameContext = createContext(null);

export function GameProvider({ children }) {
  const [answers, setAnswers] = useState([]);
  const [playerName, setPlayerNameState] = useState('');

  const score = useMemo(() => calculateTotalScore(answers), [answers]);

  const totalTime = useMemo(() => {
    return answers.reduce((sum, a) => sum + a.timeTakenMs / 1000, 0);
  }, [answers]);

  const averageTime = useMemo(() => {
    return answers.length === 0 ? 0 : totalTime / answers.length;
  }, [answers, totalTime]);

  // TODO: fetch from backend
  const percentile = null;
  const leaderboardRank = null;

  const recordAnswer = useCallback((questionId, selectedId, correctAnswer, timeMs) => {
    const correct = selectedId === correctAnswer;
    setAnswers((prev) => [...prev, { questionId, selectedId, correct, timeTakenMs: timeMs }]);
  }, []);

  const setPlayerName = useCallback((name) => {
    setPlayerNameState(name);
  }, []);

  const resetGame = useCallback(() => {
    setAnswers([]);
    setPlayerNameState('');
    sessionStorage.removeItem('gameStarted');
  }, []);

  return (
    <GameContext.Provider
      value={{
        score,
        answers,
        playerName,
        totalTime,
        averageTime,
        percentile,
        leaderboardRank,
        recordAnswer,
        setPlayerName,
        resetGame,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}
