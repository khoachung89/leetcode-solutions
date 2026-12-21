export function climbStairs(n: number, costs: number[]): number {
  // dp[j]: cheapest way to stand on step j (step 0 is free)
  const dp = new Array<number>(n + 1).fill(0);
  for (let j = 1; j <= n; j++) {
    let best = Infinity;
    for (let jump = 1; jump <= 3 && j - jump >= 0; jump++) {
      best = Math.min(best, dp[j - jump] + jump * jump);
    }
    dp[j] = best + costs[j - 1];
  }
  return dp[n];
}
