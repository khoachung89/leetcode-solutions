/**
 * @param {number[][]} grid
 * @return {number[][]}
 */
var constructProductMatrix = function (grid) {
  const MOD = 12345;
  const n = grid.length, m = grid[0].length;
  const ans = Array.from({ length: n }, () => new Array(m).fill(0));
  // first pass from the end: ans holds the product of everything after the cell
  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      ans[i][j] = suffix;
      suffix = (suffix * (grid[i][j] % MOD)) % MOD;
    }
  }
  // second pass from the start: multiply in the product of everything before it
  let prefix = 1;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      ans[i][j] = (ans[i][j] * prefix) % MOD;
      prefix = (prefix * (grid[i][j] % MOD)) % MOD;
    }
  }
  return ans;
};

module.exports = { constructProductMatrix };
