/**
 * @param {number[]} nums
 * @return {number}
 */
var zeroFilledSubarray = function (nums) {
  let total = 0, run = 0;
  for (const x of nums) {
    run = x === 0 ? run + 1 : 0;
    total += run; // zero subarrays that end here
  }
  return total;
};

module.exports = { zeroFilledSubarray };
