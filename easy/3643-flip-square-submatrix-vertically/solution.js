/**
 * @param {number[][]} grid
 * @param {number} x
 * @param {number} y
 * @param {number} k
 * @return {number[][]}
 */
var reverseSubmatrix = function (grid, x, y, k) {
  let top = x, bottom = x + k - 1;
  while (top < bottom) {
    for (let c = y; c < y + k; c++) {
      const tmp = grid[top][c];
      grid[top][c] = grid[bottom][c];
      grid[bottom][c] = tmp;
    }
    top++;
    bottom--;
  }
  return grid;
};

module.exports = { reverseSubmatrix };
