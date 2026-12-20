/**
 * @param {number[]} nums
 * @return {boolean}
 */
var findSubarrays = function (nums) {
  const seen = new Set(); // sums of length-2 windows already met
  for (let i = 1; i < nums.length; i++) {
    const s = nums[i - 1] + nums[i];
    if (seen.has(s)) return true;
    seen.add(s);
  }
  return false;
};

module.exports = { findSubarrays };
