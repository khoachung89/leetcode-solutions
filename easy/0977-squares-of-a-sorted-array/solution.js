/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortedSquares = function (nums) {
  const n = nums.length;
  const res = new Array(n);
  let lo = 0;
  let hi = n - 1;
  // The largest square is at one of the two ends; fill the result from the back.
  for (let pos = n - 1; pos >= 0; pos--) {
    if (Math.abs(nums[lo]) > Math.abs(nums[hi])) {
      res[pos] = nums[lo] * nums[lo];
      lo++;
    } else {
      res[pos] = nums[hi] * nums[hi];
      hi--;
    }
  }
  return res;
};

module.exports = { sortedSquares };
