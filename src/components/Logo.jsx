import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import styles from './Logo.module.css';

export default function Logo() {
  const navigate = useNavigate();
  const { resetGame } = useGame();

  const handleClick = () => {
    resetGame();
    navigate('/');
  };

  return (
    <img
      src="/Logo.svg"
      alt="EyeForAI"
      className={styles.logo}
      onClick={handleClick}
      style={{ cursor: 'pointer' }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
    />
  );
}
