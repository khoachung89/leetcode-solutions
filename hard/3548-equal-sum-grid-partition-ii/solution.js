// Tries every horizontal cut of g; vertical cuts are horizontal cuts of the transpose.
const horizontal = (g) => {
  const m = g.length, n = g[0].length;
  const rowSum = g.map((r) => r.reduce((a, b) => a + b, 0));
  const total = rowSum.reduce((a, b) => a + b, 0);
  const topCnt = new Map(), botCnt = new Map();
  const add = (cnt, v, d) => cnt.set(v, (cnt.get(v) || 0) + d);
  for (const r of g) for (const v of r) add(botCnt, v, 1);
  // Can a cell worth diff leave rows r1..r2 (all columns) connected?
  const removable = (r1, r2, cnt, diff) => {
    const h = r2 - r1 + 1;
    if (h >= 2 && n >= 2) return (cnt.get(diff) || 0) > 0;
    if (h === 1) return g[r1][0] === diff || g[r1][n - 1] === diff;
    return g[r1][0] === diff || g[r2][0] === diff; // a single column
  };
  let top = 0;
  for (let i = 0; i < m - 1; i++) { // cut below row i
    top += rowSum[i];
    for (const v of g[i]) {
      add(topCnt, v, 1);
      add(botCnt, v, -1);
    }
    const bottom = total - top;
    if (top === bottom) return true;
    if (top > bottom && removable(0, i, topCnt, top - bottom)) return true;
    if (bottom > top && removable(i + 1, m - 1, botCnt, bottom - top)) return true;
  }
  return false;
};

/**
 * @param {number[][]} grid
 * @return {boolean}
 */
var canPartitionGrid = function (grid) {
  const transposed = grid[0].map((_, j) => grid.map((r) => r[j]));
  return horizontal(grid) || horizontal(transposed);
};

module.exports = { canPartitionGrid };
