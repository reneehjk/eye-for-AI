import { Link } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { getLeaderboard } from '../data/leaderboard';
import Logo from '../components/Logo';
import styles from './Leaderboard.module.css';

export default function Leaderboard() {
  const { playerName, score } = useGame();
  const leaderboard = getLeaderboard(playerName, score);
  const podiumOrder = [leaderboard[1], leaderboard[0], leaderboard[2]].filter(Boolean);
  const rest = leaderboard.slice(3);

  return (
    <div className={styles.appLayout}>
      <Logo />

      <div className={`${styles.cardStage} ${styles.cardStageLight}`}>
        <div className={styles.inner}>
          <Link to="/results" className={styles.back}>
            ← Back
          </Link>

          <h1 className={styles.title}>Today's Leaderboard</h1>

          <div className={styles.leaderboardContent}>
            <div className={styles.podium}>
              {podiumOrder.map((entry) => {
                const place = entry.rank;
                return (
                  <div key={entry.rank + (entry.isCurrentUser ? '-me' : '')} className={styles.podiumItem}>
                    <span className={`${styles.podiumName} ${styles[`podiumNameDelay${place}`]}`}>
                      {entry.name}
                    </span>
                    <div className={`${styles.podiumBlock} ${styles[`podium${place}`]} ${styles[`podiumBlockDelay${place}`]}`}>
                      <span className={styles.podiumRank}>
                        {place === 1 ? '1st' : place === 2 ? '2nd' : '3rd'}
                      </span>
                      <span className={styles.podiumScore}>{entry.score}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className={styles.rankList}>
              {rest.map((entry, i) => (
                <div
                  key={entry.rank + (entry.isCurrentUser ? '-me' : '')}
                  className={
                    entry.isCurrentUser
                      ? styles.rankRowCurrent
                      : entry.rank % 2 === 1
                        ? styles.rankRowShaded
                        : styles.rankRowPlain
                  }
                  style={{ animationDelay: `${1.4 + i * 0.08}s` }}
                >
                  <span className={`${styles.rankNumber} ${entry.isCurrentUser ? styles.boldStat : ''}`}>
                    {entry.rank}
                  </span>
                  <span className={`${styles.rankName} ${entry.isCurrentUser ? styles.boldStat : ''}`}>
                    {entry.name}
                  </span>
                  <span className={`${styles.rankScore} ${entry.isCurrentUser ? styles.boldStat : ''}`}>
                    {entry.score}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
