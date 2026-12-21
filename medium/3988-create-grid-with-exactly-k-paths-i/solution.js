/**
 * @param {number} m
 * @param {number} n
 * @param {number} k
 * @return {string[]}
 */
var createGrid = function (m, n, k) {
  if (Math.min(m, n) === 1) {
    // A single row or column has exactly one path.
    return k === 1 ? Array(m).fill(".".repeat(n)) : [];
  }
  if (k <= n) return strip(m, n, k);
  if (k <= m) {
    // Build the strip along the columns and transpose it.
    const t = strip(n, m, k);
    const res = [];
    for (let i = 0; i < m; i++) {
      let row = "";
      for (let j = 0; j < n; j++) row += t[j][i];
      res.push(row);
    }
    return res;
  }
  if (m >= 3 && n >= 3) {
    // Only 3 x 3 with k = 4 reaches here: open the middle "diamond".
    const grid = Array.from({ length: m }, () => Array(n).fill("."));
    grid[0][n - 1] = "#";
    grid[m - 1][0] = "#";
    return grid.map((r) => r.join(""));
  }
  return [];
};

// Row 0 is open on columns 0..k-1, row 1 is fully open and the last column leads down:
// the only choice is the column where the path steps down from row 0, so k paths.
function strip(m, n, k) {
  const grid = Array.from({ length: m }, () => Array(n).fill("#"));
  for (let j = 0; j < k; j++) grid[0][j] = ".";
  for (let j = 0; j < n; j++) grid[1][j] = ".";
  for (let i = 1; i < m; i++) grid[i][n - 1] = ".";
  return grid.map((r) => r.join(""));
}

module.exports = { createGrid };
