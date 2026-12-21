/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minRemoval = function (nums, k) {
  const a = [...nums].sort((x, y) => x - y);
  const n = a.length;
  let best = 0;
  // sliding window: for each smallest kept value, extend r as far as allowed
  for (let l = 0, r = 0; l < n; l++) {
    if (r < l) r = l;
    while (r < n && a[r] <= a[l] * k) r++;
    best = Math.max(best, r - l);
  }
  return n - best;
};

module.exports = { minRemoval };
