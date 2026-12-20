export function maxValueOfCoins(piles: number[][], k: number): number {
  // dp[j] = best total using exactly j coins from the piles seen so far
  let dp: number[] = new Array(k + 1).fill(-Infinity);
  dp[0] = 0;
  for (const pile of piles) {
    const next = dp.slice();
    for (let j = 1; j <= k; j++) {
      let taken = 0;
      const limit = Math.min(pile.length, j);
      for (let t = 1; t <= limit; t++) {
        taken += pile[t - 1]; // prefix sum of the top t coins
        if (dp[j - t] + taken > next[j]) next[j] = dp[j - t] + taken;
      }
    }
    dp = next;
  }
  return dp[k];
}
