export function sortScores(scores: Record<string, number>) {
  return Object.entries(scores).sort((a, b) => b[1] - a[1]);
}

export function sortAges(scores: Record<string, number>) {
  return Object.entries(scores).sort((a, b) => parseInt(a[0]) - parseInt(b[0]));
}
