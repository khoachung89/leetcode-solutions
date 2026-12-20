/**
 * @param {number[]} nums
 * @param {number} key
 * @param {number} k
 * @return {number[]}
 */
var findKDistantIndices = function (nums, key, k) {
  const n = nums.length;
  const result = [];
  let next = 0; // smallest index not yet added
  for (let j = 0; j < n; j++) {
    if (nums[j] !== key) continue;
    // Every index within k of j qualifies; skip the ones already added.
    const hi = Math.min(n - 1, j + k);
    for (let i = Math.max(next, j - k); i <= hi; i++) result.push(i);
    next = Math.max(next, hi + 1);
  }
  return result;
};

module.exports = { findKDistantIndices };
