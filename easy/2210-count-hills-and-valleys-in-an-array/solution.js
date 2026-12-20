/**
 * @param {number[]} nums
 * @return {number}
 */
var countHillValley = function (nums) {
  let count = 0;
  let left = nums[0]; // last value different from the current run
  for (let i = 1; i < nums.length - 1; i++) {
    if (nums[i] === nums[i + 1]) continue; // judge a run of equal values once, at its last element
    const x = nums[i];
    if ((x > left && x > nums[i + 1]) || (x < left && x < nums[i + 1])) count++;
    left = x;
  }
  return count;
};

module.exports = { countHillValley };
