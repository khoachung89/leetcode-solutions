export function maxTaxiEarnings(n: number, rides: number[][]): number {
  const ending: [number, number][][] = Array.from({ length: n + 1 }, () => []); // by drop-off point
  for (const [start, end, tip] of rides) ending[end].push([start, end - start + tip]);
  const dp: number[] = new Array(n + 1).fill(0); // dp[p] = best earnings once the taxi has reached p
  for (let p = 1; p <= n; p++) {
    let best = dp[p - 1];
    for (const [start, gain] of ending[p]) best = Math.max(best, dp[start] + gain);
    dp[p] = best;
  }
  return dp[n];
}
