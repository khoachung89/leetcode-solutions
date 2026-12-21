/**
 * @param {number[][]} grid
 * @return {number}
 */
var minFlips = function (grid) {
  const m = grid.length, n = grid[0].length;
  let flips = 0;
  // Groups of four mirror cells: all 0 or all 1.
  for (let i = 0; i < m >> 1; i++) {
    for (let j = 0; j < n >> 1; j++) {
      const ones = grid[i][j] + grid[i][n - 1 - j] + grid[m - 1 - i][j] + grid[m - 1 - i][n - 1 - j];
      flips += Math.min(ones, 4 - ones);
    }
  }
  // The centre cell must be 0.
  if (m % 2 === 1 && n % 2 === 1) flips += grid[m >> 1][n >> 1];
  let diff = 0, onesSame = 0;
  if (m % 2 === 1) {
    const row = grid[m >> 1];
    for (let j = 0; j < n >> 1; j++) {
      const a = row[j], b = row[n - 1 - j];
      if (a !== b) diff++;
      else if (a === 1) onesSame += 2;
    }
  }
  if (n % 2 === 1) {
    const c = n >> 1;
    for (let i = 0; i < m >> 1; i++) {
      const a = grid[i][c], b = grid[m - 1 - i][c];
      if (a !== b) diff++;
      else if (a === 1) onesSame += 2;
    }
  }
  if (diff > 0) flips += diff;
  else if (onesSame % 4 === 2) flips += 2;
  return flips;
};

module.exports = { minFlips };
