export function maxScore(events: number[][], transitionCost: number[][], decay: number[]): number {
  const NEG = -Infinity;
  // dp[s][k] = best score so far, ending in state s with a run of length k (k >= 1)
  let dp: number[][] = [0, 1, 2].map((s) => [NEG, events[0][s]]);
  for (let i = 1; i < events.length; i++) {
    const best = dp.map((row) => Math.max(...row));
    const next: number[][] = [];
    for (let cur = 0; cur < 3; cur++) {
      const ev = events[i][cur];
      let sw = NEG;
      for (let prev = 0; prev < 3; prev++)
        if (prev !== cur) sw = Math.max(sw, best[prev] - transitionCost[prev][cur]);
      const old = dp[cur];
      const row: number[] = new Array(old.length + 1);
      row[0] = NEG;
      row[1] = sw + ev;
      // stay: a run of length k becomes k + 1 and pays decay * k
      for (let k = 1; k < old.length; k++) row[k + 1] = old[k] + ev - decay[cur] * k;
      next.push(row);
    }
    dp = next;
  }
  let ans = NEG;
  for (const row of dp) for (const v of row) if (v > ans) ans = v;
  return ans;
}
