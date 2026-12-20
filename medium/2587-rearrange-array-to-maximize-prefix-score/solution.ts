export function maxScore(nums: number[]): number {
  // Largest values first keep every prefix sum as high as possible.
  const sorted = nums.slice().sort((a, b) => b - a);
  let total = 0;
  let score = 0;
  for (const x of sorted) {
    total += x;
    if (total <= 0) break; // later values are no larger, so the sum never turns positive again
    score++;
  }
  return score;
}
