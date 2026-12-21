export function minCost(n: number, cost: number[][]): number {
  // dp[a][b]: cheapest cost so far with left house colour a and its mirror colour b.
  let dp: number[][] = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  for (let i = 0; i < n / 2; i++) {
    const j = n - 1 - i;
    const ndp: number[][] = [[Infinity, Infinity, Infinity], [Infinity, Infinity, Infinity], [Infinity, Infinity, Infinity]];
    for (let a = 0; a < 3; a++) {
      for (let b = 0; b < 3; b++) {
        if (a === b) continue; // mirrored houses differ
        let best = i === 0 ? 0 : Infinity;
        if (i > 0) {
          for (let pa = 0; pa < 3; pa++) {
            if (pa === a) continue; // neighbours on the left side differ
            for (let pb = 0; pb < 3; pb++) {
              if (pb !== b && dp[pa][pb] < best) best = dp[pa][pb];
            }
          }
        }
        ndp[a][b] = best + cost[i][a] + cost[j][b];
      }
    }
    dp = ndp;
  }
  return Math.min(...dp.flat());
}
