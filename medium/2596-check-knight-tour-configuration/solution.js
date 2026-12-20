/**
 * @param {number[][]} grid
 * @return {boolean}
 */
var checkValidGrid = function (grid) {
  if (grid[0][0] !== 0) return false;
  const n = grid.length;
  const row = new Array(n * n);
  const col = new Array(n * n);
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      row[grid[r][c]] = r;
      col[grid[r][c]] = c;
    }
  }
  for (let k = 1; k < n * n; k++) {
    const dr = Math.abs(row[k] - row[k - 1]);
    const dc = Math.abs(col[k] - col[k - 1]);
    if (dr * dc !== 2) return false;
  }
  return true;
};

module.exports = { checkValidGrid };
