/**
 * @param {number[][]} grid
 * @return {number[][]}
 */
var largestLocal = function (grid) {
  const n = grid.length;
  const res = [];
  for (let i = 0; i + 2 < n; i++) {
    const row = [];
    for (let j = 0; j + 2 < n; j++) {
      let m = 0;
      for (let r = i; r < i + 3; r++)
        for (let c = j; c < j + 3; c++) m = Math.max(m, grid[r][c]);
      row.push(m);
    }
    res.push(row);
  }
  return res;
};

module.exports = { largestLocal };
