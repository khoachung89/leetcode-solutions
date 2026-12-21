/**
 * @param {number[]} nums
 * @return {number}
 */
var missingInteger = function (nums) {
  let total = nums[0];
  let i = 1;
  while (i < nums.length && nums[i] === nums[i - 1] + 1) total += nums[i++];
  const present = new Set(nums);
  while (present.has(total)) total++;
  return total;
};

module.exports = { missingInteger };
