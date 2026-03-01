import { Link, useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import Logo from '../components/Logo';
import styles from './Landing.module.css';

export default function Landing() {
  const { resetGame } = useGame();
  const navigate = useNavigate();

  const handlePlay = () => {
    resetGame();
    sessionStorage.setItem('gameStarted', 'true');
    navigate('/game/1');
  };

  return (
    <div className={styles.appLayout}>
      <Logo />

      <div className={`${styles.cardStage} ${styles.cardStageDark}`}>
        <video
          className={styles.bgVideo}
          src="/Cutting Glass Fruits ASMR - Whisper Nest (1080p, h264, youtube).mp4"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className={styles.overlayBlack} />
        <div className={styles.overlayBlue} />

        <div className={styles.content}>
          <h1 className={styles.title}>EYEFORAI</h1>

          <div className={styles.tagline}>
            <p>Stop falling for AI generated media.</p>
            <p>Become a master of AI detection.</p>
          </div>

          <p className={styles.caption}>Beat the clock. Climb the leaderboard.</p>

          <button type="button" className={styles.cta} onClick={handlePlay}>
            Play Today&apos;s Challenge →
          </button>
        </div>
      </div>
    </div>
  );
}
