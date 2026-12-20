/**
 * @param {number[][]} grid
 * @return {number}
 */
var cherryPickup = function (grid) {
  const n = grid.length;
  const NEG = -Infinity;
  // dp[r1][r2]: best cherries when two walkers have each made k steps
  // and stand on rows r1 and r2 (columns are k - r1 and k - r2).
  let dp = Array.from({ length: n }, () => new Array(n).fill(NEG));
  dp[0][0] = grid[0][0];
  for (let k = 1; k < 2 * n - 1; k++) {
    const nxt = Array.from({ length: n }, () => new Array(n).fill(NEG));
    const lo = Math.max(0, k - n + 1), hi = Math.min(n - 1, k);
    for (let r1 = lo; r1 <= hi; r1++) {
      const c1 = k - r1;
      if (grid[r1][c1] === -1) continue;
      for (let r2 = r1; r2 <= hi; r2++) {
        const c2 = k - r2;
        if (grid[r2][c2] === -1) continue;
        let best = dp[r1][r2];
        if (r1 > 0) best = Math.max(best, dp[r1 - 1][r2]);
        if (r2 > 0) best = Math.max(best, dp[r1][r2 - 1]);
        if (r1 > 0 && r2 > 0) best = Math.max(best, dp[r1 - 1][r2 - 1]);
        if (best === NEG) continue;
        let gain = grid[r1][c1];
        if (r1 !== r2) gain += grid[r2][c2];
        nxt[r1][r2] = best + gain;
      }
    }
    dp = nxt;
  }
  return Math.max(0, dp[n - 1][n - 1]);
};

module.exports = { cherryPickup };
