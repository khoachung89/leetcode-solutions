/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var search = function (nums, target) {
  let lo = 0;
  let hi = nums.length - 1; // the target, if present, is inside [lo, hi]
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = mid + 1; // target is to the right of mid
    else hi = mid - 1; // target is to the left of mid
  }
  return -1;
};

module.exports = { search };
