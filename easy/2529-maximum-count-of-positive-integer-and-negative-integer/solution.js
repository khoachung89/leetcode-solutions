/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumCount = function (nums) {
  const firstAtLeast = (target) => {
    let lo = 0;
    let hi = nums.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (nums[mid] < target) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const negatives = firstAtLeast(0); // everything before the first value >= 0
  const positives = nums.length - firstAtLeast(1); // everything from the first value >= 1
  return Math.max(negatives, positives);
};

module.exports = { maximumCount };
