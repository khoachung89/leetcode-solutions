/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number[][]}
 */
var rotateGrid = function (grid, k) {
  const m = grid.length, n = grid[0].length;
  for (let layer = 0; layer < Math.floor(Math.min(m, n) / 2); layer++) {
    const top = layer, left = layer, bottom = m - 1 - layer, right = n - 1 - layer;
    const cells = [];
    for (let r = top; r < bottom; r++) cells.push([r, left]);
    for (let c = left; c < right; c++) cells.push([bottom, c]);
    for (let r = bottom; r > top; r--) cells.push([r, right]);
    for (let c = right; c > left; c--) cells.push([top, c]);
    const values = cells.map(([r, c]) => grid[r][c]);
    const size = cells.length;
    const shift = k % size;
    for (let i = 0; i < size; i++) {
      const [r, c] = cells[i];
      grid[r][c] = values[(i - shift + size) % size];
    }
  }
  return grid;
};

module.exports = { rotateGrid };
