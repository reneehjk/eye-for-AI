import { Fragment } from 'react';
import styles from './CorrectAnswersWidget.module.css';

const CHECK_BLUE = '#2563a8';

const CheckIcon = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
    <polyline
      points="4,11 9,16 18,6"
      stroke="#ffffff"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const XIcon = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
    <line x1="6" y1="6" x2="16" y2="16" stroke={CHECK_BLUE} strokeWidth="2.5" strokeLinecap="round" />
    <line x1="16" y1="6" x2="6" y2="16" stroke={CHECK_BLUE} strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export default function CorrectAnswersWidget({ answers = [] }) {
  const list = answers.length >= 5 ? answers.slice(0, 5) : [...answers, ...Array(5 - answers.length).fill(false)];

  return (
    <div className={styles.card}>
      <span className={styles.label}>Correct Answers</span>
      <div className={styles.row}>
        {list.map((correct, i) => (
          <Fragment key={i}>
            {i > 0 && <div className={styles.connector} />}
            <div className={styles.bubbleGroup}>
              <div className={`${styles.bubble} ${correct ? styles.correct : styles.incorrect}`}>
                {correct ? <CheckIcon /> : <XIcon />}
              </div>
              <span className={styles.bubbleLabel}>Q{i + 1}</span>
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
