/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countElements = function (nums, k) {
  const n = nums.length;
  if (k === 0) return n;
  const a = [...nums].sort((x, y) => x - y);
  // The k-th largest value: an element qualifies exactly when it is smaller than it.
  const pivot = a[n - k];
  let count = 0;
  for (const x of a) if (x < pivot) count++;
  return count;
};

module.exports = { countElements };
