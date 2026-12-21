/**
 * @param {number[]} nums
 * @return {number}
 */
var maxFixedPoints = function (nums) {
  // keep elements with v <= i; a chain needs v strictly increasing and d = i - v non-decreasing
  const items = [];
  for (let i = 0; i < nums.length; i++) if (nums[i] <= i) items.push([i - nums[i], nums[i]]);
  items.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const tails = []; // strictly increasing LIS on v
  for (const [, v] of items) {
    let lo = 0, hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tails[mid] < v) lo = mid + 1;
      else hi = mid;
    }
    tails[lo] = v;
  }
  return tails.length;
};

module.exports = { maxFixedPoints };
