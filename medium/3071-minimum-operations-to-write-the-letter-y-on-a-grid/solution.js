/**
 * @param {number[][]} grid
 * @return {number}
 */
var minimumOperationsToWriteY = function (grid) {
  const n = grid.length, mid = n >> 1;
  const inY = [0, 0, 0], outY = [0, 0, 0];
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const onY = (r <= mid && (c === r || c === n - 1 - r)) || (r >= mid && c === mid);
      if (onY) inY[grid[r][c]]++;
      else outY[grid[r][c]]++;
    }
  }
  const yCells = inY[0] + inY[1] + inY[2], otherCells = outY[0] + outY[1] + outY[2];
  let best = n * n;
  for (let a = 0; a < 3; a++)
    for (let b = 0; b < 3; b++)
      if (a !== b) best = Math.min(best, yCells - inY[a] + otherCells - outY[b]);
  return best;
};

module.exports = { minimumOperationsToWriteY };
