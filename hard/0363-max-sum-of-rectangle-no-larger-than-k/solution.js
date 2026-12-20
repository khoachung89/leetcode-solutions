/**
 * @param {number[][]} matrix
 * @param {number} k
 * @return {number}
 */
var maxSumSubmatrix = function (matrix, k) {
  let rows = matrix.length;
  let cols = matrix[0].length;
  // Fix a band over the shorter dimension, collapse it, scan the longer one.
  if (rows > cols) {
    const t = [];
    for (let c = 0; c < cols; c++) t.push(matrix.map((row) => row[c]));
    matrix = t;
    [rows, cols] = [cols, rows];
  }
  // First index in the sorted array whose value is >= target.
  const lowerBound = (arr, target) => {
    let lo = 0;
    let hi = arr.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (arr[mid] < target) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  let best = -Infinity;
  for (let top = 0; top < rows; top++) {
    const sums = new Array(cols).fill(0); // column sums of rows top..bottom
    for (let bottom = top; bottom < rows; bottom++) {
      for (let c = 0; c < cols; c++) sums[c] += matrix[bottom][c];
      const seen = [0]; // sorted prefix sums met so far
      let prefix = 0;
      for (const x of sums) {
        prefix += x;
        const i = lowerBound(seen, prefix - k);
        if (i < seen.length) {
          best = Math.max(best, prefix - seen[i]);
          if (best === k) return k;
        }
        seen.splice(lowerBound(seen, prefix), 0, prefix);
      }
    }
  }
  return best;
};

module.exports = { maxSumSubmatrix };
