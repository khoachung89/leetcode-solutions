export function maxScore(cardPoints: number[], k: number): number {
  const n = cardPoints.length;
  const window = n - k; // the cards we leave behind form one contiguous block
  let total = 0;
  for (const x of cardPoints) total += x;
  let cur = 0;
  for (let i = 0; i < window; i++) cur += cardPoints[i];
  let smallest = cur;
  for (let i = window; i < n; i++) {
    cur += cardPoints[i] - cardPoints[i - window];
    smallest = Math.min(smallest, cur);
  }
  return total - smallest;
}
