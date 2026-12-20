/**
 * @param {number[][]} mat
 * @return {number}
 */
var maxIncreasingCells = function (mat) {
  const m = mat.length, n = mat[0].length;
  const cells = [];
  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) cells.push([mat[r][c], r, c]);
  cells.sort((a, b) => a[0] - b[0]);
  const rowBest = new Array(m).fill(0); // longest path ending in row r so far
  const colBest = new Array(n).fill(0);
  let answer = 0;
  for (let i = 0; i < cells.length; ) {
    let j = i;
    while (j < cells.length && cells[j][0] === cells[i][0]) j++;
    // compute the whole group first: equal values cannot extend each other
    const lengths = [];
    for (let k = i; k < j; k++) lengths.push(Math.max(rowBest[cells[k][1]], colBest[cells[k][2]]) + 1);
    for (let k = i; k < j; k++) {
      const [, r, c] = cells[k];
      const len = lengths[k - i];
      rowBest[r] = Math.max(rowBest[r], len);
      colBest[c] = Math.max(colBest[c], len);
      answer = Math.max(answer, len);
    }
    i = j;
  }
  return answer;
};

module.exports = { maxIncreasingCells };
