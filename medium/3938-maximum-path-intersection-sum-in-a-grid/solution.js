/**
 * @param {number[][]} grid
 * @return {number}
 */
var maxScore = function (grid) {
  const m = grid.length, n = grid[0].length;
  // largest sum of a contiguous run of at least 2 cells; get(r) reads cell r
  const bestRun = (len, get) => {
    let best = -Infinity, pre = get(0), minPre = 0, prevPre = 0;
    for (let r = 1; r < len; r++) {
      prevPre = pre;
      pre += get(r);
      best = Math.max(best, pre - minPre);
      minPre = Math.min(minPre, prevPre);
    }
    return best;
  };
  // shared cells form one straight run: any run of 2+ cells is achievable,
  // a single cell only away from the border
  let ans = -Infinity;
  for (let i = 0; i < m; i++) ans = Math.max(ans, bestRun(n, (r) => grid[i][r]));
  for (let j = 0; j < n; j++) ans = Math.max(ans, bestRun(m, (r) => grid[r][j]));
  for (let i = 1; i < m - 1; i++)
    for (let j = 1; j < n - 1; j++) ans = Math.max(ans, grid[i][j]);
  return ans;
};

module.exports = { maxScore };
