/**
 * @param {number[]} nums
 * @return {number}
 */
var numberOfArithmeticSlices = function (nums) {
  let total = 0;
  let endingHere = 0; // arithmetic slices that end at the current index
  for (let i = 2; i < nums.length; i++) {
    if (nums[i] - nums[i - 1] === nums[i - 1] - nums[i - 2]) {
      endingHere++;
      total += endingHere;
    } else {
      endingHere = 0;
    }
  }
  return total;
};

module.exports = { numberOfArithmeticSlices };
