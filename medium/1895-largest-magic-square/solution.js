/**
 * @param {number[][]} grid
 * @return {number}
 */
var largestMagicSquare = function (grid) {
  const m = grid.length, n = grid[0].length;
  // row[i][j] = sum of grid[i][0..j-1]; col[i][j] = sum of grid[0..i-1][j]
  const row = Array.from({ length: m }, () => new Array(n + 1).fill(0));
  const col = Array.from({ length: m + 1 }, () => new Array(n).fill(0));
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      row[i][j + 1] = row[i][j] + grid[i][j];
      col[i + 1][j] = col[i][j] + grid[i][j];
    }
  }
  const isMagic = (r, c, k) => {
    const target = row[r][c + k] - row[r][c];
    for (let i = r + 1; i < r + k; i++) {
      if (row[i][c + k] - row[i][c] !== target) return false;
    }
    for (let j = c; j < c + k; j++) {
      if (col[r + k][j] - col[r][j] !== target) return false;
    }
    let d1 = 0, d2 = 0;
    for (let t = 0; t < k; t++) {
      d1 += grid[r + t][c + t];
      d2 += grid[r + t][c + k - 1 - t];
    }
    return d1 === target && d2 === target;
  };
  for (let k = Math.min(m, n); k > 1; k--) { // try the largest sizes first
    for (let r = 0; r + k <= m; r++) {
      for (let c = 0; c + k <= n; c++) {
        if (isMagic(r, c, k)) return k;
      }
    }
  }
  return 1; // every single cell is a magic square
};

module.exports = { largestMagicSquare };
