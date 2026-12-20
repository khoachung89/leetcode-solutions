/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number[][]}
 */
var shiftGrid = function (grid, k) {
  const m = grid.length;
  const n = grid[0].length;
  const total = m * n;
  k %= total; // every total shifts bring the grid back
  const result = Array.from({ length: m }, () => new Array(n).fill(0));
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      const dest = (i * n + j + k) % total; // position in the flattened grid
      result[Math.floor(dest / n)][dest % n] = grid[i][j];
    }
  }
  return result;
};

module.exports = { shiftGrid };
