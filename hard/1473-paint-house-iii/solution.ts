export function minCost(houses: number[], cost: number[][], m: number, n: number, target: number): number {
  const INF = Infinity;
  // dp[c][t]: cheapest way to handle the houses so far, the last one colour c, forming t neighbourhoods.
  let dp: number[][] = Array.from({ length: n }, () => new Array<number>(target + 1).fill(INF));
  for (let c = 0; c < n; c++) {
    if (houses[0] === 0) dp[c][1] = cost[0][c];
    else if (houses[0] === c + 1) dp[c][1] = 0;
  }
  for (let i = 1; i < m; i++) {
    // For each t, the best and second-best colour of the previous house.
    const best1 = new Array<number>(target + 1).fill(INF);
    const best1c = new Array<number>(target + 1).fill(-1);
    const best2 = new Array<number>(target + 1).fill(INF);
    for (let c = 0; c < n; c++) {
      for (let t = 1; t <= target; t++) {
        const v = dp[c][t];
        if (v < best1[t]) {
          best2[t] = best1[t];
          best1[t] = v;
          best1c[t] = c;
        } else if (v < best2[t]) {
          best2[t] = v;
        }
      }
    }
    const next: number[][] = Array.from({ length: n }, () => new Array<number>(target + 1).fill(INF));
    for (let c = 0; c < n; c++) {
      if (houses[i] !== 0 && houses[i] !== c + 1) continue;
      const paint = houses[i] === 0 ? cost[i][c] : 0;
      for (let t = 1; t <= target; t++) {
        const diff = best1c[t - 1] === c ? best2[t - 1] : best1[t - 1];
        const prev = Math.min(dp[c][t], diff);
        if (prev < INF) next[c][t] = prev + paint;
      }
    }
    dp = next;
  }
  let ans = INF;
  for (let c = 0; c < n; c++) ans = Math.min(ans, dp[c][target]);
  return ans === INF ? -1 : ans;
}
