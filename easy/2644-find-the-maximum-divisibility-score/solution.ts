export function maxDivScore(nums: number[], divisors: number[]): number {
  let bestDiv = 0;
  let bestScore = -1;
  for (const d of divisors) {
    let score = 0;
    for (const x of nums) if (x % d === 0) score++;
    // Higher score wins; on a tie the smaller divisor wins.
    if (score > bestScore || (score === bestScore && d < bestDiv)) {
      bestDiv = d;
      bestScore = score;
    }
  }
  return bestDiv;
}
