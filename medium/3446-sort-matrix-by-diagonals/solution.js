/**
 * @param {number[][]} grid
 * @return {number[][]}
 */
var sortMatrix = function (grid) {
  const n = grid.length;
  for (let d = -(n - 1); d < n; d++) { // d = col - row identifies a diagonal
    const r0 = d >= 0 ? 0 : -d, c0 = d >= 0 ? d : 0;
    const cells = [];
    for (let i = r0, j = c0; i < n && j < n; i++, j++) cells.push(grid[i][j]);
    // bottom-left half (and the main diagonal) descending, top-right half ascending
    cells.sort(d <= 0 ? (x, y) => y - x : (x, y) => x - y);
    let t = 0;
    for (let i = r0, j = c0; i < n && j < n; i++, j++) grid[i][j] = cells[t++];
  }
  return grid;
};

module.exports = { sortMatrix };
