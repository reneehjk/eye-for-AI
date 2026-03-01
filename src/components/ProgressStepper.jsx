import styles from './ProgressStepper.module.css';

/**
 * Game mode: currentStep, totalSteps — completed (teal + check), current (teal + number), future (gray outline).
 * Results mode: variant="results", results={[true,false,...]} — correct = teal + check, incorrect = white + teal border + X.
 */
export default function ProgressStepper({ currentStep, totalSteps = 5, variant, results }) {
  const isResults = variant === 'results';

  if (isResults && Array.isArray(results)) {
    const steps = results.length;
    return (
      <div className={styles.stepper} data-variant="results">
        {results.map((correct, index) => (
          <div key={index} className={styles.stepWrapper}>
            {index > 0 && (
              <div
                className={`${styles.segment} ${correct && results[index - 1] ? styles.segmentCompleted : styles.segmentFuture}`}
              />
            )}
            <div
              className={`${styles.node} ${correct ? styles.nodeCompleted : styles.nodeIncorrect}`}
            >
              {correct ? (
                <span className={styles.check} aria-hidden>✓</span>
              ) : (
                <span className={styles.cross} aria-hidden>✗</span>
              )}
            </div>
            <span className={styles.resultLabel}>Q{index + 1}</span>
          </div>
        ))}
      </div>
    );
  }

  const stepList = Array.from({ length: totalSteps }, (_, i) => i + 1);

  return (
    <div className={styles.stepper} role="progressbar" aria-valuenow={currentStep} aria-valuemin={1} aria-valuemax={totalSteps}>
      {stepList.map((step, index) => {
        const isCompleted = step < currentStep;
        const isCurrent = step === currentStep;
        const isFuture = step > currentStep;

        return (
          <div key={step} className={styles.stepWrapper}>
            {index > 0 && (
              <div
                className={`${styles.segment} ${isCompleted ? styles.segmentCompleted : styles.segmentFuture}`}
              />
            )}
            <div
              className={`${styles.node} ${isCompleted ? styles.nodeCompleted : ''} ${isCurrent ? styles.nodeCurrent : ''} ${isFuture ? styles.nodeFuture : ''}`}
            >
              {isCompleted ? (
                <span className={styles.check} aria-hidden>✓</span>
              ) : (
                <span className={styles.number}>{step}</span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
