/**
 * @param {character[][]} grid
 * @return {boolean}
 */
var hasValidPath = function (grid) {
  const m = grid.length;
  const n = grid[0].length;
  const steps = m + n - 1;
  if (steps % 2 === 1 || grid[0][0] === ")" || grid[m - 1][n - 1] === "(") return false;
  // reach[i][j][b]: some path from (0, 0) to (i, j) never dips below zero
  // and ends with open-minus-close balance b.
  const limit = Math.floor(steps / 2) + 1; // a balance above half the path can never close
  const reach = [];
  for (let i = 0; i < m; i++) {
    const row = [];
    for (let j = 0; j < n; j++) row.push(new Uint8Array(limit + 1));
    reach.push(row);
  }
  reach[0][0][1] = 1;
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (i === 0 && j === 0) continue;
      const delta = grid[i][j] === "(" ? 1 : -1;
      const cell = reach[i][j];
      for (let b = 0; b <= limit; b++) {
        if ((i > 0 && reach[i - 1][j][b]) || (j > 0 && reach[i][j - 1][b])) {
          const nb = b + delta;
          if (nb >= 0 && nb <= limit) cell[nb] = 1;
        }
      }
    }
  }
  return reach[m - 1][n - 1][0] === 1;
};

module.exports = { hasValidPath };
