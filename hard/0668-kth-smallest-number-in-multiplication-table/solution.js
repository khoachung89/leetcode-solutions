/**
 * @param {number} m
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var findKthNumber = function (m, n, k) {
  if (m > n) [m, n] = [n, m]; // loop over the shorter side
  let lo = 1;
  let hi = m * n;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    // How many table entries are <= mid? Row i holds i, 2i, ..., n*i.
    let count = 0;
    for (let i = 1; i <= m; i++) count += Math.min(Math.floor(mid / i), n);
    if (count >= k) hi = mid; // mid is big enough; the answer is mid or smaller
    else lo = mid + 1;
  }
  return lo;
};

module.exports = { findKthNumber };
