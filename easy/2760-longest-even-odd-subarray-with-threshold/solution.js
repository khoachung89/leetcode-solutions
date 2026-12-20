/**
 * @param {number[]} nums
 * @param {number} threshold
 * @return {number}
 */
var longestAlternatingSubarray = function (nums, threshold) {
  let best = 0, cur = 0; // cur: length of the valid run ending at the current index
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    if (x > threshold) cur = 0;
    else if (cur > 0 && x % 2 !== nums[i - 1] % 2) cur++;
    else if (x % 2 === 0) cur = 1;
    else cur = 0;
    best = Math.max(best, cur);
  }
  return best;
};

module.exports = { longestAlternatingSubarray };
