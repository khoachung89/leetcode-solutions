/**
 * @param {number[]} nums
 * @return {boolean}
 */
var canSortArray = function (nums) {
  const bits = (v) => {
    let c = 0;
    for (; v; v &= v - 1) c++;
    return c;
  };
  let prevMax = 0; // largest value of the previous group
  let i = 0;
  while (i < nums.length) {
    const b = bits(nums[i]);
    let lo = nums[i], hi = nums[i];
    while (i < nums.length && bits(nums[i]) === b) {
      lo = Math.min(lo, nums[i]);
      hi = Math.max(hi, nums[i]);
      i++;
    }
    if (lo < prevMax) return false;
    prevMax = hi;
  }
  return true;
};

module.exports = { canSortArray };
