/**
 * @param {number[]} nums
 * @return {number}
 */
var firstMissingPositive = function (nums) {
  const n = nums.length;
  // Put every value v in 1..n at index v - 1 (cyclic placement).
  for (let i = 0; i < n; i++) {
    while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] !== nums[i]) {
      const j = nums[i] - 1;
      const tmp = nums[j];
      nums[j] = nums[i];
      nums[i] = tmp;
    }
  }
  // The first index whose value is wrong tells us the missing number.
  for (let i = 0; i < n; i++) {
    if (nums[i] !== i + 1) return i + 1;
  }
  return n + 1;
};

module.exports = { firstMissingPositive };
