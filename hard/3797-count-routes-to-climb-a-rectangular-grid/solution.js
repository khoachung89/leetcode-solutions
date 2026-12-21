/**
 * @param {string[]} grid
 * @param {number} d
 * @return {number}
 */
var numberOfRoutes = function (grid, d) {
  const MOD = 1000000007;
  const n = grid.length, m = grid[0].length;
  let up = Math.floor(Math.sqrt(d * d - 1));
  while ((up + 1) * (up + 1) <= d * d - 1) up++;
  while (up * up > d * d - 1) up--;

  // out[c] = sum of vals[c - radius .. c + radius] for open cells of row r
  const window = (vals, r, radius) => {
    const pre = new Array(m + 1).fill(0);
    for (let c = 0; c < m; c++) pre[c + 1] = (pre[c] + vals[c]) % MOD;
    const out = new Array(m).fill(0);
    for (let c = 0; c < m; c++) {
      if (grid[r][c] !== ".") continue;
      const lo = Math.max(0, c - radius), hi = Math.min(m - 1, c + radius);
      out[c] = (pre[hi + 1] - pre[lo] + MOD) % MOD;
    }
    return out;
  };

  let enter = Array.from(grid[n - 1], (ch) => (ch === "." ? 1 : 0));
  for (let r = n - 1; r >= 0; r--) {
    const ready = window(enter, r, d);
    if (r === 0) return ready.reduce((a, b) => (a + b) % MOD, 0);
    enter = window(ready, r - 1, up);
  }
  return 0;
};

module.exports = { numberOfRoutes };
