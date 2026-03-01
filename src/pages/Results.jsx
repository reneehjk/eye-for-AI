import { Link } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { getLeaderboard } from '../data/leaderboard';
import Logo from '../components/Logo';
import ProgressStepper from '../components/ProgressStepper';
import TimeLineGraph from '../components/TimeLineGraph';
import CorrectAnswersWidget from '../components/CorrectAnswersWidget';
import PercentileCircle from '../components/PercentileCircle';
import ScoreCounter from '../components/ScoreCounter';
import styles from './Results.module.css';

const getHeading = (correctCount) => {
  if (correctCount === 1) return 'Uh Oh!';
  if (correctCount === 2) return 'Oh Dear';
  if (correctCount === 3) return 'Getting There!';
  if (correctCount === 4) return 'Good Job!';
  if (correctCount === 5) return 'AI Detective!';
  return 'Uh Oh!';
};

const getOrdinal = (n) => {
  if (n == null || n === '' || isNaN(n)) return '—';
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
};

export default function Results() {
  const { score, answers, averageTime, playerName } = useGame();

  const sortedBoard = getLeaderboard(playerName, score);
  const playerRank = sortedBoard.find((e) => e.isCurrentUser)?.rank ?? 11;
  const totalPlayers = sortedBoard.length;
  const percentile = Math.round(((totalPlayers - playerRank) / totalPlayers) * 100);

  const correctCount = answers.filter((a) => a.correct).length;
  const correctByQuestion = [1, 2, 3, 4, 5].map((qId) => {
    const a = answers.find((x) => x.questionId === qId);
    return a ? a.correct : false;
  });

  const timings = [1, 2, 3, 4, 5].map((qId) => {
    const a = answers.find((x) => x.questionId === qId);
    return a ? a.timeTakenMs / 1000 : 0;
  });

  return (
    <div className={styles.appLayout}>
      <Logo />

      <div className={`${styles.cardStage} ${styles.cardStageLight}`}>
        <div className={styles.inner}>
          <h1 className={styles.heading}>{getHeading(correctCount)}</h1>
          <p className={styles.subtext}>Here&apos;s a summary of your results</p>

          <div className={styles.statsGrid}>
            <div className={`${styles.card} ${styles.cardDark} ${styles.compareCard}`}>
              <span className={styles.cardLabel}>Compared to Other People</span>
              <PercentileCircle percentile={percentile} />
              <span className={styles.percentileText}>
                Top {getOrdinal(percentile)} percentile
              </span>
            </div>

            <div className={`${styles.card} ${styles.cardLight}`}>
              <span className={styles.cardLabel}>Your total score:</span>
              <ScoreCounter score={score} />
            </div>

            <div className={`${styles.card} ${styles.cardMedium}`}>
              <span className={styles.cardLabel}>Place on Leaderboard</span>
              <p className={styles.rankNumber}>{getOrdinal(playerRank)}</p>
              <Link to="/leaderboard" className={styles.leaderboardLink}>
                See full leaderboard →
              </Link>
            </div>

            <div className={styles.bottomRow}>
              <div className={`${styles.statCard} ${styles.card} ${styles.cardDark}`}>
                <div className={styles.avgTimeRow}>
                  <span className={styles.cardLabel}>Average time per question</span>
                  <span className={styles.avgTimeValue}>
                    {Math.round(averageTime)} second{Math.round(averageTime) !== 1 ? 's' : ''}
                  </span>
                </div>
                <TimeLineGraph timings={timings} />
              </div>
              <div className={styles.correctAnswersCard}>
                <div className={styles.correctAnswersCardInner}>
                  <CorrectAnswersWidget answers={correctByQuestion} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
