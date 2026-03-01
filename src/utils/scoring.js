export const MAX_QUESTION_SCORE = 1000;
export const MAX_TIME_SECONDS = 60; // after 60s, speed bonus = 0

export const calculateQuestionScore = (correct, timeTakenSeconds) => {
  if (!correct) return 0;
  const timeBonus = Math.max(0, 1 - timeTakenSeconds / MAX_TIME_SECONDS);
  return Math.round(MAX_QUESTION_SCORE * (0.6 + 0.4 * timeBonus));
  // correct answer always earns at least 600pts (60% accuracy base)
  // up to 400 additional pts for speed (40% speed bonus)
  // max possible: 1000 per question, 5000 total
};

/** answers: array of { correct, timeTakenMs } */
export const calculateTotalScore = (answers) =>
  answers.reduce(
    (sum, a) => sum + calculateQuestionScore(a.correct, a.timeTakenMs / 1000),
    0
  );
