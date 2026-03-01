export const baseLeaderboard = [
  { name: 'Christian M.', score: 3214 },
  { name: 'Erin M.', score: 3074 },
  { name: 'Wendy P.', score: 2926 },
  { name: 'Renee Kim', score: 2736 },
  { name: 'Amanda Zhu', score: 2580 },
  { name: 'Jasmine Qin', score: 2426 },
  { name: 'Marcus T.', score: 2274 },
  { name: 'Someone Else', score: 2120 },
  { name: 'Mother N.', score: 1966 },
  { name: 'Liam Loser', score: 1466 },
];

export const getLeaderboard = (playerName, playerScore) => {
  const entry = { name: playerName, score: playerScore, isCurrentUser: true };
  return [...baseLeaderboard, entry]
    .sort((a, b) => b.score - a.score)
    .map((entry, i) => ({ ...entry, rank: i + 1 }));
};
