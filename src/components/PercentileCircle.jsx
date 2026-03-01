import { useEffect, useRef } from 'react';
import styles from './PercentileCircle.module.css';

const SIZE = 120;
const STROKE = 10;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function PercentileCircle({ percentile }) {
  const progressRef = useRef(null);

  useEffect(() => {
    const target = CIRCUMFERENCE - (percentile / 100) * CIRCUMFERENCE;
    const timeout = setTimeout(() => {
      if (progressRef.current) {
        progressRef.current.style.strokeDashoffset = target;
      }
    }, 100);
    return () => clearTimeout(timeout);
  }, [percentile]);

  return (
    <div className={styles.wrapper}>
      <svg width={SIZE} height={SIZE} className={styles.svg}>
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth={STROKE}
        />
        <circle
          ref={progressRef}
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="#ffffff"
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE}
          className={styles.progressArc}
          transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
        />
      </svg>
      <span className={styles.label}>{percentile}%</span>
    </div>
  );
}
