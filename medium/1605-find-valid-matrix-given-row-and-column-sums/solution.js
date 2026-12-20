/**
 * @param {number[]} rowSum
 * @param {number[]} colSum
 * @return {number[][]}
 */
var restoreMatrix = function (rowSum, colSum) {
  const rows = rowSum.length;
  const cols = colSum.length;
  const r = rowSum.slice(); // remaining sums; copies keep the inputs untouched
  const c = colSum.slice();
  const mat = Array.from({ length: rows }, () => new Array(cols).fill(0));
  let i = 0;
  let j = 0;
  while (i < rows && j < cols) {
    const v = Math.min(r[i], c[j]); // the most this cell can hold
    mat[i][j] = v;
    r[i] -= v;
    c[j] -= v;
    if (r[i] === 0) i++; // row i is satisfied: the rest of it stays 0
    else j++; // otherwise column j is satisfied
  }
  return mat;
};

module.exports = { restoreMatrix };
