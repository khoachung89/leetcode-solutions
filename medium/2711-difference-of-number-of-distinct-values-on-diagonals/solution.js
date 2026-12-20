/**
 * @param {number[][]} grid
 * @return {number[][]}
 */
var differenceOfDistinctValues = function (grid) {
  const m = grid.length, n = grid[0].length;
  const answer = Array.from({ length: m }, () => new Array(n).fill(0));
  // every diagonal starts on the top row or the left column
  const starts = [];
  for (let c = 0; c < n; c++) starts.push([0, c]);
  for (let r = 1; r < m; r++) starts.push([r, 0]);
  for (const [r0, c0] of starts) {
    const cells = [];
    for (let r = r0, c = c0; r < m && c < n; r++, c++) cells.push([r, c]);
    let seen = new Set();
    for (const [r, c] of cells) { // distinct values strictly above-left
      answer[r][c] = seen.size;
      seen.add(grid[r][c]);
    }
    seen = new Set();
    for (let k = cells.length - 1; k >= 0; k--) { // strictly below-right
      const [r, c] = cells[k];
      answer[r][c] = Math.abs(answer[r][c] - seen.size);
      seen.add(grid[r][c]);
    }
  }
  return answer;
};

module.exports = { differenceOfDistinctValues };
