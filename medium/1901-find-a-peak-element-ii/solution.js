/**
 * @param {number[][]} mat
 * @return {number[]}
 */
var findPeakGrid = function (mat) {
  const maxCol = (row) => {
    let j = 0;
    for (let k = 1; k < row.length; k++) if (row[k] > row[j]) j = k;
    return j;
  };
  let lo = 0;
  let hi = mat.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    const j = maxCol(mat[mid]); // the row's maximum beats its left and right neighbours
    if (mat[mid][j] < mat[mid + 1][j]) lo = mid + 1; // a peak lies below
    else hi = mid; // the peak is in rows lo..mid
  }
  return [lo, maxCol(mat[lo])];
};

module.exports = { findPeakGrid };
