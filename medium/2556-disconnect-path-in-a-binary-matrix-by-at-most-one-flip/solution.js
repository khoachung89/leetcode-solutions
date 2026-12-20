/**
 * @param {number[][]} grid
 * @return {boolean}
 */
var isPossibleToCutPath = function (grid) {
  const m = grid.length;
  const n = grid[0].length;
  const fwd = new Uint8Array(m * n);
  const bwd = new Uint8Array(m * n);
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (grid[i][j] !== 1) continue;
      if (i === 0 && j === 0) fwd[0] = 1;
      else if ((i > 0 && fwd[(i - 1) * n + j]) || (j > 0 && fwd[i * n + j - 1])) fwd[i * n + j] = 1;
    }
  }
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (grid[i][j] !== 1) continue;
      if (i === m - 1 && j === n - 1) bwd[i * n + j] = 1;
      else if ((i + 1 < m && bwd[(i + 1) * n + j]) || (j + 1 < n && bwd[i * n + j + 1])) bwd[i * n + j] = 1;
    }
  }
  if (!fwd[m * n - 1]) return true;
  const onPath = new Int32Array(m + n - 1);
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (fwd[i * n + j] && bwd[i * n + j]) onPath[i + j]++;
    }
  }
  for (let d = 1; d < m + n - 2; d++) {
    if (onPath[d] === 1) return true;
  }
  return false;
};

module.exports = { isPossibleToCutPath };
