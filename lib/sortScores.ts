export function sortScores(scores: Record<string, number>) {
  return Object.entries(scores).sort((a, b) => b[1] - a[1]);
}
