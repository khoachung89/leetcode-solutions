/**
 * @param {number[][]} grid
 * @return {number}
 */
var equalPairs = function (grid) {
  const n = grid.length;
  const rows = new Map();
  for (const row of grid) {
    const key = row.join(",");
    rows.set(key, (rows.get(key) || 0) + 1);
  }
  let count = 0;
  for (let c = 0; c < n; c++) {
    const col = [];
    for (let r = 0; r < n; r++) col.push(grid[r][c]);
    count += rows.get(col.join(",")) || 0;
  }
  return count;
};

module.exports = { equalPairs };
