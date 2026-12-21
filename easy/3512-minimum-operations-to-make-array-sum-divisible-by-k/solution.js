/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minOperations = function (nums, k) {
  // each operation lowers the sum by exactly 1, so remove the remainder
  let sum = 0;
  for (const v of nums) sum += v;
  return sum % k;
};

module.exports = { minOperations };
