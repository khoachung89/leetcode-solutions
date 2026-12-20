/**
 * @param {number[][]} matrix
 * @param {number} k
 * @return {number}
 */
var kthSmallest = function (matrix, k) {
  const n = matrix.length;
  // Staircase walk from the bottom-left corner: O(n).
  const countAtMost = (v) => {
    let count = 0;
    let r = n - 1;
    let c = 0;
    while (r >= 0 && c < n) {
      if (matrix[r][c] <= v) {
        count += r + 1; // the whole column above (and including) r is <= v
        c++;
      } else {
        r--;
      }
    }
    return count;
  };
  let lo = matrix[0][0];
  let hi = matrix[n - 1][n - 1];
  // Smallest value v with at least k entries <= v; it is always a matrix entry.
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (countAtMost(mid) >= k) hi = mid;
    else lo = mid + 1;
  }
  return lo;
};

module.exports = { kthSmallest };
