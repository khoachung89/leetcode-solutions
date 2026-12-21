/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumCost = function (nums) {
  let first = Infinity, second = Infinity; // two smallest values after nums[0]
  for (let i = 1; i < nums.length; i++) {
    const v = nums[i];
    if (v < first) {
      second = first;
      first = v;
    } else if (v < second) second = v;
  }
  return nums[0] + first + second;
};

module.exports = { minimumCost };
