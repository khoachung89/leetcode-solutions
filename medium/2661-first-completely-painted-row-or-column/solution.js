/**
 * @param {number[]} arr
 * @param {number[][]} mat
 * @return {number}
 */
var firstCompleteIndex = function (arr, mat) {
  const m = mat.length, n = mat[0].length;
  const rowOf = new Array(m * n + 1), colOf = new Array(m * n + 1);
  for (let r = 0; r < m; r++)
    for (let c = 0; c < n; c++) {
      rowOf[mat[r][c]] = r;
      colOf[mat[r][c]] = c;
    }
  const rowCnt = new Array(m).fill(0), colCnt = new Array(n).fill(0);
  for (let i = 0; i < arr.length; i++) {
    const r = rowOf[arr[i]], c = colOf[arr[i]];
    if (++rowCnt[r] === n || ++colCnt[c] === m) return i;
  }
  return -1;
};

module.exports = { firstCompleteIndex };
