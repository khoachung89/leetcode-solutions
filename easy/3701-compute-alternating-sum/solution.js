/**
 * @param {number[]} nums
 * @return {number}
 */
var alternatingSum = function (nums) {
  let total = 0;
  for (let i = 0; i < nums.length; i++) total += i % 2 === 0 ? nums[i] : -nums[i];
  return total;
};

module.exports = { alternatingSum };
