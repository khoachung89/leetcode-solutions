/**
 * @param {number[][]} grid
 * @return {number}
 */
var largest1BorderedSquare = function (grid) {
  const m = grid.length, n = grid[0].length;
  const left = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  const up = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  let best = 0;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (grid[i - 1][j - 1] === 0) continue;
      left[i][j] = left[i][j - 1] + 1;
      up[i][j] = up[i - 1][j] + 1;
      for (let k = Math.min(left[i][j], up[i][j]); k > best; k--) {
        if (up[i][j - k + 1] >= k && left[i - k + 1][j] >= k) {
          best = k;
          break;
        }
      }
    }
  }
  return best * best;
};

module.exports = { largest1BorderedSquare };
