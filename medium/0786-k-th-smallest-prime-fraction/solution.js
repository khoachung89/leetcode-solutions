/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number[]}
 */
var kthSmallestPrimeFraction = function (arr, k) {
  const n = arr.length;
  let lo = 0,
    hi = 1;
  while (true) {
    const mid = (lo + hi) / 2;
    // Count fractions arr[i]/arr[j] <= mid and keep the largest of them.
    let count = 0,
      p = 0,
      q = 1,
      j = 1;
    for (let i = 0; i < n - 1; i++) {
      while (j < n && arr[i] > mid * arr[j]) j++;
      count += n - j;
      if (j < n && p * arr[j] < q * arr[i]) {
        p = arr[i];
        q = arr[j];
      }
    }
    if (count === k) return [p, q];
    if (count < k) lo = mid;
    else hi = mid;
  }
};

module.exports = { kthSmallestPrimeFraction };
