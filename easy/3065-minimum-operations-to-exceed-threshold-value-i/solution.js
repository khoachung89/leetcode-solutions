/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minOperations = function (nums, k) {
  // removing the smallest each time removes exactly the values below k
  let count = 0;
  for (const x of nums) if (x < k) count++;
  return count;
};

module.exports = { minOperations };
