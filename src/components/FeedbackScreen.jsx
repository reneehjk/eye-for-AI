import styles from './FeedbackScreen.module.css';

const TEAL = '#1a6fa8';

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
    <line x1="6" y1="6" x2="16" y2="16" stroke={TEAL} strokeWidth="2.5" strokeLinecap="round" />
    <line x1="16" y1="6" x2="6" y2="16" stroke={TEAL} strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export default function FeedbackScreen({ correct, onNext, question }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.center}>
        <div className={`${styles.iconCircle} ${correct ? styles.iconCorrect : styles.iconIncorrect}`}>
          {correct ? <CheckIcon /> : <XIcon />}
        </div>
        <h2 className={styles.header}>{correct ? 'Correct!' : 'Incorrect!'}</h2>
        <p className={styles.explanation}>{question?.explanation}</p>
        {question?.sourceUrl && (
          <a
            href={question.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.sourceLink}
          >
            See the original photo here →
          </a>
        )}
      </div>
      <div className={styles.nextWrap}>
        <button type="button" className={styles.nextBtn} onClick={onNext}>
          Next →
        </button>
      </div>
    </div>
  );
}
