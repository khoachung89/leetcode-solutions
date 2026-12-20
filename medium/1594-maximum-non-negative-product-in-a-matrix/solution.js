/**
 * @param {number[][]} grid
 * @return {number}
 */
var maxProductPath = function (grid) {
  // products reach 4^29 > 2^53, so use BigInt to keep them exact
  const m = grid.length, n = grid[0].length;
  const hi = new Array(n).fill(0n), lo = new Array(n).fill(0n);
  const max = (xs) => xs.reduce((a, b) => (b > a ? b : a));
  const min = (xs) => xs.reduce((a, b) => (b < a ? b : a));
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      const v = BigInt(grid[r][c]);
      if (r === 0 && c === 0) { hi[c] = lo[c] = v; continue; }
      const cands = [];
      if (r > 0) cands.push(hi[c] * v, lo[c] * v);
      if (c > 0) cands.push(hi[c - 1] * v, lo[c - 1] * v);
      hi[c] = max(cands);
      lo[c] = min(cands);
    }
  }
  const best = hi[n - 1];
  return best < 0n ? -1 : Number(best % 1000000007n);
};

module.exports = { maxProductPath };
