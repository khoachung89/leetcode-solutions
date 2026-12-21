/**
 * @param {number[]} nums
 * @return {number}
 */
var maxOperations = function (nums) {
  const score = nums[0] + nums[1];
  let ops = 0;
  for (let i = 0; i + 1 < nums.length && nums[i] + nums[i + 1] === score; i += 2) ops++;
  return ops;
};

module.exports = { maxOperations };
