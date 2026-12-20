/**
 * @param {number[][]} grid
 * @return {number}
 */
var countServers = function (grid) {
  const m = grid.length, n = grid[0].length;
  const rows = new Array(m).fill(0);
  const cols = new Array(n).fill(0);
  for (let i = 0; i < m; i++)
    for (let j = 0; j < n; j++)
      if (grid[i][j]) { rows[i]++; cols[j]++; }
  // A server communicates if it shares its row or its column with another one.
  let count = 0;
  for (let i = 0; i < m; i++)
    for (let j = 0; j < n; j++)
      if (grid[i][j] && (rows[i] > 1 || cols[j] > 1)) count++;
  return count;
};

module.exports = { countServers };
