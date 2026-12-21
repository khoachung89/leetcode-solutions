/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} x
 * @return {number[]}
 */
var findXSum = function (nums, k, x) {
  const res = [];
  for (let start = 0; start + k <= nums.length; start++) {
    const freq = new Map();
    for (let i = start; i < start + k; i++) freq.set(nums[i], (freq.get(nums[i]) || 0) + 1);
    // Most frequent first; on a tie the larger value wins.
    const pairs = [...freq.entries()].sort((a, b) => b[1] - a[1] || b[0] - a[0]);
    let sum = 0;
    for (let j = 0; j < Math.min(x, pairs.length); j++) sum += pairs[j][0] * pairs[j][1];
    res.push(sum);
  }
  return res;
};

module.exports = { findXSum };
