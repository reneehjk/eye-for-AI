import { useEffect, useState } from 'react';
import styles from './ScoreCounter.module.css';

const CYCLE_INTERVAL_MS = 60;
const LOCK_STAGGER_MS = 180;
const INITIAL_DELAY_MS = 200;

const randomDigit = () => Math.floor(Math.random() * 10).toString();

export default function ScoreCounter({ score }) {
  const targetDigits = Math.max(0, Math.floor(Number(score))).toString().split('');
  const digitCount = targetDigits.length;

  const [digits, setDigits] = useState(() =>
    targetDigits.map(() => ({ display: randomDigit(), locked: false }))
  );

  useEffect(() => {
    if (digitCount === 0) return;

    setDigits(targetDigits.map(() => ({ display: randomDigit(), locked: false })));

    const intervals = targetDigits.map((_, i) =>
      setInterval(() => {
        setDigits((prev) =>
          prev.map((d, j) =>
            d.locked || j !== i ? d : { ...d, display: randomDigit() }
          )
        );
      }, CYCLE_INTERVAL_MS)
    );

    const timeouts = targetDigits.map((digit, i) =>
      setTimeout(() => {
        clearInterval(intervals[i]);
        setDigits((prev) =>
          prev.map((d, j) =>
            j === i ? { display: digit, locked: true } : d
          )
        );
      }, INITIAL_DELAY_MS + i * LOCK_STAGGER_MS)
    );

    return () => {
      intervals.forEach(clearInterval);
      timeouts.forEach(clearTimeout);
    };
  }, [score]);

  if (digitCount === 0) {
    return <span className={styles.scoreWrapper}>0</span>;
  }

  return (
    <div className={styles.scoreWrapper}>
      {digits.map((d, i) => (
        <span
          key={i}
          className={`${styles.digit} ${d.locked ? styles.locked : styles.cycling}`}
        >
          {d.display}
        </span>
      ))}
    </div>
  );
}
