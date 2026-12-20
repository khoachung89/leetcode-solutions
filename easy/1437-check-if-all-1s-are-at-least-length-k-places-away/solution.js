/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var kLengthApart = function (nums, k) {
  let last = -1; // index of the previous 1, -1 if none yet
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === 1) {
      if (last >= 0 && i - last - 1 < k) return false;
      last = i;
    }
  }
  return true;
};

module.exports = { kLengthApart };
