/**
 * @param {number[][]} grid
 * @return {number}
 */
var numMagicSquaresInside = function (grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const isMagic = (r, c) => {
    // In a 3x3 magic square of 1..9 the centre is always 5.
    if (grid[r + 1][c + 1] !== 5) return false;
    const seen = new Array(10).fill(false);
    for (let i = r; i < r + 3; i++) {
      for (let j = c; j < c + 3; j++) {
        const v = grid[i][j];
        if (v < 1 || v > 9 || seen[v]) return false;
        seen[v] = true;
      }
    }
    for (let k = 0; k < 3; k++) {
      if (grid[r + k][c] + grid[r + k][c + 1] + grid[r + k][c + 2] !== 15) return false;
      if (grid[r][c + k] + grid[r + 1][c + k] + grid[r + 2][c + k] !== 15) return false;
    }
    // The centre is 5, so both diagonals sum to 15 exactly when opposite corners sum to 10.
    return grid[r][c] + grid[r + 2][c + 2] === 10 && grid[r][c + 2] + grid[r + 2][c] === 10;
  };
  let count = 0;
  for (let r = 0; r + 2 < rows; r++) {
    for (let c = 0; c + 2 < cols; c++) {
      if (isMagic(r, c)) count++;
    }
  }
  return count;
};

module.exports = { numMagicSquaresInside };
