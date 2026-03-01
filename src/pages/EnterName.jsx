import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import Logo from '../components/Logo';
import styles from './EnterName.module.css';

export default function EnterName() {
  const { setPlayerName } = useGame();
  const navigate = useNavigate();
  const [name, setName] = useState('');

  const trimmed = name.trim();
  const isEmpty = trimmed.length === 0;

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (isEmpty) return;
    setPlayerName(trimmed);
    navigate('/results');
  };

  return (
    <div className={styles.appLayout}>
      <Logo />

      <div className={`${styles.cardStage} ${styles.cardStageLight}`}>
        <div className={styles.inner}>
          <h1 className={styles.heading}>What&apos;s your name?</h1>
          <p className={styles.subtext}>Your name will appear on the leaderboard.</p>

          <form onSubmit={handleSubmit} className={styles.form}>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name..."
              className={styles.input}
              autoFocus
            />
            <button
              type="submit"
              className={`${styles.button} ${isEmpty ? styles.buttonMuted : styles.buttonActive}`}
              disabled={isEmpty}
            >
              See My Results →
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
