/**
 * @param {number[]} nums
 * @return {number}
 */
var minimizeArrayValue = function (nums) {
  // Values can only move left, so the first i+1 cells can at best share
  // their total evenly: the answer is the largest ceil(prefix / length).
  let best = 0;
  let prefix = 0; // at most 1e14, exact in a double
  for (let i = 0; i < nums.length; i++) {
    prefix += nums[i];
    best = Math.max(best, Math.ceil(prefix / (i + 1)));
  }
  return best;
};

module.exports = { minimizeArrayValue };
