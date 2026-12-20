/**
 * @param {number[]} nums
 * @return {number}
 */
var findMaxLength = function (nums) {
  // Count 1 as +1 and 0 as -1; a balanced piece has running-sum difference 0.
  // Sums range over [-n, n], so an array indexed by sum + n replaces a hash map.
  const n = nums.length;
  const first = new Array(2 * n + 1).fill(-1);
  first[n] = 0; // the empty prefix has sum 0
  let bal = 0;
  let best = 0;
  for (let i = 1; i <= n; i++) {
    bal += nums[i - 1] === 1 ? 1 : -1;
    if (first[bal + n] >= 0) best = Math.max(best, i - first[bal + n]);
    else first[bal + n] = i;
  }
  return best;
};

module.exports = { findMaxLength };
