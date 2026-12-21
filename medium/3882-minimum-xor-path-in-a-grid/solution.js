/**
 * @param {number[][]} grid
 * @return {number}
 */
var minCost = function (grid) {
  const LIMIT = 1024; // values are below 2^10, so every XOR along a path is too
  const m = grid.length;
  const n = grid[0].length;
  // reach[j][x]: some path to cell (current row, j) has XOR x
  const reach = [];
  for (let j = 0; j < n; j++) reach.push(new Uint8Array(LIMIT));
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      const v = grid[i][j];
      const cur = new Uint8Array(LIMIT);
      if (i === 0 && j === 0) cur[v] = 1;
      const sources = [];
      if (i > 0) sources.push(reach[j]); // the cell above
      if (j > 0) sources.push(reach[j - 1]); // the cell to the left
      for (const src of sources) {
        for (let x = 0; x < LIMIT; x++) if (src[x]) cur[x ^ v] = 1;
      }
      reach[j] = cur;
    }
  }
  return reach[n - 1].indexOf(1);
};

module.exports = { minCost };
