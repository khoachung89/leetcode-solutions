/**
 * @param {number[][]} grid
 * @return {number}
 */
var minimumOperations = function (grid) {
  const m = grid.length, n = grid[0].length;
  let prev = new Array(10).fill(0); // prev[v]: best cost so far with the previous column all v
  for (let j = 0; j < n; j++) {
    const count = new Array(10).fill(0);
    for (let i = 0; i < m; i++) count[grid[i][j]]++;
    const cur = new Array(10).fill(0);
    for (let v = 0; v < 10; v++) {
      let best = j === 0 ? 0 : Infinity;
      if (j > 0) for (let u = 0; u < 10; u++) if (u !== v) best = Math.min(best, prev[u]);
      cur[v] = best + (m - count[v]);
    }
    prev = cur;
  }
  return Math.min(...prev);
};

module.exports = { minimumOperations };
