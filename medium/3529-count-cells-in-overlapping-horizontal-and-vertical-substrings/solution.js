/**
 * @param {character[][]} grid
 * @param {string} pattern
 * @return {number}
 */
var countCells = function (grid, pattern) {
  const m = grid.length;
  const n = grid[0].length;
  const p = pattern.length;

  // KMP failure function of the pattern
  const fail = new Array(p).fill(0);
  for (let i = 1, k = 0; i < p; i++) {
    while (k > 0 && pattern[i] !== pattern[k]) k = fail[k - 1];
    if (pattern[i] === pattern[k]) k++;
    fail[i] = k;
  }

  // mark every position that lies inside some occurrence of the pattern
  const covered = (text) => {
    const diff = new Array(text.length + 1).fill(0);
    let k = 0;
    for (let i = 0; i < text.length; i++) {
      while (k > 0 && text[i] !== pattern[k]) k = fail[k - 1];
      if (text[i] === pattern[k]) k++;
      if (k === p) {
        diff[i - p + 1]++;
        diff[i + 1]--;
        k = fail[k - 1];
      }
    }
    const out = new Array(text.length);
    let run = 0;
    for (let i = 0; i < text.length; i++) {
      run += diff[i];
      out[i] = run > 0;
    }
    return out;
  };

  const rowMajor = [];
  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) rowMajor.push(grid[r][c]);
  const colMajor = [];
  for (let c = 0; c < n; c++) for (let r = 0; r < m; r++) colMajor.push(grid[r][c]);
  const horizontal = covered(rowMajor.join(""));
  const vertical = covered(colMajor.join(""));

  let count = 0;
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) if (horizontal[r * n + c] && vertical[c * m + r]) count++;
  }
  return count;
};

module.exports = { countCells };
