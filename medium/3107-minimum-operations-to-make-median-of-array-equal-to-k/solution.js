/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minOperationsToMakeMedianK = function (nums, k) {
  const a = Float64Array.from(nums).sort();
  const m = a.length >> 1; // larger middle when the length is even
  let ops = 0;
  if (a[m] > k) {
    for (let i = m; i >= 0 && a[i] > k; i--) ops += a[i] - k;
  } else {
    for (let i = m; i < a.length && a[i] < k; i++) ops += k - a[i];
  }
  return ops;
};

module.exports = { minOperationsToMakeMedianK };
