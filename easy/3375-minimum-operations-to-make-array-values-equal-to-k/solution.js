/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minOperations = function (nums, k) {
  const above = new Set();
  for (const x of nums) {
    if (x < k) return -1;
    if (x > k) above.add(x);
  }
  return above.size;
};

module.exports = { minOperations };
